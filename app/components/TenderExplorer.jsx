"use client";

import { useEffect, useMemo, useRef, useState } from "react";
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
  const [suggestOpen, setSuggestOpen] = useState(false);
  const [highlightIdx, setHighlightIdx] = useState(-1);
  const searchWrapRef = useRef(null);
  const inputRef = useRef(null);

  // Sync ?q= from hero search (deferred to avoid synchronous setState in effect)
  useEffect(() => {
    const timer = setTimeout(() => {
      const q = searchParams.get("q") || "";
      if (q) {
        setSearch(q);
        setTimeout(() => {
          document
            .getElementById("tenders")
            ?.scrollIntoView({ behavior: "smooth" });
        }, 100);
      }
    }, 0);
    return () => clearTimeout(timer);
  }, [searchParams]);

  // Close suggestions on outside click
  useEffect(() => {
    function onDocClick(e) {
      if (searchWrapRef.current && !searchWrapRef.current.contains(e.target)) {
        setSuggestOpen(false);
        setHighlightIdx(-1);
      }
    }
    document.addEventListener("mousedown", onDocClick);
    return () => document.removeEventListener("mousedown", onDocClick);
  }, []);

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

  // Category suggestions from typed text
  const suggestions = useMemo(() => {
    const q = normalize(search);
    if (!q) return [];
    return categories.filter((c) => normalize(c.name).includes(q)).slice(0, 6);
  }, [search, categories]);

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
        const catNames = cats.map((c) => normalize(c.name)).join(" ");
        const ok =
          normalize(titleText).includes(q) ||
          normalize(meta.organisation).includes(q) ||
          normalize(meta.bid_no).includes(q) ||
          normalize(meta.location).includes(q) ||
          catNames.includes(q);
        if (!ok) return false;
      }

      return true;
    });
  }, [tenders, selectedCat, search]);

  function handleSearchChange(e) {
    setSearch(e.target.value);
    setSuggestOpen(true);
    setHighlightIdx(-1);
  }

  function pickSuggestion(cat) {
    setSelectedCat(cat);
    setSearch("");
    setSuggestOpen(false);
    setHighlightIdx(-1);
    inputRef.current?.blur();
    setTimeout(() => {
      document
        .getElementById("tenders")
        ?.scrollIntoView({ behavior: "smooth" });
    }, 50);
  }

  function handleKeyDown(e) {
    if (!suggestOpen || suggestions.length === 0) return;
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setHighlightIdx((i) => (i + 1) % suggestions.length);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setHighlightIdx((i) => (i <= 0 ? suggestions.length - 1 : i - 1));
    } else if (e.key === "Enter") {
      if (highlightIdx >= 0) {
        e.preventDefault();
        pickSuggestion(suggestions[highlightIdx]);
      } else {
        setSuggestOpen(false);
      }
    } else if (e.key === "Escape") {
      setSuggestOpen(false);
      setHighlightIdx(-1);
    }
  }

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

            <div className="relative w-full sm:w-80" ref={searchWrapRef}>
              <svg
                className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none"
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
                ref={inputRef}
                type="text"
                value={search}
                onChange={handleSearchChange}
                onKeyDown={handleKeyDown}
                onFocus={() => {
                  if (search.trim() !== "") setSuggestOpen(true);
                }}
                placeholder="Search title, organisation, tender ID or category..."
                className="w-full pl-9 pr-3 py-2 rounded-md border border-slate-300 bg-white text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-sky-500/40 focus:border-sky-500"
                autoComplete="off"
              />

              {/* Suggestion dropdown */}
              {suggestOpen && suggestions.length > 0 && (
                <div className="absolute left-0 right-0 top-full mt-1 bg-white border border-slate-200 rounded-md shadow-lg z-30 overflow-hidden">
                  <div className="px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.12em] text-slate-400 bg-slate-50 border-b border-slate-100">
                    Categories
                  </div>
                  <ul role="listbox" className="max-h-64 overflow-y-auto">
                    {suggestions.map((cat, idx) => {
                      const active = idx === highlightIdx;
                      const count = countMap[normalize(cat.name)] || 0;
                      return (
                        <li key={cat.id} role="option" aria-selected={active}>
                          <button
                            type="button"
                            onMouseDown={(e) => e.preventDefault()}
                            onClick={() => pickSuggestion(cat)}
                            onMouseEnter={() => setHighlightIdx(idx)}
                            className={`w-full flex items-center justify-between gap-2 px-3 py-2 text-left text-[13px] transition ${
                              active
                                ? "bg-sky-50 text-sky-800"
                                : "text-slate-700 hover:bg-slate-50"
                            }`}
                          >
                            <span className="flex items-center gap-2 min-w-0">
                              <svg
                                width="14"
                                height="14"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="2"
                                className="text-sky-600 shrink-0"
                              >
                                <path d="M4 6h16M4 12h10M4 18h7" />
                              </svg>
                              <span className="truncate">
                                {decodeHtml(cat.name)}
                              </span>
                            </span>
                            <span className="text-[11px] font-mono text-slate-400 shrink-0">
                              {count}
                            </span>
                          </button>
                        </li>
                      );
                    })}
                  </ul>
                  <div className="px-3 py-1.5 text-[10px] text-slate-400 bg-slate-50 border-t border-slate-100">
                    Press Enter to select · Esc to close
                  </div>
                </div>
              )}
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
