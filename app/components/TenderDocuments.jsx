"use client";

import { useRef } from "react";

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
    `Check out this tender: ${tenderTitle} - https://insitutender.com/tenders/${slug}/`,
  );
  const whatsappUrl = `https://api.whatsapp.com/send?text=${whatsappText}`;

  return (
    <div className="space-y-5">
      <div className="bg-white border border-slate-200 rounded-lg overflow-hidden">
        <div className="px-5 py-3.5 border-b border-slate-100 flex items-center justify-between">
          <h2 className="text-[11px] font-bold uppercase tracking-[0.14em] text-slate-500">
            Tender Documents
          </h2>
          <span className="text-[11px] font-semibold text-slate-400">
            {validDocs.length} file{validDocs.length === 1 ? "" : "s"}
          </span>
        </div>

        {validDocs.length === 0 ? (
          <p className="px-5 py-6 text-sm text-slate-500">
            No PDF documents attached to this tender yet.
          </p>
        ) : locked ? (
          <div className="p-5">
            <p className="text-sm text-slate-600 mb-4 flex items-center gap-2">
              <span aria-hidden>🔒</span> Document downloads are available for
              Pro subscribers only.
            </p>

            <div className="space-y-2">
              {validDocs.map((doc, idx) => (
                <div
                  key={idx}
                  className="flex items-center justify-between px-4 py-3 bg-slate-50 border border-slate-200 rounded-md text-sm text-slate-500"
                >
                  <span className="flex items-center gap-2.5 font-medium">
                    <span aria-hidden>🔒</span> {doc.title || "Download PDF"}
                  </span>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                    Pro
                  </span>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap gap-2 mt-4">
              <a
                href="/login"
                className="px-4 py-2.5 rounded-md bg-gradient-to-br from-sky-500 to-sky-600 hover:from-sky-600 hover:to-sky-700 text-white text-[13px] font-semibold transition"
              >
                Login
              </a>
              <a
                href="/subscribe"
                className="px-4 py-2.5 rounded-md bg-amber-500 hover:bg-amber-600 text-white text-[13px] font-semibold transition"
              >
                Unlock Pro Access
              </a>
            </div>
          </div>
        ) : (
          <div className="p-5 space-y-2">
            {validDocs.map((doc, idx) => {
              const docIndex = doc.index ?? idx;
              return (
                <a
                  key={docIndex}
                  href={`/api/tenders/${tenderId}/download/${docIndex}`}
                  onClick={() => dialogRef.current?.showModal()}
                  className="flex items-center justify-between px-4 py-3 bg-white border border-slate-200 rounded-md text-sm hover:border-sky-400 hover:bg-sky-50/40 transition"
                >
                  <span className="flex items-center gap-2.5 font-semibold text-slate-800">
                    <span className="text-sky-600" aria-hidden>
                      ⬇
                    </span>{" "}
                    {doc.title || "Download PDF"}
                  </span>
                  <span className="text-[11px] font-bold uppercase tracking-wider text-sky-600">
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
        className="flex items-center justify-center gap-2 w-full py-3 px-6 rounded-lg bg-[#25D366] hover:bg-[#1ebe5b] text-white font-semibold text-sm transition"
      >
        Share Tender on WhatsApp
      </a>

      <dialog
        ref={dialogRef}
        className="rounded-xl p-8 max-w-md w-full backdrop:bg-[#0A1E3C]/70 text-center border-0 shadow-2xl"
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
            className="px-5 py-2.5 rounded-md bg-slate-200 text-slate-800 font-semibold text-sm"
          >
            Close
          </button>
          <a
            href="https://wa.me/919876543210"
            target="_blank"
            rel="noopener noreferrer"
            className="px-5 py-2.5 rounded-md bg-sky-500 hover:bg-sky-600 text-white font-semibold text-sm"
          >
            Contact Us
          </a>
        </div>
      </dialog>
    </div>
  );
}
