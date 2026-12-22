// app/tenders/[slug]/page.jsx

import { Suspense } from "react";
import { connection } from "next/server";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getTenderBySlug } from "../../_lib/tenders";
import {
  decodeHtml,
  getDaysUntil,
  formatDate,
  formatCurrency,
} from "../../_lib/format";
import { getServerToken, getServerUser } from "../../_lib/auth";
import TenderDocuments from "../../components/TenderDocuments";

async function DetailContent({ params }) {
  await connection();

  const { slug } = await params;
  const token = await getServerToken();
  const user = await getServerUser();
  const tender = await getTenderBySlug(slug, token);
  if (!tender) notFound();

  const meta = tender.tender_meta || {};
  const title = decodeHtml(tender.title?.rendered || "Untitled Tender");
  const days = getDaysUntil(meta.closing_date);
  const isUrgent = days !== null && days >= 0 && days <= 7;
  const category =
    (tender.categoryList && tender.categoryList[0]?.name) ||
    "In-Situ Machining";

  const isPro = Boolean(user?.is_pro);
  const locked = !isPro;

  return (
    <div>
      <section className="bg-slate-950 text-white py-14 px-6 border-b border-slate-800">
        <div className="max-w-6xl mx-auto">
          <Link
            href="/"
            className="text-sky-400 text-xs font-semibold uppercase tracking-wider hover:underline"
          >
            ← Back to All Tenders
          </Link>

          <div className="flex flex-wrap items-center gap-3 mt-5 mb-4">
            <span className="text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-md bg-sky-500/15 text-sky-300 border border-sky-500/30">
              {category}
            </span>
            {isUrgent && (
              <span className="text-xs font-semibold px-3 py-1 rounded-md bg-red-500/15 text-red-300 border border-red-500/30">
                {days === 0 ? "Closing today" : `Closes in ${days} days`}
              </span>
            )}
            {meta.featured === "1" && (
              <span className="text-xs font-semibold px-3 py-1 rounded-md bg-amber-400/15 text-amber-300 border border-amber-400/30">
                ★ Featured
              </span>
            )}
          </div>

          <h1 className="text-2xl md:text-4xl font-extrabold leading-tight text-white max-w-4xl">
            {title}
          </h1>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-6 py-10">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_320px] gap-8 items-start">
          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 md:p-8 space-y-8">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pb-8 border-b border-slate-200">
              <div>
                <p className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">
                  Organisation
                </p>
                <p className="mt-1 font-semibold text-slate-900">
                  {decodeHtml(meta.organisation) || "—"}
                </p>
              </div>
              <div>
                <p className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">
                  Insitu Tender ID
                </p>
                <p className="mt-1 font-mono font-semibold text-slate-900">
                  {decodeHtml(meta.bid_no) || "—"}
                </p>
              </div>
              <div>
                <p className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">
                  Location
                </p>
                <p className="mt-1 font-semibold text-slate-900">
                  {decodeHtml(meta.location) || "—"}
                </p>
              </div>
              <div>
                <p className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">
                  Closing Date
                </p>
                <p
                  className={`mt-1 font-semibold ${
                    isUrgent ? "text-red-600" : "text-slate-900"
                  }`}
                >
                  {formatDate(meta.closing_date)}
                </p>
              </div>
              <div>
                <p className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">
                  Site Visit Date
                </p>
                <p className="mt-1 font-semibold text-slate-900">
                  {meta.site_visit_date
                    ? formatDate(meta.site_visit_date)
                    : "—"}
                </p>
              </div>
              <div>
                <p className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">
                  Document Fee
                </p>
                <p className="mt-1 font-semibold text-slate-900">
                  {meta.document_fee ? formatCurrency(meta.document_fee) : "—"}
                </p>
              </div>
            </div>

            {meta.quick_summary && (
              <div className="bg-slate-50 border border-slate-200 rounded-xl p-5">
                <h2 className="text-base font-bold text-slate-900 mb-2">
                  ⚡ Quick Summary
                </h2>
                <p className="text-sm text-slate-700 whitespace-pre-line">
                  {decodeHtml(meta.quick_summary)}
                </p>
              </div>
            )}

            {meta.eligibility && (
              <div className="bg-slate-50 border border-slate-200 rounded-xl p-5">
                <h2 className="text-base font-bold text-slate-900 mb-2">
                  ✓ Eligibility Checklist
                </h2>
                <p className="text-sm text-slate-700 whitespace-pre-line">
                  {decodeHtml(meta.eligibility)}
                </p>
              </div>
            )}

            <div>
              <h2 className="text-lg font-bold text-slate-900 mb-3">
                Tender Description
              </h2>
              {tender.content?.rendered ? (
                <div
                  className="text-sm text-slate-700 leading-relaxed space-y-3"
                  dangerouslySetInnerHTML={{ __html: tender.content.rendered }}
                />
              ) : (
                <p className="text-sm text-slate-500">
                  No additional description provided for this tender.
                </p>
              )}
            </div>

            <TenderDocuments
              docs={meta.docs || []}
              locked={locked}
              tenderId={tender.id}
              tenderTitle={title}
              slug={slug}
            />
          </div>

          {/* Right Sticky Corporate Sidebar */}
          <aside className="space-y-4 lg:sticky lg:top-24">
            <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6">
              <p className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">
                Bid Value
              </p>
              <p className="text-2xl font-extrabold text-sky-600 mt-1">
                {formatCurrency(meta.value)}
              </p>

              <div className="mt-5 pt-5 border-t border-slate-100">
                <p className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">
                  EMD
                </p>
                <p className="text-lg font-bold text-slate-900 mt-1">
                  {formatCurrency(meta.emd)}
                </p>
              </div>

              <div className="mt-5 pt-5 border-t border-slate-100">
                <p className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">
                  Contact Person
                </p>
                <p className="text-sm font-semibold text-slate-900 mt-1">
                  {decodeHtml(meta.contact_person) || "—"}
                </p>
              </div>
            </div>

            <div className="bg-slate-950 text-white rounded-2xl p-6 border border-slate-800">
              <p className="text-xs font-semibold text-sky-300 uppercase tracking-wider">
                Access Status
              </p>
              <p className="text-base font-bold mt-2">
                {isPro ? "Pro Subscriber Active" : "Free / Guest View"}
              </p>
              <p className="text-xs text-slate-400 mt-1">
                {isPro
                  ? "You can download all attached tender documents."
                  : "Login with a Pro account to unlock documents."}
              </p>
            </div>
          </aside>
        </div>
      </section>
    </div>
  );
}

export default function TenderDetailPage({ params }) {
  return (
    <Suspense
      fallback={
        <div className="max-w-5xl mx-auto px-6 py-20 text-center text-slate-500">
          Loading tender details...
        </div>
      }
    >
      <DetailContent params={params} />
    </Suspense>
  );
}
