"use client";

import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const router = useRouter();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.message || "Login failed");
        setLoading(false);
        return;
      }
      window.dispatchEvent(new Event("insitu-auth-changed"));
      router.push("/");
      router.refresh();
    } catch {
      setError("Network error. Please try again.");
      setLoading(false);
    }
  }

  return (
    <div className="min-h-[80vh] grid lg:grid-cols-2">
      <div className="hidden lg:flex flex-col justify-between bg-[#0A1E3C] text-white p-12 border-r border-blue-900/40">
        <div>
          <div className="text-xs font-bold uppercase tracking-[0.2em] text-sky-400 mb-4">
            In-Situ Tender Trade
          </div>
          <h2 className="text-3xl font-extrabold leading-tight">
            Contractor & Agency Access Portal
          </h2>
          <p className="text-slate-400 mt-4 text-sm max-w-md">
            Secure access to verified in-situ machining tenders, technical
            documents, eligibility checklists, and bid intelligence.
          </p>
        </div>
        <div className="text-xs text-slate-500">
          Independent B2B information platform · India
        </div>
      </div>

      <div className="flex items-center justify-center p-6 md:p-12 bg-slate-50">
        <div className="w-full max-w-md bg-white rounded-2xl border border-slate-200 shadow-sm p-8">
          <h1 className="text-2xl font-extrabold text-slate-900">Sign In</h1>
          <p className="text-sm text-slate-500 mt-1 mb-6">
            Enter your registered contractor credentials.
          </p>

          {error && (
            <div className="mb-5 text-sm bg-red-50 border border-red-200 text-red-700 rounded-lg p-3">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5">
                Username or Email
              </label>
              <input
                type="text"
                required
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="w-full px-4 py-2.5 rounded-lg border border-slate-300 text-sm focus:ring-2 focus:ring-sky-500 outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5">
                Password
              </label>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-4 py-2.5 rounded-lg border border-slate-300 text-sm focus:ring-2 focus:ring-sky-500 outline-none"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 rounded-lg bg-[#0A1E3C] hover:bg-[#112240] text-white font-semibold text-sm transition disabled:opacity-60"
            >
              {loading ? "Signing in..." : "Sign In"}
            </button>
          </form>

          <p className="text-center text-sm text-slate-500 mt-6">
            New contractor?{" "}
            <Link
              href="/subscribe"
              className="text-sky-600 font-semibold hover:underline"
            >
              Apply for Pro Subscription
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
