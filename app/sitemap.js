import { SITE_URL, wpFetch } from "./_lib/api";

function formatLastModified(tender) {
  // Prefer modified_gmt (UTC from WordPress) if available
  const raw = tender.modified_gmt
    ? `${tender.modified_gmt.replace(" ", "T")}Z`
    : tender.modified;

  if (!raw || typeof raw !== "string") return undefined;

  const normalized = raw.includes("T") ? raw : raw.replace(" ", "T");

  // If there is no timezone (Z or ±HH:MM), assume UTC
  const hasTimezone = /(Z|[+-]\d{2}:?\d{2})$/.test(normalized);
  const date = new Date(hasTimezone ? normalized : `${normalized}Z`);

  if (Number.isNaN(date.getTime())) return undefined;

  // Valid W3C Datetime with UTC timezone
  return date.toISOString();
}

export default async function sitemap() {
  const staticPages = [
    {
      url: `${SITE_URL}/`,
      changeFrequency: "daily",
      priority: 1.0,
    },
    {
      url: `${SITE_URL}/expired-tenders`,
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: `${SITE_URL}/about`,
      changeFrequency: "monthly",
      priority: 0.4,
    },
    {
      url: `${SITE_URL}/contact`,
      changeFrequency: "monthly",
      priority: 0.4,
    },
    {
      url: `${SITE_URL}/privacy-policy`,
      changeFrequency: "yearly",
      priority: 0.2,
    },
    {
      url: `${SITE_URL}/terms-conditions`,
      changeFrequency: "yearly",
      priority: 0.2,
    },
  ];

  let tenderPages = [];

  try {
    const tenders = await wpFetch("/tender?per_page=100&_embed", {
      revalidate: 3600,
    });

    tenderPages = tenders
      .filter((t) => t && t.slug && t.status === "publish")
      .map((t) => ({
        url: `${SITE_URL}/tenders/${t.slug}/`,
        lastModified: t.modified || undefined,
        changeFrequency: "daily",
        priority: 0.9,
      }));
  } catch (err) {
    console.error("[sitemap] failed to fetch tenders:", err);
  }

  return [...staticPages, ...tenderPages];
}
