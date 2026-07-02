import { Navigate } from "react-router-dom";
import { isConfigured, isLoggedIn, redirectToLogin } from "../auth/spotifyAuth";

export default function Landing() {
  if (isLoggedIn()) return <Navigate to="/stats" replace />;

  return (
    <div className="flex min-h-dvh flex-col items-center justify-center bg-zinc-950 px-6 text-center text-zinc-100">
      <p className="font-monoton text-3xl text-spotify sm:text-5xl">Festify</p>
      <h1 className="mt-6 max-w-2xl font-display text-4xl uppercase leading-tight tracking-wide sm:text-6xl">
        Your Spotify stats,
        <br />
        <span className="text-spotify">festival-poster</span> style
      </h1>
      <p className="mt-6 max-w-md text-zinc-400 sm:text-lg">
        See your top artists, tracks and genres — then turn your lineup into a
        Coachella-style poster you can share anywhere.
      </p>
      {isConfigured() ? (
        <button
          onClick={() => void redirectToLogin()}
          className="mt-10 rounded-full bg-spotify px-8 py-3 text-lg font-bold text-black transition-transform hover:scale-105"
        >
          Connect Spotify
        </button>
      ) : (
        <div className="mt-10 max-w-md rounded-xl border border-amber-500/40 bg-amber-500/10 p-4 text-left text-sm text-amber-200">
          <p className="font-bold">Setup needed</p>
          <p className="mt-1">
            Create an app at developer.spotify.com/dashboard with redirect URI{" "}
            <code className="text-amber-100">http://127.0.0.1:5173/callback</code>, then put
            its Client ID in <code className="text-amber-100">.env.local</code> as{" "}
            <code className="text-amber-100">VITE_SPOTIFY_CLIENT_ID</code> and restart the dev
            server.
          </p>
        </div>
      )}
    </div>
  );
}
