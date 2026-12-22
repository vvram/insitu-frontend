export const API_URL =
  process.env.NEXT_PUBLIC_WORDPRESS_API_URL ||
  "https://insitutender.com/wp-json/wp/v2";

export const WP_BASE =
  process.env.NEXT_PUBLIC_WP_BASE || "https://insitutender.com/wp-json";

export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || "https://insitutender.com";

export async function wpFetch(path, { token } = {}) {
  const headers = {};
  if (token) headers.Authorization = `Bearer ${token}`;

  const res = await fetch(`${API_URL}${path}`, {
    cache: "no-store",
    headers,
  });

  if (!res.ok) {
    throw new Error(`WordPress API error ${res.status}: ${path}`);
  }
  return res.json();
}
