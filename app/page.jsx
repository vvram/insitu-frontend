import { Suspense } from "react";
import TenderExplorer from "./components/TenderExplorer";
import { getActiveTenders } from "./_lib/tenders";
import { getCategories } from "./_lib/categories";
import { getDaysUntil, decodeHtml } from "./_lib/format";

/* ---------------- Right-side Live Snapshot ---------------- */
async function HeroSnapshot() {
  const tenders = await getActiveTenders();

  const withDays = tenders.map((t) => ({
    ...t,
    daysLeft: getDaysUntil(t?.tender_meta?.closing_date),
  }));

  const closingSoon = withDays.filter(
    (t) => t.daysLeft !== null && t.daysLeft >= 0 && t.daysLeft <= 7,
  );
  const soonList = (closingSoon.length > 0 ? closingSoon : withDays).slice(
    0,
    3,
  );

  return (
    <div className="relative rounded-xl border border-slate-700/60 bg-slate-900/60 backdrop-blur-sm p-5 shadow-2xl shadow-sky-950/50">
      <div className="pointer-events-none absolute -top-16 -right-16 w-40 h-40 rounded-full bg-sky-500/20 blur-3xl" />

      <div className="relative flex items-center justify-between mb-4">
        <span className="inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.16em] text-sky-300">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
          Live Snapshot
        </span>
        <span className="text-[10px] text-slate-500 font-mono">
          Updated daily
        </span>
      </div>

      <div className="relative grid grid-cols-2 gap-3 mb-4">
        <div className="rounded-lg bg-slate-800/70 border border-slate-700/50 p-3">
          <div className="text-2xl font-extrabold text-white">
            {tenders.length}
          </div>
          <div className="text-[10px] uppercase tracking-wider text-slate-400 mt-0.5">
            Active Tenders
          </div>
        </div>
        <div className="rounded-lg bg-slate-800/70 border border-slate-700/50 p-3">
          <div className="text-2xl font-extrabold text-red-400">
            {closingSoon.length}
          </div>
          <div className="text-[10px] uppercase tracking-wider text-slate-400 mt-0.5">
            Closing ≤ 7 Days
          </div>
        </div>
      </div>

      <div className="relative">
        <div className="text-[10px] font-bold uppercase tracking-[0.14em] text-slate-500 mb-2">
          Closing Soon
        </div>
        <div className="space-y-2">
          {soonList.length === 0 && (
            <p className="text-xs text-slate-500">No active tenders.</p>
          )}
          {soonList.map((t) => {
            const meta = t.tender_meta || {};
            const title = decodeHtml(t.title?.rendered || "Untitled");
            const urgent =
              t.daysLeft !== null && t.daysLeft >= 0 && t.daysLeft <= 7;
            return (
              <a
                key={t.id}
                href={`/tenders/${t.slug}`}
                className="block rounded-lg bg-slate-800/50 hover:bg-slate-800 border border-slate-700/40 p-3 transition group"
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="text-xs font-semibold text-slate-100 leading-snug line-clamp-2 group-hover:text-sky-300 transition">
                    {title}
                  </div>
                  {urgent && (
                    <span className="shrink-0 text-[10px] font-bold px-1.5 py-0.5 rounded bg-red-500/15 text-red-300 border border-red-500/30">
                      {t.daysLeft === 0 ? "Today" : `${t.daysLeft}d`}
                    </span>
                  )}
                </div>
                <div className="text-[10px] text-slate-400 mt-1 truncate">
                  {decodeHtml(meta.organisation) || "—"}
                </div>
              </a>
            );
          })}
        </div>
      </div>

      <a
        href="#tenders"
        className="relative mt-4 flex items-center justify-center gap-1.5 w-full py-2 rounded-md bg-sky-500/10 hover:bg-sky-500/20 border border-sky-500/30 text-sky-300 text-xs font-semibold transition"
      >
        View all tenders →
      </a>
    </div>
  );
}

/* ---------------- Snapshot skeleton (visible loading state) ---------------- */
function HeroSnapshotSkeleton() {
  return (
    <div className="rounded-xl border border-slate-700/60 bg-slate-900/60 p-5">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <span className="w-1.5 h-1.5 rounded-full bg-slate-600 animate-pulse" />
          <div className="h-2.5 w-24 rounded bg-slate-700/70 animate-pulse" />
        </div>
        <div className="h-2.5 w-20 rounded bg-slate-700/50 animate-pulse" />
      </div>

      <div className="grid grid-cols-2 gap-3 mb-4">
        <div className="rounded-lg bg-slate-800/70 border border-slate-700/50 p-3">
          <div className="h-7 w-10 rounded bg-slate-700/70 animate-pulse" />
          <div className="h-2.5 w-24 rounded bg-slate-700/50 animate-pulse mt-2" />
        </div>
        <div className="rounded-lg bg-slate-800/70 border border-slate-700/50 p-3">
          <div className="h-7 w-10 rounded bg-slate-700/70 animate-pulse" />
          <div className="h-2.5 w-28 rounded bg-slate-700/50 animate-pulse mt-2" />
        </div>
      </div>

      <div className="h-2.5 w-20 rounded bg-slate-700/60 animate-pulse mb-2" />

      <div className="space-y-2">
        {[0, 1, 2].map((i) => (
          <div
            key={i}
            className="rounded-lg bg-slate-800/50 border border-slate-700/40 p-3"
          >
            <div className="flex items-start justify-between gap-2">
              <div className="space-y-1.5 flex-1">
                <div className="h-3 w-full rounded bg-slate-700/60 animate-pulse" />
                <div className="h-3 w-3/4 rounded bg-slate-700/60 animate-pulse" />
              </div>
              <div className="h-4 w-10 rounded bg-slate-700/50 animate-pulse shrink-0" />
            </div>
            <div className="h-2.5 w-1/2 rounded bg-slate-700/40 animate-pulse mt-2" />
          </div>
        ))}
      </div>

      <div className="mt-4 h-9 rounded-md bg-slate-800/60 border border-slate-700/40 animate-pulse" />
    </div>
  );
}

/* ---------------- Stats strip ---------------- */
async function HeroStats() {
  const [tenders, categories] = await Promise.all([
    getActiveTenders(),
    getCategories(),
  ]);

  const closingSoon = tenders.filter((t) => {
    const d = getDaysUntil(t?.tender_meta?.closing_date);
    return d !== null && d >= 0 && d <= 7;
  }).length;

  const items = [
    {
      label: "Active Tenders",
      value: tenders.length,
      icon: (
        <svg
          width="14"
          height="14"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          aria-hidden="true"
        >
          <path d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2" />
          <path d="M9 5a2 2 0 012-2h2a2 2 0 012 2M9 5a2 2 0 002 2h2a2 2 0 002-2" />
        </svg>
      ),
    },
    {
      label: "Categories",
      value: categories.length,
      icon: (
        <svg
          width="14"
          height="14"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          aria-hidden="true"
        >
          <rect x="3" y="3" width="7" height="7" rx="1" />
          <rect x="14" y="3" width="7" height="7" rx="1" />
          <rect x="3" y="14" width="7" height="7" rx="1" />
          <rect x="14" y="14" width="7" height="7" rx="1" />
        </svg>
      ),
    },
    {
      label: "Closing ≤ 7 Days",
      value: closingSoon,
      accent: true,
      badge: closingSoon > 0 ? "Urgent" : null,
      icon: (
        <svg
          width="14"
          height="14"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          aria-hidden="true"
        >
          <circle cx="12" cy="12" r="9" />
          <path d="M12 7v5l3 2" />
        </svg>
      ),
    },
    {
      label: "Verified Source",
      value: "GeM / PSU",
      icon: (
        <svg
          width="14"
          height="14"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.2"
          aria-hidden="true"
        >
          <circle cx="12" cy="12" r="9" />
          <path d="M9 12l2 2 4-4" />
        </svg>
      ),
    },
  ];

  return (
    <div className="mt-9 rounded-lg border border-slate-700/60 bg-[#0B1E36]/90 backdrop-blur-sm px-4 py-3">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-x-4 gap-y-3">
        {items.map((it, idx) => (
          <div
            key={it.label}
            className={`flex items-center gap-2.5 min-w-0 ${
              idx > 0 ? "md:border-l md:border-slate-700/50 md:pl-4" : ""
            }`}
          >
            <div className="w-8 h-8 rounded-md border border-slate-700/70 bg-slate-800/60 flex items-center justify-center text-sky-400 shrink-0">
              {it.icon}
            </div>
            <div className="min-w-0">
              <div className="flex items-baseline gap-1.5">
                <span
                  className={`text-lg font-extrabold tracking-tight leading-none ${
                    it.accent ? "text-red-400" : "text-white"
                  }`}
                >
                  {it.value}
                </span>
                {it.badge && (
                  <span className="text-[9px] font-bold uppercase tracking-[0.08em] text-red-400 bg-red-500/10 border border-red-500/30 px-1 py-0.5 rounded leading-none">
                    {it.badge}
                  </span>
                )}
              </div>
              <div className="text-[10px] font-semibold uppercase tracking-[0.14em] text-slate-400 mt-1 leading-none truncate">
                {it.label}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ---------------- Stats skeleton ---------------- */
function HeroStatsSkeleton() {
  return (
    <div className="mt-9 rounded-lg border border-slate-700/60 bg-[#0B1E36]/90 px-4 py-3">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-x-4 gap-y-3">
        {[0, 1, 2, 3].map((i) => (
          <div
            key={i}
            className={`flex items-center gap-2.5 ${
              i > 0 ? "md:border-l md:border-slate-700/50 md:pl-4" : ""
            }`}
          >
            <div className="w-8 h-8 rounded-md border border-slate-700/70 bg-slate-800/60 animate-pulse shrink-0" />
            <div className="space-y-1.5">
              <div className="h-4 w-8 rounded bg-slate-700/70 animate-pulse" />
              <div className="h-2.5 w-20 rounded bg-slate-700/50 animate-pulse" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ---------------- Tender grid ---------------- */
async function TenderSection() {
  const [tenders, categories] = await Promise.all([
    getActiveTenders(),
    getCategories(),
  ]);

  return (
    <TenderExplorer
      tenders={tenders}
      categories={categories}
      title="Active Tenders"
    />
  );
}

/* ---------------- Homepage ---------------- */
export default function HomePage() {
  return (
    <>
      {/* HERO */}
      <section
        className="relative overflow-x-hidden text-white border-b border-slate-800"
        style={{
          background:
            "radial-gradient(ellipse at 15% 0%, rgba(14,165,233,0.22), transparent 55%), radial-gradient(ellipse at 85% 100%, rgba(56,189,248,0.12), transparent 55%), #0F172A",
        }}
      >
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 opacity-[0.14]"
          style={{
            backgroundImage:
              "linear-gradient(to right, rgba(148,163,184,0.18) 1px, transparent 1px), linear-gradient(to bottom, rgba(148,163,184,0.18) 1px, transparent 1px)",
            backgroundSize: "44px 44px",
            maskImage:
              "radial-gradient(ellipse at center, black, transparent 75%)",
            WebkitMaskImage:
              "radial-gradient(ellipse at center, black, transparent 75%)",
          }}
        />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 py-12 md:py-16">
          <div className="grid grid-cols-1 lg:grid-cols-[1.15fr_0.85fr] gap-10 items-center">
            {/* LEFT */}
            <div className="min-w-0 w-full">
              <span className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.18em] text-sky-300 border border-sky-500/30 bg-sky-500/10 px-3 py-1 rounded">
                <span className="w-1.5 h-1.5 rounded-full bg-sky-400 animate-pulse" />
                India&apos;s Dedicated Tender Portal
              </span>

              <h1 className="mt-5 break-words text-3xl md:text-5xl font-extrabold tracking-tight leading-[1.08] text-white">
                In-Situ Machining Tenders,{" "}
                <span className="bg-gradient-to-r from-sky-400 via-sky-300 to-cyan-300 bg-clip-text text-transparent">
                  Curated &amp; Verified.
                </span>
              </h1>

              <p className="mt-4 break-words text-slate-300 text-base md:text-lg max-w-2xl leading-relaxed">
                Live opportunities from NTPC, ONGC, BHEL, IOCL and other PSU
                buyers — tender IDs, deadlines, bid values and downloadable
                documents in one place.
              </p>

              {/* Search */}
              <form action="/" method="get" className="mt-7 w-full max-w-xl">
                <div className="flex flex-col sm:flex-row gap-2">
                  <div className="relative w-full sm:flex-1">
                    <svg
                      className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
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
                      name="q"
                      placeholder="Search tender ID, organisation or scope..."
                      aria-label="Search tenders"
                      className="w-full h-12 min-h-[48px] bg-slate-800/80 border border-slate-700 focus:border-sky-500 focus:ring-2 focus:ring-sky-500/30 text-white placeholder:text-slate-400 text-sm rounded-lg pl-10 pr-4 outline-none transition"
                    />
                  </div>
                  <button
                    type="submit"
                    className="w-full sm:w-auto h-12 min-h-[48px] px-5 inline-flex items-center justify-center gap-2 bg-gradient-to-br from-sky-500 to-sky-600 hover:from-sky-600 hover:to-sky-700 text-white font-semibold text-sm rounded-lg shadow-lg shadow-sky-900/30 transition whitespace-nowrap"
                  >
                    Search
                  </button>
                </div>
              </form>

              {/* CTA row */}
              <div className="mt-3 flex flex-col sm:flex-row gap-2 w-full max-w-xl">
                <a
                  href="#tenders"
                  className="w-full sm:flex-1 h-12 min-h-[48px] px-5 inline-flex items-center justify-center gap-2 bg-gradient-to-br from-sky-500 to-sky-600 hover:from-sky-600 hover:to-sky-700 text-white font-semibold text-sm rounded-lg shadow-lg shadow-sky-900/30 transition whitespace-nowrap"
                >
                  Browse Tenders ↓
                </a>
                <a
                  href="/subscribe"
                  className="w-full sm:flex-1 h-12 min-h-[48px] px-5 inline-flex items-center justify-center gap-2 border border-slate-600 hover:border-sky-400 text-slate-200 hover:text-white font-semibold text-sm rounded-lg transition bg-slate-800/40 whitespace-nowrap"
                >
                  Unlock Pro
                </a>
              </div>

              <div className="mt-7 flex flex-wrap gap-x-6 gap-y-2 text-[12px] text-slate-400">
                <span className="flex items-center gap-1.5">
                  <span className="text-sky-400">✓</span> Verified GeM &amp; PSU
                  sources
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="text-sky-400">✓</span> Daily updated
                  deadlines
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="text-sky-400">✓</span> Secure PDF downloads
                  for Pro
                </span>
              </div>
            </div>

            {/* RIGHT — snapshot */}
            <div className="hidden lg:block">
              <Suspense fallback={<HeroSnapshotSkeleton />}>
                <HeroSnapshot />
              </Suspense>
            </div>
          </div>

          {/* Stats strip */}
          <Suspense fallback={<HeroStatsSkeleton />}>
            <HeroStats />
          </Suspense>
        </div>
      </section>

      {/* TENDERS */}
      <div id="tenders" className="scroll-mt-20">
        <Suspense
          fallback={
            <div className="max-w-7xl mx-auto px-6 py-16 text-center text-slate-500 text-sm">
              Loading active tenders...
            </div>
          }
        >
          <TenderSection />
        </Suspense>
      </div>
    </>
  );
}
