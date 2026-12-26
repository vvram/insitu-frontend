import { Suspense } from "react";
import TenderExplorer from "./components/TenderExplorer";
import { getActiveTenders } from "./_lib/tenders";
import { getCategories } from "./_lib/categories";
import { getDaysUntil } from "./_lib/format";

async function TenderSection() {
  const [tenders, categories] = await Promise.all([
    getActiveTenders(),
    getCategories(),
  ]);

  const closingSoon = tenders.filter((t) => {
    const d = getDaysUntil(t?.tender_meta?.closing_date);
    return d !== null && d >= 0 && d <= 7;
  }).length;

  const stats = [
    { label: "Active Tenders", value: tenders.length },
    { label: "Categories", value: categories.length },
    { label: "Closing ≤ 7 Days", value: closingSoon, accent: "text-red-600" },
    { label: "Verified Source", value: "GeM / PSU" },
  ];

  return (
    <>
      <section className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 divide-x divide-slate-100">
          {stats.map((s) => (
            <div key={s.label} className="px-4 py-5">
              <div
                className={`text-2xl font-extrabold tracking-tight ${s.accent || "text-slate-900"}`}
              >
                {s.value}
              </div>
              <div className="text-[11px] font-semibold uppercase tracking-[0.12em] text-slate-500 mt-1">
                {s.label}
              </div>
            </div>
          ))}
        </div>
      </section>

      <TenderExplorer
        tenders={tenders}
        categories={categories}
        title="Active Tenders"
      />
    </>
  );
}

export default function HomePage() {
  return (
    <>
      <section className="bg-[#0A1E3C] text-white border-b border-blue-900/40">
        <div className="max-w-7xl mx-auto px-6 py-14 md:py-16">
          <div className="max-w-3xl">
            <span className="inline-block text-[11px] font-bold uppercase tracking-[0.18em] text-sky-300 border border-sky-500/30 bg-sky-500/10 px-3 py-1 rounded">
              India&apos;s Dedicated Tender Portal
            </span>
            <h1 className="mt-5 text-3xl md:text-5xl font-extrabold tracking-tight leading-[1.1] text-white">
              In-Situ Machining Tenders,{" "}
              <span className="text-sky-400">Curated &amp; Verified.</span>
            </h1>
            <p className="mt-4 text-slate-400 text-base md:text-lg max-w-2xl leading-relaxed">
              Active tenders from NTPC, ONGC, BHEL, IOCL and other PSU buyers
              across India — deadlines, bid details and documents in one place.
            </p>
          </div>
        </div>
      </section>

      <div id="tenders">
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
