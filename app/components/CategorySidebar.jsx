"use client";

import { decodeHtml, normalize } from "../_lib/format";

export default function CategorySidebar({
  categories,
  selectedCat,
  onSelect,
  counts = {},
  total = 0,
}) {
  return (
    <aside className="bg-white border border-slate-200 rounded-lg lg:sticky lg:top-20 lg:max-h-[calc(100vh-6rem)] lg:overflow-y-auto">
      <div className="px-4 py-3.5 border-b border-slate-100">
        <h3 className="text-[11px] font-bold uppercase tracking-[0.14em] text-slate-500">
          Categories
        </h3>
      </div>

      <nav className="p-2 space-y-0.5">
        <button
          onClick={() => onSelect(null)}
          className={`w-full flex items-center justify-between px-3 py-2 rounded-md text-[13px] transition ${
            selectedCat === null
              ? "bg-[#112240] text-white font-semibold"
              : "text-slate-700 hover:bg-slate-50"
          }`}
        >
          <span>All Tenders</span>
          <span
            className={`text-[11px] font-mono ${selectedCat === null ? "text-white/70" : "text-slate-400"}`}
          >
            {total}
          </span>
        </button>

        {categories.map((cat) => {
          const active =
            selectedCat &&
            (Number(selectedCat.id) === Number(cat.id) ||
              normalize(selectedCat.name) === normalize(cat.name));
          const count = counts[normalize(cat.name)] || 0;

          return (
            <button
              key={cat.id}
              onClick={() => onSelect(cat)}
              className={`w-full flex items-center justify-between gap-2 px-3 py-2 rounded-md text-[13px] text-left transition ${
                active
                  ? "bg-[#112240] text-white font-semibold"
                  : "text-slate-700 hover:bg-slate-50"
              }`}
            >
              <span className="truncate">{decodeHtml(cat.name)}</span>
              <span
                className={`text-[11px] font-mono shrink-0 ${active ? "text-white/70" : "text-slate-400"}`}
              >
                {count}
              </span>
            </button>
          );
        })}
      </nav>
    </aside>
  );
}
