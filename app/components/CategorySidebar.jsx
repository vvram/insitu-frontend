"use client";
import { decodeHtml, normalize } from "../_lib/format";

export default function CategorySidebar({ categories, selectedCat, onSelect }) {
  return (
    <aside className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm">
      <button
        onClick={() => onSelect(null)}
        className={`w-full py-3 px-4 rounded-full text-sm font-bold uppercase tracking-wide transition mb-5 ${
          selectedCat === null
            ? "bg-slate-900 text-white"
            : "bg-sky-50 text-sky-700 border border-sky-200 hover:bg-sky-100"
        }`}
      >
        All Tenders
      </button>

      <h3 className="text-xs font-bold uppercase tracking-widest text-slate-600 text-center mb-4">
        Categories
      </h3>

      <div className="grid grid-cols-2 gap-2">
        {categories.map((cat) => {
          const active =
            selectedCat &&
            (Number(selectedCat.id) === Number(cat.id) ||
              normalize(selectedCat.name) === normalize(cat.name));
          return (
            <button
              key={cat.id}
              onClick={() => onSelect(cat)}
              className={`py-2.5 px-3 rounded-full text-xs font-semibold text-center leading-tight transition border ${
                active
                  ? "bg-slate-900 text-white border-slate-900"
                  : "bg-white text-slate-700 border-slate-200 hover:border-sky-400 hover:text-sky-700"
              }`}
            >
              {decodeHtml(cat.name)}
            </button>
          );
        })}
      </div>
    </aside>
  );
}