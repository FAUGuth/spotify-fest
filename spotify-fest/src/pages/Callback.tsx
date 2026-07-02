import { useEffect, useRef, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { exchangeCodeForTokens } from "../auth/spotifyAuth";

export default function Callback() {
  const [params] = useSearchParams();
  const navigate = useNavigate();
  const [error, setError] = useState<string | null>(null);
  const started = useRef(false);

  useEffect(() => {
    if (started.current) return;
    started.current = true;

    const authError = params.get("error");
    if (authError) {
      setError(`Spotify authorization failed: ${authError}`);
      return;
    }
    const code = params.get("code");
    if (!code) {
      setError("No authorization code in callback URL.");
      return;
    }
    exchangeCodeForTokens(code)
      .then(() => navigate("/stats", { replace: true }))
      .catch((err: unknown) =>
        setError(err instanceof Error ? err.message : String(err)),
      );
  }, [params, navigate]);

  return (
    <div className="flex min-h-dvh flex-col items-center justify-center bg-zinc-950 px-6 text-zinc-100">
      {error ? (
        <div className="max-w-md text-center">
          <p className="text-lg font-bold text-red-400">Login failed</p>
          <p className="mt-2 text-sm text-zinc-400">{error}</p>
          <button
            onClick={() => navigate("/")}
            className="mt-6 rounded-full bg-zinc-800 px-6 py-2 font-semibold hover:bg-zinc-700"
          >
            Back to start
          </button>
        </div>
      ) : (
        <p className="animate-pulse text-zinc-400">Connecting to Spotify…</p>
      )}
    </div>
  );
}
