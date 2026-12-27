"use client";

import { useState } from "react";
import { decodeHtml, normalize } from "../_lib/format";

export default function CategorySidebar({
  categories,
  selectedCat,
  onSelect,
  counts = {},
  total = 0,
}) {
  // MOBILE ONLY: controls "Show all" / "Show fewer" on small screens.
  // On desktop (lg+) all categories are always visible regardless of this state.
  const [showAll, setShowAll] = useState(false);

  // Get tender count for a category (normalized key match)
  const getCount = (cat) => counts[normalize(cat.name)] || 0;

  // Is this category the currently selected one?
  const isSelected = (cat) => {
    if (!selectedCat) return false;
    return (
      (selectedCat.id && cat.id && Number(selectedCat.id) === Number(cat.id)) ||
      (selectedCat.slug &&
        cat.slug &&
        normalize(selectedCat.slug) === normalize(cat.slug)) ||
      normalize(selectedCat.name) === normalize(cat.name)
    );
  };

  // Categories that have at least 1 tender (used to decide mobile "Show all" button)
  const activeCategories = categories.filter((cat) => getCount(cat) > 0);

  // Render one category row
  const renderCategoryButton = (cat) => {
    const active = isSelected(cat);
    const count = getCount(cat);
    const isInactive = count === 0 && !active;

    // MOBILE ONLY: hide inactive categories unless user clicked "Show all".
    // DESKTOP: `lg:flex` overrides `hidden`, so all categories always show.
    const displayClass = isInactive && !showAll ? "hidden lg:flex" : "flex";

    const styleClass = active
      ? "bg-slate-900 text-white font-semibold"
      : "text-slate-700 hover:bg-slate-50";

    return (
      <button
        key={cat.id}
        onClick={() => onSelect(cat)}
        // Base classes + mobile display toggle + active styling
        className={`${displayClass} w-full items-center justify-between gap-2 px-3 py-2 rounded-md text-[13px] text-left transition ${styleClass}`}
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
  };

  return (
    <aside className="bg-white border border-slate-200 rounded-lg lg:sticky lg:top-20 lg:max-h-[calc(100vh-6rem)] lg:overflow-y-auto">
      {/* Header with total count */}
      <div className="px-4 py-3.5 border-b border-slate-100 flex items-center justify-between">
        <h3 className="text-[11px] font-bold uppercase tracking-[0.14em] text-slate-500">
          Categories
        </h3>
        <span className="text-[11px] text-slate-400">{categories.length}</span>
      </div>

      <nav className="p-2 space-y-0.5">
        {/* "All Tenders" row */}
        <button
          onClick={() => onSelect(null)}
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

        {/* Category list (desktop shows all, mobile shows active only) */}
        {categories.map(renderCategoryButton)}

        {/* MOBILE ONLY: "Show all" button. `lg:hidden` hides it on desktop. */}
        {!showAll && activeCategories.length < categories.length && (
          <button
            onClick={() => setShowAll(true)}
            className="lg:hidden w-full text-center px-3 py-2 text-[12px] font-semibold text-sky-700 hover:bg-sky-50 rounded-md"
          >
            Show all {categories.length} categories
          </button>
        )}

        {/* MOBILE ONLY: "Show fewer" button. `lg:hidden` hides it on desktop. */}
        {showAll && activeCategories.length < categories.length && (
          <button
            onClick={() => setShowAll(false)}
            className="lg:hidden w-full text-center px-3 py-2 text-[12px] font-semibold text-slate-500 hover:bg-slate-50 rounded-md"
          >
            Show fewer categories
          </button>
        )}
      </nav>
    </aside>
  );
}
