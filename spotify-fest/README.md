# FestifyStats

Your Spotify stats as a website — top artists, tracks, genres and recently
played — plus a **Coachella-style festival lineup poster** generated from your
top artists, exportable as a PNG or shared straight to social apps.

Pure client-side SPA: Vite + React + TypeScript + Tailwind CSS. No backend —
Spotify's Authorization Code + PKCE flow runs entirely in the browser.

## Setup (one time)

1. Go to <https://developer.spotify.com/dashboard> and create an app.
   - **Redirect URI**: `http://127.0.0.1:5173/callback`
     (Spotify no longer accepts `localhost`; use the loopback IP exactly as written.)
   - Which API/SDKs: **Web API**.
2. Copy the app's **Client ID**, then in this folder:

   ```
   copy .env.example .env.local
   ```

   and paste the Client ID into `.env.local`:

   ```
   VITE_SPOTIFY_CLIENT_ID=your_client_id_here
   ```

## Run

```
npm install
npm run dev
```

Open **http://127.0.0.1:5173** (must be `127.0.0.1`, not `localhost`, so the
redirect URI matches) and click *Connect Spotify*.

> Spotify apps start in *development mode*: they work for your own account,
> and you can add up to 25 more users under **User Management** in the dashboard.

## Features

- **Stats** — top artists (grid), top tracks, top genres (derived from your top
  artists), recently played, each switchable between last 4 weeks / 6 months / year.
- **Poster** — festival name, 4 themes (Desert Sunset, Midnight Neon, Minimal
  Mono, Retro Poster), 10/20/30 artists, time range.
  - *Download PNG* exports at 2160×2700 (Instagram portrait).
  - *Share…* opens the native share sheet on mobile (appears only where the
    Web Share API supports files).

## Deploying later

Any static host works (Vercel/Netlify/GitHub Pages). Add your production URL
(e.g. `https://yourapp.vercel.app/callback`) as a second redirect URI in the
Spotify dashboard — production URIs must be HTTPS. Configure the host to serve
`index.html` for all routes (SPA fallback).
