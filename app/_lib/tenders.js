// app/_lib/tenders.js
import { connection } from "next/server";
import { wpFetch } from "./api";
import { getTodayLocalISO } from "./format";
import { getTenderCategoryList } from "./categories";

function attachCategories(tender) {
  return { ...tender, categoryList: getTenderCategoryList(tender) };
}

export async function getActiveTenders() {
  await connection();
  const tenders = await wpFetch("/tender?per_page=100&_embed");
  const today = getTodayLocalISO();

  return tenders
    .filter((t) => {
      const c = t?.tender_meta?.closing_date;
      return c && c >= today;
    })
    .map(attachCategories)
    .sort((a, b) =>
      (a?.tender_meta?.closing_date || "9999-12-31").localeCompare(
        b?.tender_meta?.closing_date || "9999-12-31",
      ),
    );
}

export async function getExpiredTenders() {
  await connection();
  const tenders = await wpFetch("/tender?per_page=100&_embed");
  const today = getTodayLocalISO();

  return tenders
    .filter((t) => {
      const c = t?.tender_meta?.closing_date;
      return c && c < today;
    })
    .map(attachCategories)
    .sort((a, b) =>
      (b?.tender_meta?.closing_date || "").localeCompare(
        a?.tender_meta?.closing_date || "",
      ),
    );
}

export async function getTenderBySlug(slug) {
  await connection(); // <-- ADDED: stops prerender warning
  const data = await wpFetch(`/tender?slug=${encodeURIComponent(slug)}&_embed`);
  if (!data?.[0]) return null;
  return attachCategories(data[0]);
}
