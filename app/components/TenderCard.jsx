import Link from "next/link";
import { decodeHtml, getDaysUntil, formatDate } from "../_lib/format";
import { getTenderCategoryList } from "../_lib/categories";

export default function TenderCard({ tender }) {
  const meta = tender.tender_meta || {};
  const title = decodeHtml(tender.title?.rendered || "Untitled Tender");
  const cats = tender.categoryList || getTenderCategoryList(tender);
  const categoryName = cats[0]?.name || "In-Situ Machining";
  const days = getDaysUntil(meta.closing_date);
  const isUrgent = days !== null && days >= 0 && days <= 7;

  const shareUrl =
    tender.link || `https://insitutender.com/tenders/${tender.slug}/`;
  const whatsappUrl = `https://api.whatsapp.com/send?text=${encodeURIComponent(
    `Check out this tender: ${title} - ${shareUrl}`
  )}`;

  return (
    <article
      className={`bg-white rounded-2xl p-6 border flex flex-col justify-between transition hover:shadow-lg ${
        isUrgent
          ? "border-l-4 border-l-red-500 border-slate-200"
          : "border-slate-200"
      }`}
    >
      <div>
        <div className="flex items-start justify-between gap-3 mb-4">
          <span className="inline-block text-[11px] font-bold uppercase tracking-wider px-3 py-1 rounded-md bg-sky-50 text-sky-700">
            {categoryName}
          </span>
          {days !== null && days >= 0 && days <= 7 && (
            <span className="inline-block text-xs font-semibold px-3 py-1 rounded-md bg-red-50 text-red-600 whitespace-nowrap">
              {days === 0 ? "Closing today" : `Closing in ${days} day${days === 1 ? "" : "s"}`}
            </span>
          )}
        </div>

        <h3 className="text-lg font-bold text-slate-900 leading-snug mb-4 min-h-[52px]">
          {title}
        </h3>

        <div className="border-t border-b border-slate-100 py-4 space-y-3 text-sm text-slate-600 mb-5">
          <div className="flex items-center gap-2">
            <span className="font-semibold text-slate-900 min-w-[120px]">Org:</span>
            <span>{decodeHtml(meta.organisation) || "—"}</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="font-semibold text-slate-900 min-w-[120px]">Insitu Tender ID:</span>
            <span className="font-mono text-xs bg-slate-100 px-2 py-1 rounded text-slate-800">
              {decodeHtml(meta.bid_no) || "—"}
            </span>
          </div>
          <div className={`flex items-center gap-2 ${isUrgent ? "text-red-600 font-semibold" : ""}`}>
            <span className={`font-semibold min-w-[120px] ${isUrgent ? "text-red-700" : "text-slate-900"}`}>Closing:</span>
            <span>{formatDate(meta.closing_date)}</span>
          </div>
        </div>
      </div>

      <div className="flex gap-2 items-stretch">
        <Link
          href={`/tenders/${tender.slug}`}
          className="flex-1 text-center bg-gradient-to-r from-sky-500 to-sky-600 hover:from-sky-600 hover:to-sky-700 text-white font-semibold py-3 px-4 rounded-xl transition shadow-sm flex items-center justify-center"
        >
          View Details
        </Link>
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          title="Share on WhatsApp"
          className="w-12 flex items-center justify-center bg-[#25D366] hover:bg-[#1ebe5b] text-white rounded-xl transition shadow-sm flex-shrink-0"
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="..."/></svg>
        </a>
      </div>
    </article>
  );
}