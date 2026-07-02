import { forwardRef } from "react";
import type { PosterTheme } from "./themes";

export const POSTER_WIDTH = 1080;
export const POSTER_HEIGHT = 1350;

const DAY_LABELS = ["FRIDAY", "SATURDAY", "SUNDAY"];

interface DayBlock {
  label: string;
  headliner: string;
  tier2: string[];
  tier3: string[];
}

/** Split ranked artists into three Coachella-style day blocks. */
export function buildLineup(artists: string[]): DayBlock[] {
  const headliners = artists.slice(0, 3);
  const rest = artists.slice(3);
  return DAY_LABELS.map((label, day) => {
    const names = rest.filter((_, i) => i % 3 === day);
    const tier2Count = Math.ceil(names.length / 2);
    return {
      label,
      headliner: headliners[day] ?? "",
      tier2: names.slice(0, tier2Count),
      tier3: names.slice(tier2Count),
    };
  });
}

function Dots({ names, color, size }: { names: string[]; color: string; size: number }) {
  if (names.length === 0) return null;
  return (
    <p
      style={{
        color,
        fontSize: size,
        lineHeight: 1.25,
        letterSpacing: "0.04em",
      }}
    >
      {names.map((name, i) => (
        <span key={`${name}-${i}`}>
          {i > 0 && <span style={{ opacity: 0.55 }}> · </span>}
          <span style={{ whiteSpace: "nowrap" }}>{name.toUpperCase()}</span>
        </span>
      ))}
    </p>
  );
}

function Palms({ opacity = 0.35 }: { opacity?: number }) {
  return (
    <svg
      viewBox="0 0 1080 220"
      style={{ position: "absolute", bottom: 0, left: 0, width: "100%", opacity }}
      aria-hidden
    >
      <g fill="#12082b">
        <path d="M110 220 L118 130 C80 110 40 115 10 140 C55 105 100 100 122 112 C90 75 55 65 15 70 C70 50 115 65 132 95 C125 55 100 25 70 10 C115 25 145 60 148 100 C165 70 195 55 230 55 C195 70 170 95 158 125 C185 110 215 112 240 128 C205 122 175 130 152 150 L145 220 Z" />
        <path d="M960 220 L952 145 C915 130 880 135 855 155 C895 125 935 120 955 130 C925 100 895 92 860 96 C910 80 948 92 963 118 C957 84 936 58 910 45 C949 58 974 88 977 122 C992 96 1018 84 1048 84 C1018 96 996 118 986 144 C1009 131 1035 133 1056 147 C1026 141 1000 148 980 165 L974 220 Z" />
      </g>
    </svg>
  );
}

function Sunburst({ color }: { color: string }) {
  return (
    <div
      aria-hidden
      style={{
        position: "absolute",
        inset: 0,
        opacity: 0.08,
        background: `repeating-conic-gradient(from 0deg at 50% 18%, ${color} 0deg 6deg, transparent 6deg 14deg)`,
      }}
    />
  );
}

function NeonGrid() {
  return (
    <div
      aria-hidden
      style={{
        position: "absolute",
        inset: 0,
        opacity: 0.12,
        backgroundImage:
          "linear-gradient(rgba(125,249,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(125,249,255,0.5) 1px, transparent 1px)",
        backgroundSize: "90px 90px",
        maskImage: "linear-gradient(180deg, transparent 30%, black 100%)",
        WebkitMaskImage: "linear-gradient(180deg, transparent 30%, black 100%)",
      }}
    />
  );
}

interface Props {
  festName: string;
  dateLine: string;
  footerLine: string;
  artists: string[];
  theme: PosterTheme;
}

/**
 * The poster at its fixed export size (1080x1350). Rendered unscaled and
 * wrapped in a scaled container for preview, so export is pixel-identical.
 */
const PosterCanvas = forwardRef<HTMLDivElement, Props>(function PosterCanvas(
  { festName, dateLine, footerLine, artists, theme },
  ref,
) {
  const lineup = buildLineup(artists);
  const dense = artists.length > 20;

  return (
    <div
      ref={ref}
      style={{
        width: POSTER_WIDTH,
        height: POSTER_HEIGHT,
        background: theme.background,
        position: "relative",
        overflow: "hidden",
        display: "flex",
        flexDirection: "column",
        padding: "56px 64px",
        boxSizing: "border-box",
      }}
    >
      {theme.decoration === "sunburst" && <Sunburst color={theme.accentColor} />}
      {theme.decoration === "grid" && <NeonGrid />}

      <div style={{ position: "relative", textAlign: "center" }}>
        <h1
          style={{
            fontFamily: theme.festNameFont,
            color: theme.festNameColor,
            fontSize: festName.length > 12 ? 80 : 104,
            lineHeight: 1,
            letterSpacing: "0.02em",
            margin: 0,
            ...theme.festNameStyle,
          }}
        >
          {festName.toUpperCase()}
        </h1>
        <p
          style={{
            fontFamily: theme.lineupFont,
            color: theme.accentColor,
            fontSize: 30,
            letterSpacing: "0.35em",
            marginTop: 18,
          }}
        >
          {dateLine.toUpperCase()}
        </p>
      </div>

      <div
        style={{
          position: "relative",
          flex: 1,
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-evenly",
          textAlign: "center",
          fontFamily: theme.lineupFont,
          paddingBottom: theme.decoration === "palms" ? 100 : 20,
        }}
      >
        {lineup.map((day) => (
          <div key={day.label}>
            <p
              style={{
                color: theme.accentColor,
                fontSize: 26,
                letterSpacing: "0.5em",
                marginBottom: 8,
              }}
            >
              {day.label}
            </p>
            <p
              style={{
                color: theme.headlinerColor,
                fontSize: dense ? 58 : 66,
                lineHeight: 1.05,
                letterSpacing: "0.03em",
                marginBottom: 10,
              }}
            >
              {day.headliner.toUpperCase()}
            </p>
            <Dots names={day.tier2} color={theme.nameColor} size={dense ? 30 : 34} />
            <div style={{ height: 6 }} />
            <Dots names={day.tier3} color={theme.nameColor} size={dense ? 24 : 27} />
          </div>
        ))}
      </div>

      {theme.decoration === "palms" && <Palms />}

      <p
        style={{
          position: "relative",
          textAlign: "center",
          fontFamily: theme.lineupFont,
          color: theme.accentColor,
          fontSize: 22,
          letterSpacing: "0.3em",
        }}
      >
        {footerLine.toUpperCase()}
      </p>
    </div>
  );
});

export default PosterCanvas;
