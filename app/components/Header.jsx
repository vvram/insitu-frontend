"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { SITE_CONFIG } from "../_lib/config";

export default function Header() {
  const router = useRouter();
  const [user, setUser] = useState(null);
  const [loaded, setLoaded] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  async function loadUser() {
    try {
      const res = await fetch("/api/auth/me", { cache: "no-store" });
      const data = await res.json();
      setUser(data.user || null);
    } catch {
      setUser(null);
    } finally {
      setLoaded(true);
    }
  }

  useEffect(() => {
    const timer = setTimeout(() => {
      loadUser();
    }, 0);
    return () => clearTimeout(timer);
  }, []);

  async function handleLogout() {
    await fetch("/api/auth/logout", { method: "POST" });
    setUser(null);
    setMenuOpen(false);
    router.push("/");
    router.refresh();
  }

  return (
    <header className="sticky top-0 z-50 bg-slate-950 text-white border-b border-slate-800/80 backdrop-blur">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
        <Link
          href="/"
          className="flex items-center gap-3"
          onClick={() => setMenuOpen(false)}
        >
          <div className="w-9 h-9 rounded-lg border border-sky-400/80 bg-sky-500/10 flex items-center justify-center font-bold text-sky-400">
            N
          </div>
          <div>
            <div className="font-extrabold tracking-wide text-sm leading-none text-white">
              {SITE_CONFIG.name}
            </div>
            <div className="text-[10px] text-sky-300/90 tracking-[0.18em] uppercase mt-1">
              {SITE_CONFIG.tagline}
            </div>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-7 text-sm">
          <Link href="/" className="text-slate-300 hover:text-white transition">
            Tenders
          </Link>
          <Link
            href="/expired-tenders"
            className="text-slate-300 hover:text-white transition"
          >
            Expired Tenders
          </Link>

          {loaded && user ? (
            <>
              <span className="text-xs px-2.5 py-1 rounded-full border border-slate-700 bg-slate-900 text-slate-300">
                {user.username} ·{" "}
                <span
                  className={
                    user.is_pro
                      ? "text-emerald-400 font-semibold"
                      : "text-amber-400 font-semibold"
                  }
                >
                  {user.is_pro ? "PRO" : user.status?.toUpperCase() || "FREE"}
                </span>
              </span>
              <button
                type="button"
                onClick={handleLogout}
                className="text-slate-300 hover:text-white transition"
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <Link
                href="/login"
                className="text-slate-300 hover:text-white transition"
              >
                Login
              </Link>
              <Link
                href="/subscribe"
                className="bg-sky-500 hover:bg-sky-400 text-slate-950 font-semibold px-4 py-2 rounded-lg transition shadow-sm"
              >
                Subscribe
              </Link>
            </>
          )}
        </nav>

        {/* Mobile Hamburger */}
        <button
          type="button"
          aria-label="Toggle menu"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((v) => !v)}
          className="md:hidden flex flex-col justify-center items-center w-10 h-10 rounded-lg border border-slate-800 bg-slate-900"
        >
          <span className="block w-5 h-0.5 bg-slate-200 mb-1" />
          <span className="block w-5 h-0.5 bg-slate-200 mb-1" />
          <span className="block w-5 h-0.5 bg-slate-200" />
        </button>
      </div>

      {/* Mobile Menu Panel */}
      {menuOpen && (
        <div className="md:hidden bg-slate-950 border-t border-slate-800 px-6 py-5 space-y-4 text-sm">
          <Link
            href="/"
            onClick={() => setMenuOpen(false)}
            className="block text-slate-200 hover:text-white"
          >
            Tenders
          </Link>
          <Link
            href="/expired-tenders"
            onClick={() => setMenuOpen(false)}
            className="block text-slate-200 hover:text-white"
          >
            Expired Tenders
          </Link>

          {loaded && user ? (
            <>
              <div className="text-xs px-3 py-1.5 rounded-lg border border-slate-800 bg-slate-900 inline-block text-slate-300">
                {user.username} ·{" "}
                <span
                  className={
                    user.is_pro
                      ? "text-emerald-400 font-semibold"
                      : "text-amber-400 font-semibold"
                  }
                >
                  {user.is_pro ? "PRO" : user.status?.toUpperCase() || "FREE"}
                </span>
              </div>
              <button
                type="button"
                onClick={handleLogout}
                className="block w-full text-left text-slate-300 hover:text-white"
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <Link
                href="/login"
                onClick={() => setMenuOpen(false)}
                className="block text-slate-200 hover:text-white"
              >
                Login
              </Link>
              <Link
                href="/subscribe"
                onClick={() => setMenuOpen(false)}
                className="block text-center bg-sky-500 hover:bg-sky-400 text-slate-950 font-semibold px-4 py-2.5 rounded-lg transition"
              >
                Subscribe
              </Link>
            </>
          )}
        </div>
      )}
    </header>
  );
}
