// app/_lib/categories.js

import { cache } from "react";
import { connection } from "next/server";
import { wpFetch } from "./api";
import { decodeHtml, normalize } from "./format";

export const getCategories = cache(async () => {
  await connection();
  try {
    const cats = await wpFetch("/tender_category?per_page=100", {
      revalidate: 3600,
    });
    return cats
      .map((c) => ({
        id: c.id,
        name: decodeHtml(c.name),
        slug: c.slug,
        order: Number(c.category_order || 9999),
      }))
      .sort((a, b) => {
        if (a.order !== b.order) return a.order - b.order;
        return a.name.localeCompare(b.name);
      });
  } catch (err) {
    console.error("getCategories failed:", err);
    return [];
  }
});

export function getTenderCategoryList(tender) {
  // ... unchanged from Step 1 ...
  const map = new Map();

  const embedded = tender?._embedded?.["wp:term"];
  if (Array.isArray(embedded)) {
    embedded.flat().forEach((term) => {
      if (term && term.taxonomy === "tender_category") {
        const name = decodeHtml(term.name || "");
        map.set(normalize(name), {
          id: term.id || null,
          name,
          slug: term.slug || normalize(name).replace(/\s+/g, "-"),
        });
      }
    });
  }

  const metaCats = tender?.tender_meta?.categories;
  if (Array.isArray(metaCats)) {
    metaCats.forEach((c) => {
      if (typeof c === "string") {
        const name = decodeHtml(c);
        const key = normalize(name);
        if (!map.has(key)) {
          map.set(key, { id: null, name, slug: key.replace(/\s+/g, "-") });
        }
      } else if (c && typeof c === "object") {
        const name = decodeHtml(c.name || "");
        map.set(normalize(name), {
          id: c.id || null,
          name,
          slug: c.slug || normalize(name).replace(/\s+/g, "-"),
        });
      }
    });
  }

  return Array.from(map.values());
}
