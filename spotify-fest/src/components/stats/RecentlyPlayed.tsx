import type { PlayHistoryItem } from "../../api/spotify";

function relativeTime(iso: string): string {
  const diffMs = Date.now() - new Date(iso).getTime();
  const minutes = Math.floor(diffMs / 60_000);
  if (minutes < 1) return "just now";
  if (minutes < 60) return `${minutes} min ago`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours} h ago`;
  const days = Math.floor(hours / 24);
  return `${days} d ago`;
}

export default function RecentlyPlayed({ items }: { items: PlayHistoryItem[] }) {
  return (
    <ol className="divide-y divide-zinc-800/60 overflow-hidden rounded-xl bg-zinc-900">
      {items.slice(0, 20).map((item) => (
        <li
          key={`${item.track.id}-${item.played_at}`}
          className="flex items-center gap-3 px-3 py-2.5"
        >
          {item.track.album.images.at(-1) && (
            <img
              src={item.track.album.images.at(-1)!.url}
              alt=""
              loading="lazy"
              className="h-10 w-10 shrink-0 rounded"
            />
          )}
          <span className="min-w-0 flex-1">
            <span className="block truncate text-sm font-semibold">
              {item.track.name}
            </span>
            <span className="block truncate text-xs text-zinc-500">
              {item.track.artists.map((a) => a.name).join(", ")}
            </span>
          </span>
          <span className="shrink-0 text-xs text-zinc-500">
            {relativeTime(item.played_at)}
          </span>
        </li>
      ))}
    </ol>
  );
}
