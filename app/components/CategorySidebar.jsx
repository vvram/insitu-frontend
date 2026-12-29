"use client";

import { useEffect, useState } from "react";
import { decodeHtml, normalize } from "../_lib/format";

const VISIBLE_LIMIT = 10;

export default function CategorySidebar({
  categories,
  selectedCat,
  onSelect,
  counts = {},
  total = 0,
}) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [expanded, setExpanded] = useState(false);

  // If the currently selected category is beyond the visible limit,
  // auto-expand so the user can see the active selection.
  useEffect(() => {
    if (!selectedCat) return;
    const idx = categories.findIndex((c) => {
      if (selectedCat.id && c.id && Number(selectedCat.id) === Number(c.id))
        return true;
      if (
        selectedCat.slug &&
        c.slug &&
        normalize(selectedCat.slug) === normalize(c.slug)
      )
        return true;
      return normalize(c.name) === normalize(selectedCat.name);
    });
    if (idx >= VISIBLE_LIMIT) {
      const timer = setTimeout(() => setExpanded(true), 0);
      return () => clearTimeout(timer);
    }
  }, [selectedCat, categories]);

  const hiddenCount = Math.max(0, categories.length - VISIBLE_LIMIT);
  const visibleCategories = expanded
    ? categories
    : categories.slice(0, VISIBLE_LIMIT);

  function handleSelect(cat) {
    onSelect(cat);
    setMobileOpen(false); // collapse panel on mobile after picking a category
  }

  return (
    <>
      {/* Mobile toggle button (hidden on lg+) */}
      <div className="lg:hidden mb-3">
        <button
          type="button"
          onClick={() => setMobileOpen((v) => !v)}
          aria-expanded={mobileOpen}
          className="w-full flex items-center justify-between gap-2 px-4 py-2.5 rounded-lg border border-slate-200 bg-white text-sm font-semibold text-slate-800 shadow-sm"
        >
          <span className="flex items-center gap-2 min-w-0">
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              className="text-sky-600 shrink-0"
            >
              <path d="M4 6h16M4 12h16M4 18h16" />
            </svg>
            <span className="shrink-0">Categories</span>
            {selectedCat && (
              <span className="truncate text-[11px] font-bold uppercase tracking-wide text-sky-700 bg-sky-50 border border-sky-200 px-1.5 py-0.5 rounded">
                {decodeHtml(selectedCat.name)}
              </span>
            )}
          </span>
          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            className={`text-slate-500 shrink-0 transition-transform ${
              mobileOpen ? "rotate-180" : ""
            }`}
          >
            <path d="m6 9 6 6 6-6" />
          </svg>
        </button>
      </div>

      {/* Sidebar: hidden on mobile when collapsed, always visible on lg+ */}
      <aside
        className={`${
          mobileOpen ? "block" : "hidden"
        } lg:block bg-white border border-slate-200 rounded-lg lg:sticky lg:top-20 lg:max-h-[calc(100vh-6rem)] lg:overflow-y-auto`}
      >
        <div className="px-4 py-3.5 border-b border-slate-100 flex items-center justify-between">
          <h3 className="text-[11px] font-bold uppercase tracking-[0.14em] text-slate-500">
            Categories
          </h3>
          <button
            type="button"
            onClick={() => setMobileOpen(false)}
            aria-label="Close categories"
            className="lg:hidden text-slate-400 hover:text-slate-700 text-lg leading-none"
          >
            ×
          </button>
        </div>

        <nav className="p-2 space-y-0.5">
          <button
            onClick={() => handleSelect(null)}
            className={`w-full flex items-center justify-between px-3 py-2 rounded-md text-[13px] transition ${
              selectedCat === null
                ? "bg-slate-900 text-white font-semibold"
                : "text-slate-700 hover:bg-slate-50"
            }`}
          >
            <span>All Tenders</span>
            <span
              className={`text-[11px] font-mono ${
                selectedCat === null ? "text-white/70" : "text-slate-400"
              }`}
            >
              {total}
            </span>
          </button>

          {visibleCategories.map((cat) => {
            const active =
              selectedCat &&
              (Number(selectedCat.id) === Number(cat.id) ||
                normalize(selectedCat.name) === normalize(cat.name));
            const count = counts[normalize(cat.name)] || 0;

            return (
              <button
                key={cat.id}
                onClick={() => handleSelect(cat)}
                className={`w-full flex items-center justify-between gap-2 px-3 py-2 rounded-md text-[13px] text-left transition ${
                  active
                    ? "bg-slate-900 text-white font-semibold"
                    : "text-slate-700 hover:bg-slate-50"
                }`}
              >
                <span className="truncate">{decodeHtml(cat.name)}</span>
                <span
                  className={`text-[11px] font-mono shrink-0 ${
                    active ? "text-white/70" : "text-slate-400"
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}

          {/* Show more / fewer toggle */}
          {hiddenCount > 0 && (
            <div className="pt-1.5 mt-1.5 border-t border-slate-100">
              <button
                type="button"
                onClick={() => setExpanded((v) => !v)}
                className="w-full flex items-center justify-center gap-1.5 px-3 py-2 rounded-md text-[12px] font-semibold text-sky-700 hover:bg-sky-50 transition"
              >
                {expanded ? (
                  <>
                    Show fewer
                    <svg
                      width="12"
                      height="12"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.5"
                    >
                      <path d="m18 15-6-6-6 6" />
                    </svg>
                  </>
                ) : (
                  <>
                    Show more ({hiddenCount} more)
                    <svg
                      width="12"
                      height="12"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.5"
                    >
                      <path d="m6 9 6 6 6-6" />
                    </svg>
                  </>
                )}
              </button>
            </div>
          )}
        </nav>
      </aside>
    </>
  );
}
