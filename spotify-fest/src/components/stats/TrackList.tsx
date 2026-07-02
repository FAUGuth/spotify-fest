import type { Track } from "../../api/spotify";

export default function TrackList({ tracks }: { tracks: Track[] }) {
  return (
    <ol className="divide-y divide-zinc-800/60 overflow-hidden rounded-xl bg-zinc-900">
      {tracks.slice(0, 10).map((track, i) => (
        <li key={track.id}>
          <a
            href={track.external_urls.spotify}
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-3 px-3 py-2.5 transition-colors hover:bg-zinc-800"
          >
            <span className="w-6 shrink-0 text-right text-sm tabular-nums text-zinc-500">
              {i + 1}
            </span>
            {track.album.images.at(-1) && (
              <img
                src={track.album.images.at(-1)!.url}
                alt=""
                loading="lazy"
                className="h-10 w-10 shrink-0 rounded"
              />
            )}
            <span className="min-w-0">
              <span className="block truncate text-sm font-semibold">
                {track.name}
              </span>
              <span className="block truncate text-xs text-zinc-500">
                {track.artists.map((a) => a.name).join(", ")}
              </span>
            </span>
          </a>
        </li>
      ))}
    </ol>
  );
}
