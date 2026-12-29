// app/_lib/api.js

export const API_URL =
  process.env.NEXT_PUBLIC_WORDPRESS_API_URL ||
  "https://api.insitutender.com/wp-json/wp/v2";

export const WP_BASE =
  process.env.NEXT_PUBLIC_WP_BASE || "https://api.insitutender.com/wp-json";

export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || "https://insitutender.com";

export async function wpFetch(path, { token, revalidate } = {}) {
  const headers = {};
  if (token) headers.Authorization = `Bearer ${token}`;

  const opts = { headers };
  if (revalidate) {
    // Cache this fetch for N seconds (Next.js Data Cache)
    opts.next = { revalidate };
  } else {
    opts.cache = "no-store";
  }

  const res = await fetch(`${API_URL}${path}`, opts);

  if (!res.ok) {
    throw new Error(`WordPress API error ${res.status}: ${path}`);
  }
  return res.json();
}
