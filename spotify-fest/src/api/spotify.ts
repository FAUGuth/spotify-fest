import { getAccessToken, logout } from "../auth/spotifyAuth";

export type TimeRange = "short_term" | "medium_term" | "long_term";

export const TIME_RANGE_LABELS: Record<TimeRange, string> = {
  short_term: "Last 4 weeks",
  medium_term: "Last 6 months",
  long_term: "Last year",
};

export interface SpotifyImage {
  url: string;
  width: number | null;
  height: number | null;
}

export interface Artist {
  id: string;
  name: string;
  genres: string[];
  images: SpotifyImage[];
  external_urls: { spotify: string };
  popularity: number;
}

export interface Track {
  id: string;
  name: string;
  artists: { id: string; name: string }[];
  album: { name: string; images: SpotifyImage[] };
  external_urls: { spotify: string };
  duration_ms: number;
}

export interface PlayHistoryItem {
  track: Track;
  played_at: string;
}

export interface UserProfile {
  display_name: string;
  images: SpotifyImage[];
  external_urls: { spotify: string };
}

interface Paging<T> {
  items: T[];
}

async function apiGet<T>(path: string): Promise<T> {
  const token = await getAccessToken();
  const res = await fetch(`https://api.spotify.com/v1${path}`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  if (res.status === 401) {
    logout();
    throw new Error("Session expired — please log in again");
  }
  if (!res.ok) {
    throw new Error(`Spotify API error (${res.status}) on ${path}`);
  }
  return res.json() as Promise<T>;
}

export async function getProfile(): Promise<UserProfile> {
  return apiGet<UserProfile>("/me");
}

export async function getTopArtists(range: TimeRange): Promise<Artist[]> {
  const data = await apiGet<Paging<Artist>>(
    `/me/top/artists?time_range=${range}&limit=50`,
  );
  return data.items;
}

export async function getTopTracks(range: TimeRange): Promise<Track[]> {
  const data = await apiGet<Paging<Track>>(
    `/me/top/tracks?time_range=${range}&limit=50`,
  );
  return data.items;
}

export async function getRecentlyPlayed(): Promise<PlayHistoryItem[]> {
  const data = await apiGet<Paging<PlayHistoryItem>>(
    "/me/player/recently-played?limit=50",
  );
  return data.items;
}

/** Aggregate and rank genres across a list of top artists. */
export function computeTopGenres(
  artists: Artist[],
): { genre: string; count: number }[] {
  const counts = new Map<string, number>();
  for (const artist of artists) {
    for (const genre of artist.genres) {
      counts.set(genre, (counts.get(genre) ?? 0) + 1);
    }
  }
  return [...counts.entries()]
    .map(([genre, count]) => ({ genre, count }))
    .sort((a, b) => b.count - a.count);
}
