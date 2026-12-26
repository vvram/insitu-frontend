import { Suspense } from "react";
import { connection } from "next/server";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getTenderBySlug } from "../../_lib/tenders";
import { decodeHtml, getDaysUntil, formatDate } from "../../_lib/format";
import { getServerToken, getServerUser } from "../../_lib/auth";
import TenderDocuments from "../../components/TenderDocuments";

function formatMoney(raw) {
  if (!raw) return "—";
  const str = String(raw).trim();
  if (/[a-zA-Z]/.test(str)) return str; // e.g. "Refer Doc"
  const num = Number(str.replace(/[^0-9.]/g, ""));
  if (!num || Number.isNaN(num)) return str;
  const hasRupee = str.includes("₹");
  return `${hasRupee ? "" : "₹ "}${num.toLocaleString("en-IN", {
    maximumFractionDigits: 2,
  })}`;
}

function SpecRow({ label, children, valueClass = "" }) {
  return (
    <div className="grid grid-cols-[140px_1fr] gap-4 px-5 py-3 text-sm">
      <dt className="text-slate-500">{label}</dt>
      <dd className={`text-slate-900 font-medium ${valueClass}`}>{children}</dd>
    </div>
  );
}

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
  const isClosed = days !== null && days < 0;
  const category =
    (tender.categoryList && tender.categoryList[0]?.name) ||
    "In-Situ Machining";
  const isPro = Boolean(user?.is_pro);
  const locked = !isPro;

  return (
    <div className="scroll-mt-20">
      {/* Header */}
      <section className="bg-slate-900 text-white border-b border-slate-800">
        <div className="max-w-6xl mx-auto px-6 py-7">
          <nav
            className="flex items-center gap-2 text-[12px] text-slate-400 mb-4"
            aria-label="Breadcrumb"
          >
            <Link href="/" className="hover:text-sky-300 transition">
              Home
            </Link>
            <span>/</span>
            <span>{category}</span>
            <span>/</span>
            <span className="text-slate-300 font-mono">
              {decodeHtml(meta.bid_no) || "Tender"}
            </span>
          </nav>

          <div className="flex flex-wrap items-center gap-2 mb-2">
            <span className="text-[11px] font-bold uppercase tracking-[0.12em] px-2.5 py-1 rounded bg-sky-500/15 text-sky-300 border border-sky-500/30">
              {category}
            </span>
            {meta.featured === "1" && (
              <span className="text-[11px] font-bold uppercase tracking-[0.12em] px-2.5 py-1 rounded bg-amber-400/15 text-amber-300 border border-amber-400/30">
                ★ Featured
              </span>
            )}
            {isClosed && (
              <span className="text-[11px] font-semibold px-2.5 py-1 rounded bg-slate-700 text-slate-300">
                Closed
              </span>
            )}
            {!isClosed && isUrgent && (
              <span className="text-[11px] font-semibold px-2.5 py-1 rounded bg-red-500/15 text-red-300 border border-red-500/30">
                {days === 0 ? "Closing today" : `Closes in ${days} days`}
              </span>
            )}
          </div>

          <h1 className="text-lg md:text-2xl font-extrabold leading-snug text-white max-w-4xl">
            {title}
          </h1>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-6 py-8 grid grid-cols-1 lg:grid-cols-[1fr_300px] gap-7 items-start">
        <div className="space-y-5">
          {/* Specification */}
          <div className="bg-white border border-slate-200 rounded-lg overflow-hidden">
            <div className="px-5 py-3 border-b border-slate-100">
              <h2 className="text-[11px] font-bold uppercase tracking-[0.14em] text-slate-500">
                Tender Specification
              </h2>
            </div>
            <dl className="divide-y divide-slate-100">
              <SpecRow label="Organisation">
                {decodeHtml(meta.organisation) || "—"}
              </SpecRow>
              <SpecRow label="Insitu Tender ID">
                <span className="font-mono text-[13px] bg-slate-50 border border-slate-200 px-1.5 py-0.5 rounded">
                  {decodeHtml(meta.bid_no) || "—"}
                </span>
              </SpecRow>
              <SpecRow label="Location">
                {decodeHtml(meta.location) || "—"}
              </SpecRow>
              <SpecRow
                label="Closing Date"
                valueClass={
                  isUrgent && !isClosed ? "text-red-600 font-semibold" : ""
                }
              >
                {formatDate(meta.closing_date)}
              </SpecRow>
              <SpecRow label="Bid Value" valueClass="text-sky-700 font-bold">
                {formatMoney(meta.value)}
              </SpecRow>
              <SpecRow label="EMD">{formatMoney(meta.emd)}</SpecRow>
              <SpecRow label="Site Visit Date">
                {meta.site_visit_date ? formatDate(meta.site_visit_date) : "—"}
              </SpecRow>
              <SpecRow label="Document Fee">
                {formatMoney(meta.document_fee)}
              </SpecRow>
              <SpecRow label="Contact Person">
                {decodeHtml(meta.contact_person) || "—"}
              </SpecRow>
            </dl>
          </div>

          {meta.quick_summary && (
            <div className="bg-white border border-slate-200 rounded-lg overflow-hidden">
              <div className="px-5 py-3 border-b border-slate-100">
                <h2 className="text-[11px] font-bold uppercase tracking-[0.14em] text-slate-500">
                  Quick Summary
                </h2>
              </div>
              <p className="px-5 py-4 text-sm text-slate-700 leading-relaxed whitespace-pre-line">
                {decodeHtml(meta.quick_summary)}
              </p>
            </div>
          )}

          {meta.eligibility && (
            <div className="bg-white border border-slate-200 rounded-lg overflow-hidden">
              <div className="px-5 py-3 border-b border-slate-100">
                <h2 className="text-[11px] font-bold uppercase tracking-[0.14em] text-slate-500">
                  Eligibility Checklist
                </h2>
              </div>
              <p className="px-5 py-4 text-sm text-slate-700 leading-relaxed whitespace-pre-line">
                {decodeHtml(meta.eligibility)}
              </p>
            </div>
          )}

          <div className="bg-white border border-slate-200 rounded-lg overflow-hidden">
            <div className="px-5 py-3 border-b border-slate-100">
              <h2 className="text-[11px] font-bold uppercase tracking-[0.14em] text-slate-500">
                Tender Description
              </h2>
            </div>
            <div className="px-5 py-4 text-sm text-slate-700 leading-relaxed">
              {tender.content?.rendered ? (
                <div
                  dangerouslySetInnerHTML={{ __html: tender.content.rendered }}
                />
              ) : (
                <p className="text-slate-500">
                  No additional description provided for this tender.
                </p>
              )}
            </div>
          </div>

          <TenderDocuments
            docs={meta.docs || []}
            locked={locked}
            tenderId={tender.id}
            tenderTitle={title}
            slug={slug}
          />
        </div>

        {/* Right rail */}
        <aside className="space-y-4 lg:sticky lg:top-20">
          <div
            className={`rounded-lg border p-5 ${
              isPro
                ? "bg-slate-900 border-emerald-500/40"
                : "bg-slate-900 border-amber-500/40"
            }`}
          >
            <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-slate-400">
              Access Status
            </p>
            <p
              className={`mt-2 font-bold text-base ${
                isPro ? "text-emerald-400" : "text-amber-300"
              }`}
            >
              {isPro ? "Pro Subscriber Active" : "Guest / Free View"}
            </p>
            <p className="text-xs text-slate-300 mt-1 leading-relaxed">
              {isPro
                ? "You can download all attached tender documents."
                : "Login with a Pro account to unlock documents."}
            </p>
            {!isPro && (
              <div className="flex gap-2 mt-4">
                <Link
                  href="/login"
                  className="flex-1 text-center py-2 rounded-md bg-slate-800 hover:bg-slate-700 border border-slate-700 text-white text-xs font-semibold transition"
                >
                  Login
                </Link>
                <Link
                  href="/subscribe"
                  className="flex-1 text-center py-2 rounded-md bg-amber-500 hover:bg-amber-600 text-white text-xs font-semibold transition"
                >
                  Unlock Pro
                </Link>
              </div>
            )}
          </div>

          <div className="bg-slate-900 text-white rounded-lg p-5 border border-slate-800">
            <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-sky-300">
              Need Help?
            </p>
            <p className="text-sm text-slate-300 mt-1.5 leading-relaxed">
              Questions about this tender or your subscription?
            </p>
            <a
              href="https://wa.me/919876543210"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex w-full items-center justify-center py-2.5 rounded-md bg-[#25D366] hover:bg-[#1ebe5b] text-white text-[13px] font-semibold transition"
            >
              WhatsApp Us
            </a>
          </div>
        </aside>
      </section>
    </div>
  );
}

export default function TenderDetailPage({ params }) {
  return (
    <Suspense
      fallback={
        <div className="max-w-5xl mx-auto px-6 py-20 text-center text-slate-500 text-sm">
          Loading tender details...
        </div>
      }
    >
      <DetailContent params={params} />
    </Suspense>
  );
}
