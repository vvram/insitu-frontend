import { cache } from "react";
import { connection } from "next/server";
import { wpFetch } from "./api";
import { getTodayLocalISO } from "./format";
import { getTenderCategoryList } from "./categories";

function attachCategories(tender) {
  return { ...tender, categoryList: getTenderCategoryList(tender) };
}

export const getActiveTenders = cache(async () => {
  await connection();
  const tenders = await wpFetch("/tender?per_page=100&_embed", {
    revalidate: 300,
  });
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
});

export const getExpiredTenders = cache(async () => {
  await connection();
  const tenders = await wpFetch("/tender?per_page=100&_embed", {
    revalidate: 300,
  });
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
});

export const getTenderBySlug = cache(async (slug, token) => {
  // NOT cached — response depends on the logged-in user's Pro status
  await connection();
  const data = await wpFetch(
    `/tender?slug=${encodeURIComponent(slug)}&_embed`,
    { token },
  );
  if (!data?.[0]) return null;
  return attachCategories(data[0]);
});
