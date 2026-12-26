"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

export default function HeroSearch() {
  const router = useRouter();
  const [q, setQ] = useState("");

  function onSubmit(e) {
    e.preventDefault();
    const query = q.trim();
    if (query) {
      router.push(`/?q=${encodeURIComponent(query)}#tenders`);
    } else {
      router.push("/#tenders");
    }
  }

  return (
    <form
      onSubmit={onSubmit}
      className="flex flex-col sm:flex-row gap-2 w-full max-w-2xl"
    >
      <div className="relative flex-1">
        <svg
          className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          aria-hidden="true"
        >
          <circle cx="11" cy="11" r="7" />
          <path d="m20 20-3.5-3.5" />
        </svg>
        <input
          type="search"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Search tender ID, organisation or scope..."
          aria-label="Search tenders"
          className="w-full bg-slate-800/80 border border-slate-700 focus:border-sky-500 focus:ring-2 focus:ring-sky-500/30 text-white placeholder:text-slate-400 text-sm rounded-lg pl-11 pr-4 py-3 outline-none transition"
        />
      </div>

      <button
        type="submit"
        className="inline-flex items-center justify-center gap-2 bg-gradient-to-br from-sky-500 to-sky-600 hover:from-sky-600 hover:to-sky-700 text-white font-semibold text-sm px-6 py-3 rounded-lg shadow-lg shadow-sky-900/30 transition whitespace-nowrap"
      >
        Search Tenders
      </button>
    </form>
  );
}
