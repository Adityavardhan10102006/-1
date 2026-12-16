import { NextRequest, NextResponse } from "next/server";
import {
  checkRateLimit,
  clearFailedAttempts,
  createSessionToken,
  getSessionCookieOptions,
  isAdminAuthConfigured,
  recordFailedAttempt,
  verifyAdminCredentials,
} from "@/lib/admin-session";

function getClientKey(req: NextRequest): string {
  const fwd = req.headers.get("x-forwarded-for");
  if (fwd) return fwd.split(",")[0].trim();
  return req.headers.get("x-real-ip") || "unknown";
}

export async function POST(req: NextRequest) {
  if (!isAdminAuthConfigured()) {
    return NextResponse.json(
      {
        error:
          "Admin authentication is not configured on the server. Set ADMIN_PASSWORD and ADMIN_SESSION_SECRET (min 16 chars) in environment variables.",
        code: "ADMIN_AUTH_NOT_CONFIGURED",
      },
      { status: 503 }
    );
  }

  const clientKey = getClientKey(req);
  const rate = checkRateLimit(clientKey);
  if (!rate.allowed) {
    return NextResponse.json(
      {
        error: `Too many failed login attempts. Try again in ${Math.ceil(
          (rate.retryAfterSeconds || 60) / 60
        )} minute(s).`,
      },
      {
        status: 429,
        headers: {
          "Retry-After": String(rate.retryAfterSeconds || 60),
        },
      }
    );
  }

  try {
    const body = await req.json();
    const username = typeof body?.username === "string" ? body.username : "";
    const password = typeof body?.password === "string" ? body.password : "";

    if (!password) {
      return NextResponse.json(
        { error: "Invalid credentials." },
        { status: 400 }
      );
    }

    const valid = verifyAdminCredentials(username, password);
    if (!valid) {
      recordFailedAttempt(clientKey);
      return NextResponse.json(
        { error: "Invalid credentials." },
        { status: 401 }
      );
    }

    clearFailedAttempts(clientKey);
    const token = createSessionToken();
    const res = NextResponse.json({ authenticated: true }, { status: 200 });
    res.cookies.set({
      ...getSessionCookieOptions(),
      value: token,
    });
    return res;
  } catch {
    return NextResponse.json(
      { error: "Invalid request payload." },
      { status: 400 }
    );
  }
}
