"use client";
import { useState } from "react";
import CategorySidebar from "./CategorySidebar";
import TenderCard from "./TenderCard";
import EmptyState from "./EmptyState";
import { decodeHtml, normalize } from "../_lib/format";
import { getTenderCategoryList } from "../_lib/categories";

export default function TenderExplorer({ tenders, categories, title = "Active Tenders" }) {
  const [selectedCat, setSelectedCat] = useState(null);
  const [search, setSearch] = useState("");

  const filtered = tenders.filter((t) => {
    const meta = t.tender_meta || {};
    const titleText = decodeHtml(t.title?.rendered || "");
    const cats = t.categoryList || getTenderCategoryList(t);

    if (selectedCat) {
      const match = cats.some((c) => {
        if (selectedCat.id && c.id && Number(selectedCat.id) === Number(c.id)) return true;
        if (selectedCat.slug && c.slug && normalize(selectedCat.slug) === normalize(c.slug)) return true;
        return normalize(c.name) === normalize(selectedCat.name);
      });
      if (!match) return false;
    }

    if (search.trim() !== "") {
      const q = normalize(search);
      const ok =
        normalize(titleText).includes(q) ||
        normalize(meta.organisation).includes(q) ||
        normalize(meta.bid_no).includes(q) ||
        normalize(meta.location).includes(q);
      if (!ok) return false;
    }

    return true;
  });

  return (
    <section className="max-w-7xl mx-auto px-6 py-10">
      <div className="grid grid-cols-1 lg:grid-cols-[260px_1fr] gap-8 items-start">
        <CategorySidebar
          categories={categories}
          selectedCat={selectedCat}
          onSelect={setSelectedCat}
        />

        <main>
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
            <h2 className="text-2xl font-bold text-slate-900">
              {selectedCat ? `${decodeHtml(selectedCat.name)} Tenders` : title}
            </h2>
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search title, org, tender ID..."
              className="w-full sm:w-72 px-4 py-2.5 rounded-xl border border-slate-300 text-sm text-slate-900 bg-white focus:outline-none focus:ring-2 focus:ring-sky-500"
            />
          </div>

          {filtered.length === 0 ? (
            <EmptyState message="No tenders found in this category." />
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {filtered.map((tender) => (
                <TenderCard key={tender.id} tender={tender} />
              ))}
            </div>
          )}
        </main>
      </div>
    </section>
  );
}