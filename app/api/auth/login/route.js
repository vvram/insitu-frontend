import { NextResponse } from "next/server";
import { WP_BASE } from "../../../_lib/api";
import { AUTH_COOKIE } from "../../../_lib/auth";

export async function POST(request) {
  const body = await request.json();
  const res = await fetch(`${WP_BASE}/insitu/v1/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      username: body.username,
      password: body.password,
    }),
  });

  const data = await res.json();
  if (!res.ok || !data.token) {
    return NextResponse.json(
      { message: data?.message || "Invalid credentials" },
      { status: res.status || 401 },
    );
  }

  const response = NextResponse.json({ user: data.user });
  response.cookies.set(AUTH_COOKIE, data.token, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 60 * 60 * 24 * 7,
  });
  return response;
}
