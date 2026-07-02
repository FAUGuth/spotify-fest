import { generateCodeChallenge, generateCodeVerifier } from "./pkce";

const CLIENT_ID = (import.meta.env.VITE_SPOTIFY_CLIENT_ID as string | undefined)
  ?.replace(/^﻿/, "")
  .trim();
const REDIRECT_URI = `${window.location.origin}/callback`;
const SCOPES = "user-top-read user-read-recently-played";

const TOKEN_KEY = "spotify_tokens";
const VERIFIER_KEY = "spotify_code_verifier";

interface StoredTokens {
  accessToken: string;
  refreshToken: string;
  /** Epoch ms when the access token expires */
  expiresAt: number;
}

export function isConfigured(): boolean {
  return Boolean(CLIENT_ID);
}

function readTokens(): StoredTokens | null {
  const raw = localStorage.getItem(TOKEN_KEY);
  if (!raw) return null;
  try {
    return JSON.parse(raw) as StoredTokens;
  } catch {
    return null;
  }
}

function storeTokenResponse(data: {
  access_token: string;
  refresh_token?: string;
  expires_in: number;
}) {
  const previous = readTokens();
  const tokens: StoredTokens = {
    accessToken: data.access_token,
    refreshToken: data.refresh_token ?? previous?.refreshToken ?? "",
    expiresAt: Date.now() + (data.expires_in - 60) * 1000,
  };
  localStorage.setItem(TOKEN_KEY, JSON.stringify(tokens));
}

export function isLoggedIn(): boolean {
  return readTokens() !== null;
}

export async function redirectToLogin(): Promise<void> {
  if (!CLIENT_ID) throw new Error("VITE_SPOTIFY_CLIENT_ID is not set");
  const verifier = generateCodeVerifier();
  localStorage.setItem(VERIFIER_KEY, verifier);
  const challenge = await generateCodeChallenge(verifier);

  const params = new URLSearchParams({
    client_id: CLIENT_ID,
    response_type: "code",
    redirect_uri: REDIRECT_URI,
    scope: SCOPES,
    code_challenge_method: "S256",
    code_challenge: challenge,
  });
  window.location.href = `https://accounts.spotify.com/authorize?${params}`;
}

async function fetchToken(body: URLSearchParams): Promise<void> {
  const res = await fetch("https://accounts.spotify.com/api/token", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body,
  });
  if (!res.ok) {
    const text = await res.text();
    throw new Error(`Token request failed (${res.status}): ${text}`);
  }
  storeTokenResponse(await res.json());
}

export async function exchangeCodeForTokens(code: string): Promise<void> {
  if (!CLIENT_ID) throw new Error("VITE_SPOTIFY_CLIENT_ID is not set");
  const verifier = localStorage.getItem(VERIFIER_KEY);
  if (!verifier) throw new Error("Missing PKCE code verifier — please log in again");

  await fetchToken(
    new URLSearchParams({
      client_id: CLIENT_ID,
      grant_type: "authorization_code",
      code,
      redirect_uri: REDIRECT_URI,
      code_verifier: verifier,
    }),
  );
  localStorage.removeItem(VERIFIER_KEY);
}

let refreshPromise: Promise<void> | null = null;

export async function getAccessToken(): Promise<string> {
  const tokens = readTokens();
  if (!tokens) throw new Error("Not logged in");
  if (Date.now() < tokens.expiresAt) return tokens.accessToken;

  if (!tokens.refreshToken) {
    logout();
    throw new Error("Session expired — please log in again");
  }

  refreshPromise ??= fetchToken(
    new URLSearchParams({
      client_id: CLIENT_ID ?? "",
      grant_type: "refresh_token",
      refresh_token: tokens.refreshToken,
    }),
  ).finally(() => {
    refreshPromise = null;
  });

  try {
    await refreshPromise;
  } catch (err) {
    logout();
    throw err;
  }
  const refreshed = readTokens();
  if (!refreshed) throw new Error("Not logged in");
  return refreshed.accessToken;
}

export function logout(): void {
  localStorage.removeItem(TOKEN_KEY);
  localStorage.removeItem(VERIFIER_KEY);
}
