// app/_lib/auth.js
import { cookies } from "next/headers";
import { WP_BASE } from "./api";

export const AUTH_COOKIE = "insitu_token";

export async function getServerToken() {
  const cookieStore = await cookies();
  return cookieStore.get(AUTH_COOKIE)?.value || "";
}

export async function getServerUser() {
  const token = await getServerToken();
  if (!token) return null;

  try {
    const res = await fetch(`${WP_BASE}/insitu/v1/me`, {
      cache: "no-store",
      headers: { Authorization: `Bearer ${token}` },
    });
    if (!res.ok) return null;
    const data = await res.json();
    return data?.user || null;
  } catch {
    return null;
  }
}
