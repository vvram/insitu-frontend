"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useCallback, useEffect, useState } from "react";

export default function Header() {
  const router = useRouter();
  const [user, setUser] = useState(null);
  const [loaded, setLoaded] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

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

  useEffect(() => {
    const handler = () => loadUser();
    window.addEventListener("insitu-auth-changed", handler);
    window.addEventListener("focus", handler);
    return () => {
      window.removeEventListener("insitu-auth-changed", handler);
      window.removeEventListener("focus", handler);
    };
  }, [loadUser]);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  async function handleLogout() {
    await fetch("/api/auth/logout", { method: "POST" });
    setUser(null);
    setMobileOpen(false);
    window.dispatchEvent(new Event("insitu-auth-changed"));
    router.push("/");
    router.refresh();
  }

  const closeMobile = () => setMobileOpen(false);

  return (
    <header className="sticky top-0 z-50 bg-slate-900/95 text-white border-b border-slate-800 backdrop-blur-md shadow-lg shadow-slate-950/20">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between gap-4">
        <Link
          href="/"
          className="flex items-center gap-3 shrink-0"
          onClick={closeMobile}
        >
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

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-5 text-sm">
          <Link href="/" className="text-slate-300 hover:text-white transition">
            Tenders
          </Link>
          <Link
            href="/expired-tenders"
            className="text-slate-300 hover:text-white transition"
          >
            Expired Tenders
          </Link>
          <Link
            href="/about"
            className="text-slate-300 hover:text-white transition"
          >
            About Us
          </Link>
          <Link
            href="/contact"
            className="text-slate-300 hover:text-white transition"
          >
            Contact
          </Link>
          <Link
            href="/privacy-policy"
            className="text-slate-300 hover:text-white transition"
          >
            Privacy Policy
          </Link>
          <Link
            href="/terms-conditions"
            className="text-slate-300 hover:text-white transition"
          >
            Terms
          </Link>

          {loaded && user ? (
            <>
              <span className="text-xs px-2.5 py-1 rounded-full border border-blue-800 bg-[#112240] text-slate-300 whitespace-nowrap">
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
                className="bg-sky-500 hover:bg-sky-400 text-slate-950 font-semibold px-4 py-2 rounded-lg transition shadow-sm whitespace-nowrap"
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
          aria-expanded={mobileOpen}
          onClick={() => setMobileOpen((v) => !v)}
          className="lg:hidden inline-flex flex-col justify-center items-center w-10 h-10 rounded-lg border border-blue-800 bg-[#112240] text-white shrink-0"
        >
          <span
            className={`block w-5 h-0.5 bg-white transition-transform ${mobileOpen ? "translate-y-1.5 rotate-45" : ""}`}
          />
          <span
            className={`block w-5 h-0.5 bg-white mt-1 transition-opacity ${mobileOpen ? "opacity-0" : "opacity-100"}`}
          />
          <span
            className={`block w-5 h-0.5 bg-white mt-1 transition-transform ${mobileOpen ? "-translate-y-1.5 -rotate-45" : ""}`}
          />
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-blue-900/40 bg-[#0A1E3C] px-6 py-5 space-y-4">
          {loaded && user && (
            <div className="text-xs px-3 py-2 rounded-lg border border-blue-800 bg-[#112240] text-slate-300">
              Logged in as{" "}
              <strong className="text-white">{user.username}</strong> ·{" "}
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
          )}

          <Link
            href="/"
            onClick={closeMobile}
            className="block text-slate-200 hover:text-white text-sm font-medium"
          >
            Tenders
          </Link>
          <Link
            href="/expired-tenders"
            onClick={closeMobile}
            className="block text-slate-200 hover:text-white text-sm font-medium"
          >
            Expired Tenders
          </Link>
          <Link
            href="/about"
            onClick={closeMobile}
            className="block text-slate-200 hover:text-white text-sm font-medium"
          >
            About Us
          </Link>
          <Link
            href="/contact"
            onClick={closeMobile}
            className="block text-slate-200 hover:text-white text-sm font-medium"
          >
            Contact Us
          </Link>
          <Link
            href="/privacy-policy"
            onClick={closeMobile}
            className="block text-slate-200 hover:text-white text-sm font-medium"
          >
            Privacy Policy
          </Link>
          <Link
            href="/terms-conditions"
            onClick={closeMobile}
            className="block text-slate-200 hover:text-white text-sm font-medium"
          >
            Terms & Conditions
          </Link>

          {loaded && user ? (
            <button
              type="button"
              onClick={handleLogout}
              className="w-full text-left text-slate-200 hover:text-white text-sm font-medium"
            >
              Logout
            </button>
          ) : (
            <>
              <Link
                href="/login"
                onClick={closeMobile}
                className="block text-slate-200 hover:text-white text-sm font-medium"
              >
                Login
              </Link>
              <Link
                href="/subscribe"
                onClick={closeMobile}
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
