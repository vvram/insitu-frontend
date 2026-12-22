import { NextResponse } from "next/server";
import { WP_BASE } from "../../../../../_lib/api";
import { getServerToken, getServerUser } from "../../../../../_lib/auth";

export async function GET(request, context) {
  const params = await context.params;
  const id = params.id;
  const index = params.index;

  const user = await getServerUser();
  if (!user) {
    return NextResponse.redirect(new URL("/login", request.url));
  }

  if (!user.is_pro) {
    return NextResponse.redirect(new URL("/subscribe", request.url));
  }

  const token = await getServerToken();
  const wpUrl = `${WP_BASE}/insitu/v1/download?tender_id=${encodeURIComponent(
    id,
  )}&doc_index=${encodeURIComponent(index)}`;

  const res = await fetch(wpUrl, {
    method: "GET",
    redirect: "manual",
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  const location = res.headers.get("location");
  if (location) {
    return NextResponse.redirect(location);
  }

  return NextResponse.json(
    { message: "Could not start download" },
    { status: 404 },
  );
}
