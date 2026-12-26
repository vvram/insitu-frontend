"use client";

import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import CategorySidebar from "./CategorySidebar";
import TenderCard from "./TenderCard";
import EmptyState from "./EmptyState";
import { decodeHtml, normalize } from "../_lib/format";
import { getTenderCategoryList } from "../_lib/categories";

export default function TenderExplorer({
  tenders,
  categories,
  title = "Active Tenders",
}) {
  const searchParams = useSearchParams();
  const [selectedCat, setSelectedCat] = useState(null);
  const [search, setSearch] = useState("");

  // Sync ?q= from hero search (deferred to avoid synchronous setState in effect)
  useEffect(() => {
    const timer = setTimeout(() => {
      const q = searchParams.get("q") || "";
      if (q) setSearch(q);
    }, 0);
    return () => clearTimeout(timer);
  }, [searchParams]);

  const { countMap, total } = useMemo(() => {
    const map = {};
    tenders.forEach((t) => {
      const cats = t.categoryList || getTenderCategoryList(t);
      cats.forEach((c) => {
        const k = normalize(c.name);
        map[k] = (map[k] || 0) + 1;
      });
    });
    return { countMap: map, total: tenders.length };
  }, [tenders]);

  const filtered = useMemo(() => {
    return tenders.filter((t) => {
      const meta = t.tender_meta || {};
      const titleText = decodeHtml(t.title?.rendered || "");
      const cats = t.categoryList || getTenderCategoryList(t);

      if (selectedCat) {
        const match = cats.some((c) => {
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
  }, [tenders, selectedCat, search]);

  const heading = selectedCat
    ? `${decodeHtml(selectedCat.name)} Tenders`
    : title;

  return (
    <section className="max-w-7xl mx-auto px-6 py-8">
      <div className="grid grid-cols-1 lg:grid-cols-[240px_1fr] gap-6 items-start">
        <CategorySidebar
          categories={categories}
          selectedCat={selectedCat}
          onSelect={setSelectedCat}
          counts={countMap}
          total={total}
        />

        <main>
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-5">
            <div className="flex items-baseline gap-2">
              <h2 className="text-xl font-bold text-slate-900">{heading}</h2>
              <span className="text-xs text-slate-500">
                ({filtered.length})
              </span>
            </div>

            <div className="relative w-full sm:w-80">
              <svg
                className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                width="15"
                height="15"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <circle cx="11" cy="11" r="7" />
                <path d="m20 20-3.5-3.5" />
              </svg>
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search title, organisation, tender ID..."
                className="w-full pl-9 pr-3 py-2 rounded-md border border-slate-300 bg-white text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-sky-500/40 focus:border-sky-500"
              />
            </div>
          </div>

          {filtered.length === 0 ? (
            <EmptyState message="No tenders found in this category." />
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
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
