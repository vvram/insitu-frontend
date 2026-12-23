"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useCallback, useEffect, useState } from "react";

export default function Header() {
  const router = useRouter();
  const [user, setUser] = useState(null);
  const [loaded, setLoaded] = useState(false);

  const loadUser = useCallback(async () => {
    try {
      const res = await fetch("/api/auth/me", { cache: "no-store" });
      const data = await res.json();
      setUser(data.user || null);
    } catch {
      setUser(null);
    } finally {
      setLoaded(true);
    }
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => {
      loadUser();
    }, 0);
    return () => clearTimeout(timer);
  }, [loadUser]);

  // Refresh auth whenever login/logout dispatches this event
  useEffect(() => {
    const handler = () => loadUser();
    window.addEventListener("insitu-auth-changed", handler);
    window.addEventListener("focus", handler);
    return () => {
      window.removeEventListener("insitu-auth-changed", handler);
      window.removeEventListener("focus", handler);
    };
  }, [loadUser]);

  async function handleLogout() {
    await fetch("/api/auth/logout", { method: "POST" });
    setUser(null);
    window.dispatchEvent(new Event("insitu-auth-changed"));
    router.push("/");
    router.refresh();
  }

  return (
    <header className="sticky top-0 z-50 bg-slate-950 text-white border-b border-slate-800/80 backdrop-blur">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-lg border border-sky-400/80 bg-sky-500/10 flex items-center justify-center font-bold text-sky-400">
            N
          </div>
          <div>
            <div className="font-extrabold tracking-wide text-sm leading-none text-white">
              IN-SITU TENDER TRADE
            </div>
            <div className="text-[10px] text-sky-300/90 tracking-[0.18em] uppercase mt-1">
              In-Situ Machining Tenders
            </div>
          </div>
        </Link>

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
                {user.username}
                {" · "}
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
      </div>
    </header>
  );
}
