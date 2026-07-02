import { useState } from "react";
import type { ReactNode } from "react";
import {
  computeTopGenres,
  getProfile,
  getRecentlyPlayed,
  getTopArtists,
  getTopTracks,
  type TimeRange,
} from "../api/spotify";
import TimeRangeTabs from "../components/TimeRangeTabs";
import ArtistGrid from "../components/stats/ArtistGrid";
import GenreChart from "../components/stats/GenreChart";
import RecentlyPlayed from "../components/stats/RecentlyPlayed";
import TrackList from "../components/stats/TrackList";
import { useSpotifyData } from "../hooks/useSpotifyData";

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section>
      <h2 className="mb-3 font-display text-xl uppercase tracking-wide text-zinc-200">
        {title}
      </h2>
      {children}
    </section>
  );
}

function Status({ loading, error }: { loading: boolean; error: string | null }) {
  if (loading)
    return <div className="h-32 animate-pulse rounded-xl bg-zinc-900" />;
  if (error)
    return (
      <p className="rounded-xl border border-red-500/30 bg-red-500/10 p-4 text-sm text-red-300">
        {error}
      </p>
    );
  return null;
}

export default function Stats() {
  const [range, setRange] = useState<TimeRange>("medium_term");

  const profile = useSpotifyData("profile", getProfile);
  const artists = useSpotifyData(`artists:${range}`, () => getTopArtists(range));
  const tracks = useSpotifyData(`tracks:${range}`, () => getTopTracks(range));
  const recent = useSpotifyData("recent", getRecentlyPlayed);

  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <h1 className="font-display text-2xl uppercase tracking-wide sm:text-3xl">
          {profile.data ? `${profile.data.display_name}'s stats` : "Your stats"}
        </h1>
        <TimeRangeTabs value={range} onChange={setRange} />
      </div>

      <Section title="Top artists">
        <Status loading={artists.loading} error={artists.error} />
        {artists.data && <ArtistGrid artists={artists.data} />}
      </Section>

      <div className="grid gap-8 lg:grid-cols-2">
        <Section title="Top tracks">
          <Status loading={tracks.loading} error={tracks.error} />
          {tracks.data && <TrackList tracks={tracks.data} />}
        </Section>

        <Section title="Top genres">
          <Status loading={artists.loading} error={artists.error} />
          {artists.data && <GenreChart genres={computeTopGenres(artists.data)} />}
        </Section>
      </div>

      <Section title="Recently played">
        <Status loading={recent.loading} error={recent.error} />
        {recent.data && <RecentlyPlayed items={recent.data} />}
      </Section>
    </div>
  );
}
