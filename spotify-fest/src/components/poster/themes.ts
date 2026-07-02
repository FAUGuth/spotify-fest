import type { CSSProperties } from "react";

export interface PosterTheme {
  id: string;
  name: string;
  /** CSS background for the whole poster */
  background: string;
  /** Festival name typography */
  festNameFont: string;
  festNameColor: string;
  festNameStyle?: CSSProperties;
  /** Lineup typography */
  lineupFont: string;
  headlinerColor: string;
  nameColor: string;
  /** Day labels + date line */
  accentColor: string;
  decoration: "palms" | "sunburst" | "grid" | "none";
  /** Swatch shown in the theme picker */
  swatch: string;
}

export const THEMES: PosterTheme[] = [
  {
    id: "desert",
    name: "Desert Sunset",
    background:
      "linear-gradient(180deg, #1e0f4d 0%, #5b2a86 30%, #d94f30 68%, #f7b733 100%)",
    festNameFont: "var(--font-display)",
    festNameColor: "#fff7e6",
    lineupFont: "var(--font-bebas)",
    headlinerColor: "#ffffff",
    nameColor: "#fde8c8",
    accentColor: "#ffd166",
    decoration: "palms",
    swatch: "linear-gradient(180deg, #5b2a86, #f7b733)",
  },
  {
    id: "neon",
    name: "Midnight Neon",
    background:
      "radial-gradient(120% 80% at 50% 0%, #1b0b3b 0%, #0a0118 60%, #05010d 100%)",
    festNameFont: "var(--font-monoton)",
    festNameColor: "#ff2ec4",
    festNameStyle: {
      textShadow: "0 0 24px rgba(255, 46, 196, 0.8), 0 0 60px rgba(255, 46, 196, 0.4)",
    },
    lineupFont: "var(--font-bebas)",
    headlinerColor: "#7df9ff",
    nameColor: "#c9f6ff",
    accentColor: "#ff2ec4",
    decoration: "grid",
    swatch: "linear-gradient(135deg, #ff2ec4, #7df9ff)",
  },
  {
    id: "mono",
    name: "Minimal Mono",
    background: "#f4f0e6",
    festNameFont: "var(--font-archivo)",
    festNameColor: "#121212",
    lineupFont: "var(--font-bebas)",
    headlinerColor: "#121212",
    nameColor: "#3a3a3a",
    accentColor: "#d43d17",
    decoration: "none",
    swatch: "linear-gradient(135deg, #f4f0e6 60%, #121212 60%)",
  },
  {
    id: "retro",
    name: "Retro Poster",
    background: "linear-gradient(180deg, #f3e3c3 0%, #ecd3a7 100%)",
    festNameFont: "var(--font-display)",
    festNameColor: "#7a2e12",
    lineupFont: "var(--font-bebas)",
    headlinerColor: "#4a2c17",
    nameColor: "#6b4527",
    accentColor: "#c1440e",
    decoration: "sunburst",
    swatch: "linear-gradient(135deg, #f3e3c3, #c1440e)",
  },
];
