import { NextResponse } from "next/server";
import { AUTH_COOKIE } from "../../../_lib/auth";

export async function POST() {
  const response = NextResponse.json({ success: true });
  response.cookies.set(AUTH_COOKIE, "", { path: "/", maxAge: 0 });
  return response;
}
