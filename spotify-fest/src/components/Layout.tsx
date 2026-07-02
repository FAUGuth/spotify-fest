import { NavLink, Outlet, useNavigate } from "react-router-dom";
import { logout } from "../auth/spotifyAuth";

const linkClass = ({ isActive }: { isActive: boolean }) =>
  `rounded-full px-4 py-1.5 text-sm font-semibold transition-colors ${
    isActive
      ? "bg-spotify text-black"
      : "text-zinc-300 hover:bg-zinc-800 hover:text-white"
  }`;

export default function Layout() {
  const navigate = useNavigate();

  return (
    <div className="min-h-dvh bg-zinc-950 text-zinc-100">
      <header className="sticky top-0 z-40 border-b border-zinc-800 bg-zinc-950/90 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3">
          <NavLink to="/stats" className="font-display text-lg tracking-wide text-spotify">
            FESTIFY<span className="text-white">STATS</span>
          </NavLink>
          <nav className="flex items-center gap-1 sm:gap-2">
            <NavLink to="/stats" className={linkClass}>
              Stats
            </NavLink>
            <NavLink to="/poster" className={linkClass}>
              Poster
            </NavLink>
            <button
              onClick={() => {
                logout();
                navigate("/");
              }}
              className="rounded-full px-3 py-1.5 text-sm text-zinc-500 transition-colors hover:bg-zinc-800 hover:text-white"
            >
              Log out
            </button>
          </nav>
        </div>
      </header>
      <main className="mx-auto max-w-6xl px-4 py-6 sm:py-8">
        <Outlet />
      </main>
    </div>
  );
}
