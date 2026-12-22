// app/expired-tenders/page.jsx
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
      <section className="bg-slate-950 text-white py-14 px-6 border-b border-slate-800 text-center">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-3xl md:text-4xl font-extrabold text-white mb-3">
            Expired Tenders
          </h1>
          <p className="text-slate-300 text-base">
            Past in-situ machining tenders that have already closed.
          </p>
        </div>
      </section>

      <Suspense
        fallback={
          <div className="max-w-7xl mx-auto px-6 py-16 text-center text-slate-500">
            Loading expired tenders...
          </div>
        }
      >
        <ExpiredSection />
      </Suspense>
    </div>
  );
}
