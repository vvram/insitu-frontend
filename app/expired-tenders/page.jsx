import { Suspense } from "react";
import TenderExplorer from "../components/TenderExplorer";
import { getExpiredTenders } from "../_lib/tenders";
import { getCategories } from "../_lib/categories";

async function ExpiredSection() {
  const [tenders, categories] = await Promise.all([
    getExpiredTenders(),
    getCategories(),
  ]);

  return (
    <TenderExplorer
      tenders={tenders}
      categories={categories}
      title="Expired Tenders"
    />
  );
}

export default function ExpiredTendersPage() {
  return (
    <div>
      <section className="bg-[#0A1E3C] text-white border-b border-blue-900/40">
        <div className="max-w-7xl mx-auto px-6 py-10">
          <span className="inline-block text-[11px] font-bold uppercase tracking-[0.18em] text-sky-300 border border-sky-500/30 bg-sky-500/10 px-3 py-1 rounded">
            Archive
          </span>
          <h1 className="mt-4 text-2xl md:text-3xl font-extrabold text-white">
            Expired Tenders
          </h1>
          <p className="mt-2 text-slate-400 text-sm md:text-base">
            Past in-situ machining tenders that have already closed.
          </p>
        </div>
      </section>

      <Suspense
        fallback={
          <div className="max-w-7xl mx-auto px-6 py-16 text-center text-slate-500 text-sm">
            Loading expired tenders...
          </div>
        }
      >
        <ExpiredSection />
      </Suspense>
    </div>
  );
}
