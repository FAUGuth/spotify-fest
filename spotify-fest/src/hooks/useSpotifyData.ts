import { useEffect, useState } from "react";

const cache = new Map<string, unknown>();
const inflight = new Map<string, Promise<unknown>>();

interface SpotifyDataState<T> {
  data: T | null;
  loading: boolean;
  error: string | null;
}

/**
 * Fetch-and-cache hook. `key` identifies the request (endpoint + time range);
 * results persist for the session so tab switches don't refetch.
 */
export function useSpotifyData<T>(
  key: string,
  fetcher: () => Promise<T>,
): SpotifyDataState<T> {
  const cached = cache.get(key) as T | undefined;
  const [state, setState] = useState<SpotifyDataState<T>>({
    data: cached ?? null,
    loading: cached === undefined,
    error: null,
  });

  useEffect(() => {
    if (cache.has(key)) {
      setState({ data: cache.get(key) as T, loading: false, error: null });
      return;
    }
    let cancelled = false;
    setState({ data: null, loading: true, error: null });

    let promise = inflight.get(key) as Promise<T> | undefined;
    if (!promise) {
      promise = fetcher();
      inflight.set(key, promise);
      promise
        .then((data) => cache.set(key, data))
        .catch(() => {})
        .finally(() => inflight.delete(key));
    }

    promise
      .then((data) => {
        if (!cancelled) setState({ data, loading: false, error: null });
      })
      .catch((err: unknown) => {
        if (!cancelled) {
          setState({
            data: null,
            loading: false,
            error: err instanceof Error ? err.message : String(err),
          });
        }
      });

    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key]);

  return state;
}
