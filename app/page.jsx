import { Suspense } from "react";
import TenderExplorer from "./components/TenderExplorer";
import { getActiveTenders } from "./_lib/tenders";
import { getCategories } from "./_lib/categories";

async function TenderSection() {
  const [tenders, categories] = await Promise.all([
    getActiveTenders(),
    getCategories(),
  ]);
  return <TenderExplorer tenders={tenders} categories={categories} title="Active Tenders" />;
}

export default function HomePage() {
  return (
    <>
      <section className="bg-slate-900 text-white py-20 px-6 text-center border-b border-slate-800">
        <div className="max-w-4xl mx-auto">
          <span className="inline-block text-xs font-semibold uppercase tracking-widest text-sky-300 bg-sky-500/10 border border-sky-500/30 px-4 py-1.5 rounded-full mb-5">
            India's Dedicated Tender Portal
          </span>
          <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight mb-5 text-white">
            Exclusively for <span className="text-sky-400">In-Situ Machining</span>
          </h1>
          <p className="text-slate-300 text-base md:text-lg max-w-2xl mx-auto">
            Verified, active tenders — In-situ shaft machining, boring, flange facing, journal machining, valve repair, rebabbitting and more.
          </p>
        </div>
      </section>
      <div id="tenders">
        <Suspense fallback={<div className="max-w-7xl mx-auto px-6 py-16 text-center text-slate-500">Loading active tenders...</div>}>
          <TenderSection />
        </Suspense>
      </div>
    </>
  );
}