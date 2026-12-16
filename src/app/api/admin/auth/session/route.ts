import { NextResponse } from "next/server";
import {
  isAdminAuthConfigured,
  isCurrentRequestAuthenticated,
} from "@/lib/admin-session";

export async function GET() {
  if (!isAdminAuthConfigured()) {
    return NextResponse.json(
      {
        authenticated: false,
        configured: false,
        error: "Admin authentication is not configured on the server.",
      },
      { status: 503 }
    );
  }

  const authenticated = await isCurrentRequestAuthenticated();
  if (!authenticated) {
    return NextResponse.json(
      { authenticated: false, configured: true },
      { status: 401 }
    );
  }

  return NextResponse.json({ authenticated: true, configured: true });
}
