interface Props {
  genres: { genre: string; count: number }[];
}

/**
 * Ranked horizontal bar chart of top genres. Single series, so one validated
 * hue (#16a34a passes the dataviz lightness/contrast checks on #09090b) and
 * no legend; genre + value labels use text tokens, never the series color.
 */
export default function GenreChart({ genres }: Props) {
  const top = genres.slice(0, 10);
  if (top.length === 0) {
    return (
      <p className="rounded-xl bg-zinc-900 p-4 text-sm text-zinc-500">
        Spotify didn't return genre data for these artists.
      </p>
    );
  }
  const max = top[0].count;

  return (
    <div className="rounded-xl bg-zinc-900 p-4">
      <ul className="space-y-2.5">
        {top.map(({ genre, count }) => (
          <li key={genre} className="group" title={`${genre}: in ${count} of your top artists`}>
            <p className="mb-1 truncate text-xs font-medium capitalize text-zinc-300">
              {genre}
            </p>
            <div className="flex items-center gap-2">
              <div className="h-4 flex-1">
                <div
                  className="h-full rounded-r bg-[#16a34a] transition-opacity group-hover:opacity-80"
                  style={{ width: `${(count / max) * 100}%` }}
                />
              </div>
              <span className="w-6 shrink-0 text-right text-xs tabular-nums text-zinc-400">
                {count}
              </span>
            </div>
          </li>
        ))}
      </ul>
      <p className="mt-3 text-xs text-zinc-500">
        Number of your top 50 artists tagged with each genre.
      </p>
    </div>
  );
}
