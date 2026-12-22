"use client";
import Link from "next/link";
import { useRef } from "react";
import { SITE_CONFIG } from "../_lib/config";

export default function TenderDocuments({
  docs,
  locked = true,
  tenderId,
  tenderTitle,
  slug,
}) {
  const dialogRef = useRef(null);
  const validDocs = (docs || []).filter((d) => d && d.title);

  const whatsappText = encodeURIComponent(
    `Check out this tender: ${tenderTitle} - ${SITE_CONFIG.siteUrl}/tenders/${slug}/`,
  );
  const whatsappUrl = `https://api.whatsapp.com/send?text=${whatsappText}`;
  const contactWaUrl = `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(
    "Hi, I need custom in-situ machining services.",
  )}`;

  return (
    <div className="space-y-6">
      <div className="bg-slate-50 border border-slate-200 rounded-xl p-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-base font-bold text-slate-900">
            📄 Tender Documents
          </h2>
          {validDocs.length > 0 && (
            <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-slate-200 text-slate-700">
              {validDocs.length} file{validDocs.length > 1 ? "s" : ""}
            </span>
          )}
        </div>

        {validDocs.length === 0 ? (
          <p className="text-sm text-slate-500">
            No PDF documents attached to this tender yet.
          </p>
        ) : locked ? (
          <div>
            <p className="text-sm text-slate-600 mb-4">
              🔒 Document downloads are restricted to verified Pro subscribers.
            </p>

            <div className="flex flex-col gap-2.5">
              {validDocs.map((doc, idx) => (
                <div
                  key={idx}
                  className="flex items-center justify-between px-4 py-3 bg-white border border-slate-200 rounded-lg text-slate-500 text-sm"
                >
                  <span className="flex items-center gap-2.5 font-medium">
                    <span>🔒</span>
                    <span>{doc.title || "Download PDF"}</span>
                  </span>
                  <span className="text-[11px] uppercase tracking-wider text-slate-400 font-semibold">
                    Pro Only
                  </span>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap gap-3 mt-6">
              <Link
                href="/login"
                className="px-5 py-2.5 rounded-lg bg-slate-900 text-white font-semibold text-sm hover:bg-slate-800 transition"
              >
                Login
              </Link>
              <Link
                href="/subscribe"
                className="px-5 py-2.5 rounded-lg bg-amber-500 text-white font-semibold text-sm hover:bg-amber-600 transition"
              >
                🔒 Unlock Documents (Pro)
              </Link>
            </div>
          </div>
        ) : (
          <div className="flex flex-col gap-2.5">
            {validDocs.map((doc, idx) => {
              const docIndex = doc.index ?? idx;
              return (
                <a
                  key={docIndex}
                  href={`/api/tenders/${tenderId}/download/${docIndex}`}
                  onClick={() => dialogRef.current?.showModal()}
                  className="flex items-center justify-between px-4 py-3 bg-white border border-slate-200 rounded-lg text-sky-700 font-semibold text-sm hover:border-sky-400 hover:bg-sky-50/40 transition"
                >
                  <span className="flex items-center gap-2.5">
                    <span>⬇</span>
                    <span>{doc.title || "Download PDF"}</span>
                  </span>
                  <span className="text-xs font-semibold text-sky-600">
                    Download
                  </span>
                </a>
              );
            })}
          </div>
        )}
      </div>

      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center justify-center gap-2 w-full py-3.5 px-6 rounded-xl bg-[#25D366] hover:bg-[#1ebe5b] text-white font-semibold text-sm transition shadow-sm"
      >
        Share Tender on WhatsApp
      </a>

      <dialog
        ref={dialogRef}
        className="rounded-2xl p-8 max-w-md w-full backdrop:bg-slate-950/70 text-center border-0 shadow-2xl"
      >
        <div className="text-4xl mb-3">🎉</div>
        <h3 className="text-xl font-bold text-slate-900">Download Started!</h3>
        <p className="text-sm text-slate-600 mt-2">
          Your PDF is downloading. Need custom machining services for this
          tender?
        </p>
        <div className="flex justify-center gap-3 mt-6">
          <button
            type="button"
            onClick={() => dialogRef.current?.close()}
            className="px-5 py-2.5 rounded-lg bg-slate-200 text-slate-800 font-semibold text-sm"
          >
            Close
          </button>
          <a
            href={contactWaUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="px-5 py-2.5 rounded-lg bg-sky-500 hover:bg-sky-600 text-white font-semibold text-sm"
          >
            Contact Us
          </a>
        </div>
      </dialog>
    </div>
  );
}
