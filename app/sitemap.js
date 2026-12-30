import { SITE_URL, wpFetch } from "./_lib/api";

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
