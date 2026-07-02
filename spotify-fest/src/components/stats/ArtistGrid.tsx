import type { Artist } from "../../api/spotify";

export default function ArtistGrid({ artists }: { artists: Artist[] }) {
  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-5">
      {artists.slice(0, 10).map((artist, i) => (
        <a
          key={artist.id}
          href={artist.external_urls.spotify}
          target="_blank"
          rel="noreferrer"
          className="group rounded-xl bg-zinc-900 p-3 transition-colors hover:bg-zinc-800"
        >
          <div className="relative aspect-square overflow-hidden rounded-lg bg-zinc-800">
            {artist.images[0] && (
              <img
                src={artist.images[0].url}
                alt={artist.name}
                loading="lazy"
                className="h-full w-full object-cover transition-transform group-hover:scale-105"
              />
            )}
            <span className="absolute left-2 top-2 rounded-full bg-black/70 px-2 py-0.5 text-xs font-bold text-white">
              #{i + 1}
            </span>
          </div>
          <p className="mt-2 truncate text-sm font-semibold">{artist.name}</p>
          <p className="truncate text-xs text-zinc-500">
            {artist.genres[0] ?? ""}
          </p>
        </a>
      ))}
    </div>
  );
}
