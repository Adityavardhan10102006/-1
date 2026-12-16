import { NextResponse } from "next/server";
import { getSessionCookieOptions } from "@/lib/admin-session";

export async function POST() {
  const res = NextResponse.json({ authenticated: false }, { status: 200 });
  res.cookies.set({
    ...getSessionCookieOptions(0),
    value: "",
  });
  return res;
}
