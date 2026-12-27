import Link from "next/link";
import { decodeHtml, getDaysUntil, formatDate } from "../_lib/format";
import { getTenderCategoryList } from "../_lib/categories";
import { SITE_URL } from "../_lib/api";

export default function TenderCard({ tender }) {
  const meta = tender.tender_meta || {};
  const title = decodeHtml(tender.title?.rendered || "Untitled Tender");
  const cats = tender.categoryList || getTenderCategoryList(tender);
  const categoryName = cats[0]?.name || "In-Situ Machining";
  const days = getDaysUntil(meta.closing_date);
  const isUrgent = days !== null && days >= 0 && days <= 7;
  const isClosed = days !== null && days < 0;
  const isFeatured = meta.featured === "1" || meta.featured === 1;

  const shareUrl = `${SITE_URL}/tenders/${tender.slug}/`;
  const whatsappUrl = `https://api.whatsapp.com/send?text=${encodeURIComponent(
    `Check out this tender: ${title} - ${shareUrl}`,
  )}`;

  let badge = null;
  if (isClosed) {
    badge = (
      <span className="text-[11px] font-semibold px-2 py-0.5 rounded bg-slate-100 text-slate-500 border border-slate-200">
        Closed
      </span>
    );
  } else if (isUrgent) {
    badge = (
      <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-red-600">
        <span className="w-1.5 h-1.5 rounded-full bg-red-500" />
        {days === 0 ? "Closing today" : `Closing in ${days}d`}
      </span>
    );
  }

  return (
    <article
      className={`group bg-white border border-slate-200 rounded-lg p-5 flex flex-col transition hover:border-slate-300 hover:shadow-sm ${
        isUrgent && !isClosed ? "border-l-2 border-l-red-500" : ""
      } ${isFeatured ? "border-t-2 border-t-amber-400" : ""}`}
    >
      <div className="flex items-center justify-between gap-2 mb-3">
        <div className="flex items-center gap-1.5 min-w-0">
          {isFeatured && (
            <span
              className="text-[11px] font-bold text-amber-600"
              title="Featured"
            >
              ★
            </span>
          )}
          <span className="text-[11px] font-bold uppercase tracking-[0.12em] text-sky-700 truncate">
            {categoryName}
          </span>
        </div>
        {badge}
      </div>

      <h3 className="text-[15px] font-semibold text-slate-900 leading-snug line-clamp-2 min-h-[44px]">
        <Link
          href={`/tenders/${tender.slug}`}
          className="hover:text-sky-700 transition"
        >
          {title}
        </Link>
      </h3>

      <dl className="mt-4 space-y-2 text-[13px] flex-1">
        <div className="flex gap-2">
          <dt className="w-[100px] shrink-0 text-slate-500">Organisation</dt>
          <dd className="text-slate-800 font-medium truncate">
            {decodeHtml(meta.organisation) || "—"}
          </dd>
        </div>
        <div className="flex gap-2 items-center">
          <dt className="w-[100px] shrink-0 text-slate-500">Tender ID</dt>
          <dd>
            <span className="font-mono text-[11.5px] bg-slate-50 border border-slate-200 px-1.5 py-0.5 rounded text-slate-700">
              {decodeHtml(meta.bid_no) || "—"}
            </span>
          </dd>
        </div>
        <div className="flex gap-2">
          <dt className="w-[100px] shrink-0 text-slate-500">Closing</dt>
          <dd
            className={
              isUrgent && !isClosed
                ? "text-red-600 font-semibold"
                : "text-slate-800 font-medium"
            }
          >
            {formatDate(meta.closing_date)}
          </dd>
        </div>
      </dl>

      <div className="mt-5 pt-4 border-t border-slate-100 flex items-center gap-2">
        <Link
          href={`/tenders/${tender.slug}`}
          className="flex-1 h-11 inline-flex items-center justify-center gap-1.5 bg-gradient-to-br from-sky-500 to-sky-600 hover:from-sky-600 hover:to-sky-700 text-white text-[13px] font-semibold py-2.5 rounded-md transition"
        >
          View Details <span aria-hidden>→</span>
        </Link>

        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          title="Share on WhatsApp"
          aria-label="Share on WhatsApp"
          className="w-10 h-10 inline-flex items-center justify-center rounded-md bg-[#25D366] hover:bg-[#1ebe5b] text-white transition shrink-0"
        >
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="currentColor"
            aria-hidden="true"
          >
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
          </svg>
        </a>
      </div>
    </article>
  );
}
