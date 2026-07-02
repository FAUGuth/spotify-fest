import { useEffect, useRef, useState } from "react";
import {
  TIME_RANGE_LABELS,
  getProfile,
  getTopArtists,
  type TimeRange,
} from "../api/spotify";
import TimeRangeTabs from "../components/TimeRangeTabs";
import PosterCanvas, {
  POSTER_HEIGHT,
  POSTER_WIDTH,
} from "../components/poster/PosterCanvas";
import { THEMES } from "../components/poster/themes";
import { useSpotifyData } from "../hooks/useSpotifyData";
import {
  canSharePoster,
  downloadPoster,
  sharePoster,
} from "../lib/exportImage";

const ARTIST_COUNTS = [10, 20, 30];

function defaultFestName(displayName?: string): string {
  const first = displayName?.trim().split(/\s+/)[0];
  return first ? `${first}fest` : "Myfest";
}

export default function Poster() {
  const [range, setRange] = useState<TimeRange>("medium_term");
  const [themeId, setThemeId] = useState(THEMES[0].id);
  const [count, setCount] = useState(20);
  const [festName, setFestName] = useState<string | null>(null);
  const [busy, setBusy] = useState<"download" | "share" | null>(null);
  const [exportError, setExportError] = useState<string | null>(null);

  const profile = useSpotifyData("profile", getProfile);
  const artists = useSpotifyData(`artists:${range}`, () => getTopArtists(range));

  const posterRef = useRef<HTMLDivElement>(null);
  const previewRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(0.3);

  useEffect(() => {
    const el = previewRef.current;
    if (!el) return;
    const observer = new ResizeObserver(() => {
      setScale(el.clientWidth / POSTER_WIDTH);
    });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const theme = THEMES.find((t) => t.id === themeId) ?? THEMES[0];
  const name = festName ?? defaultFestName(profile.data?.display_name);
  const now = new Date();
  const dateLine = `${now.toLocaleString("en-US", { month: "long" })} ${now.getFullYear()} · powered by Spotify`;
  const footerLine = `My top artists · ${TIME_RANGE_LABELS[range]}`;
  const artistNames = (artists.data ?? []).slice(0, count).map((a) => a.name);

  async function runExport(kind: "download" | "share") {
    if (!posterRef.current) return;
    setBusy(kind);
    setExportError(null);
    try {
      const filename = `${name.toLowerCase().replace(/[^a-z0-9]+/g, "-")}-lineup.png`;
      if (kind === "download") {
        await downloadPoster(posterRef.current, filename);
      } else {
        await sharePoster(posterRef.current, filename, `${name} — my Spotify lineup`);
      }
    } catch (err: unknown) {
      // User canceling the share sheet is not an error
      if (!(err instanceof DOMException && err.name === "AbortError")) {
        setExportError(err instanceof Error ? err.message : String(err));
      }
    } finally {
      setBusy(null);
    }
  }

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1fr_20rem]">
      {/* Preview */}
      <div>
        <div ref={previewRef} className="mx-auto w-full max-w-xl">
          <div
            className="overflow-hidden rounded-xl shadow-2xl shadow-black/50"
            style={{ height: POSTER_HEIGHT * scale }}
          >
            <div style={{ transform: `scale(${scale})`, transformOrigin: "top left" }}>
              {artists.loading ? (
                <div
                  className="animate-pulse bg-zinc-900"
                  style={{ width: POSTER_WIDTH, height: POSTER_HEIGHT }}
                />
              ) : (
                <PosterCanvas
                  ref={posterRef}
                  festName={name}
                  dateLine={dateLine}
                  footerLine={footerLine}
                  artists={artistNames}
                  theme={theme}
                />
              )}
            </div>
          </div>
        </div>
        {artists.error && (
          <p className="mt-3 rounded-xl border border-red-500/30 bg-red-500/10 p-4 text-sm text-red-300">
            {artists.error}
          </p>
        )}
      </div>

      {/* Controls */}
      <div className="space-y-6">
        <div>
          <h1 className="font-display text-2xl uppercase tracking-wide">
            Poster generator
          </h1>
          <p className="mt-1 text-sm text-zinc-500">
            Your top artists as a festival lineup.
          </p>
        </div>

        <label className="block">
          <span className="mb-1.5 block text-sm font-semibold text-zinc-300">
            Festival name
          </span>
          <input
            type="text"
            value={name}
            maxLength={24}
            onChange={(e) => setFestName(e.target.value)}
            className="w-full rounded-lg border border-zinc-700 bg-zinc-900 px-3 py-2 text-sm outline-none focus:border-spotify"
          />
        </label>

        <div>
          <span className="mb-1.5 block text-sm font-semibold text-zinc-300">
            Theme
          </span>
          <div className="grid grid-cols-2 gap-2">
            {THEMES.map((t) => (
              <button
                key={t.id}
                onClick={() => setThemeId(t.id)}
                className={`flex items-center gap-2 rounded-lg border p-2 text-left text-xs font-semibold transition-colors ${
                  t.id === themeId
                    ? "border-spotify bg-spotify/10 text-white"
                    : "border-zinc-700 bg-zinc-900 text-zinc-400 hover:border-zinc-500"
                }`}
              >
                <span
                  className="h-6 w-6 shrink-0 rounded-full border border-white/20"
                  style={{ background: t.swatch }}
                />
                {t.name}
              </button>
            ))}
          </div>
        </div>

        <div>
          <span className="mb-1.5 block text-sm font-semibold text-zinc-300">
            Time range
          </span>
          <TimeRangeTabs value={range} onChange={setRange} />
        </div>

        <div>
          <span className="mb-1.5 block text-sm font-semibold text-zinc-300">
            Artists on the poster
          </span>
          <div className="flex gap-2">
            {ARTIST_COUNTS.map((c) => (
              <button
                key={c}
                onClick={() => setCount(c)}
                className={`flex-1 rounded-lg border py-2 text-sm font-semibold transition-colors ${
                  c === count
                    ? "border-spotify bg-spotify/10 text-white"
                    : "border-zinc-700 bg-zinc-900 text-zinc-400 hover:border-zinc-500"
                }`}
              >
                {c}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-2 pt-2">
          <button
            onClick={() => void runExport("download")}
            disabled={busy !== null || !artists.data}
            className="w-full rounded-full bg-spotify py-3 font-bold text-black transition-transform hover:scale-[1.02] disabled:cursor-not-allowed disabled:opacity-50"
          >
            {busy === "download" ? "Rendering…" : "Download PNG"}
          </button>
          {canSharePoster() && (
            <button
              onClick={() => void runExport("share")}
              disabled={busy !== null || !artists.data}
              className="w-full rounded-full border border-zinc-600 py-3 font-bold text-zinc-100 transition-colors hover:bg-zinc-800 disabled:cursor-not-allowed disabled:opacity-50"
            >
              {busy === "share" ? "Rendering…" : "Share…"}
            </button>
          )}
          {exportError && <p className="text-sm text-red-400">{exportError}</p>}
          <p className="text-xs text-zinc-600">
            Exports at 2160×2700 px — perfect for Instagram.
          </p>
        </div>
      </div>
    </div>
  );
}
