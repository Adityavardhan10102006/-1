import crypto from "node:crypto";
import { cookies } from "next/headers";

export const ADMIN_COOKIE_NAME = "csuite_admin_session";
const SESSION_TTL_SECONDS = 60 * 60 * 8; // 8 hours
const MAX_FAILED_ATTEMPTS = 5;
const LOCKOUT_WINDOW_MS = 15 * 60 * 1000; // 15 minutes

interface RateLimitEntry {
  attempts: number;
  firstAttemptAt: number;
}

const failedAttemptsMap = new Map<string, RateLimitEntry>();

export function isAdminAuthConfigured(): boolean {
  const pw = process.env.ADMIN_PASSWORD;
  const secret = process.env.ADMIN_SESSION_SECRET;
  return Boolean(pw && pw.length >= 4 && secret && secret.length >= 16);
}

function safeEqual(a: string, b: string): boolean {
  const aHash = crypto.createHash("sha256").update(a).digest();
  const bHash = crypto.createHash("sha256").update(b).digest();
  return crypto.timingSafeEqual(aHash, bHash);
}

export function checkRateLimit(clientKey: string): {
  allowed: boolean;
  retryAfterSeconds?: number;
} {
  const now = Date.now();
  const entry = failedAttemptsMap.get(clientKey);
  if (!entry) return { allowed: true };

  if (now - entry.firstAttemptAt > LOCKOUT_WINDOW_MS) {
    failedAttemptsMap.delete(clientKey);
    return { allowed: true };
  }

  if (entry.attempts >= MAX_FAILED_ATTEMPTS) {
    const remainingMs = LOCKOUT_WINDOW_MS - (now - entry.firstAttemptAt);
    return {
      allowed: false,
      retryAfterSeconds: Math.max(1, Math.ceil(remainingMs / 1000)),
    };
  }

  return { allowed: true };
}

export function recordFailedAttempt(clientKey: string): void {
  const now = Date.now();
  const entry = failedAttemptsMap.get(clientKey);
  if (!entry || now - entry.firstAttemptAt > LOCKOUT_WINDOW_MS) {
    failedAttemptsMap.set(clientKey, { attempts: 1, firstAttemptAt: now });
  } else {
    entry.attempts += 1;
  }
}

export function clearFailedAttempts(clientKey: string): void {
  failedAttemptsMap.delete(clientKey);
}

export function verifyAdminCredentials(
  usernameInput: string,
  passwordInput: string
): boolean {
  if (!isAdminAuthConfigured()) return false;

  const expectedPassword = process.env.ADMIN_PASSWORD!;
  const expectedUsername = process.env.ADMIN_USERNAME?.trim();

  const passwordValid = safeEqual(passwordInput, expectedPassword);
  if (expectedUsername) {
    const usernameValid = safeEqual(
      usernameInput.trim().toLowerCase(),
      expectedUsername.toLowerCase()
    );
    return usernameValid && passwordValid;
  }

  return passwordValid;
}

interface SessionPayload {
  sub: "admin";
  iat: number;
  exp: number;
}

function signPayload(encodedPayload: string, secret: string): string {
  return crypto
    .createHmac("sha256", secret)
    .update(encodedPayload)
    .digest("base64url");
}

export function createSessionToken(): string {
  const secret = process.env.ADMIN_SESSION_SECRET;
  if (!secret) {
    throw new Error("ADMIN_SESSION_SECRET is not configured.");
  }

  const nowSec = Math.floor(Date.now() / 1000);
  const payload: SessionPayload = {
    sub: "admin",
    iat: nowSec,
    exp: nowSec + SESSION_TTL_SECONDS,
  };
  const encoded = Buffer.from(JSON.stringify(payload)).toString("base64url");
  const sig = signPayload(encoded, secret);
  return `${encoded}.${sig}`;
}

export function verifySessionToken(token: string | undefined): boolean {
  if (!token || !isAdminAuthConfigured()) return false;
  const secret = process.env.ADMIN_SESSION_SECRET!;

  const parts = token.split(".");
  if (parts.length !== 2) return false;
  const [encoded, sig] = parts;
  if (!encoded || !sig) return false;

  const expectedSig = signPayload(encoded, secret);
  if (!safeEqual(sig, expectedSig)) return false;

  try {
    const payload = JSON.parse(
      Buffer.from(encoded, "base64url").toString("utf8")
    ) as SessionPayload;
    const nowSec = Math.floor(Date.now() / 1000);
    return payload.sub === "admin" && typeof payload.exp === "number" && payload.exp > nowSec;
  } catch {
    return false;
  }
}

export async function isCurrentRequestAuthenticated(): Promise<boolean> {
  if (!isAdminAuthConfigured()) return false;
  const cookieStore = await cookies();
  const token = cookieStore.get(ADMIN_COOKIE_NAME)?.value;
  return verifySessionToken(token);
}

export function getSessionCookieOptions(maxAge = SESSION_TTL_SECONDS) {
  return {
    name: ADMIN_COOKIE_NAME,
    httpOnly: true,
    sameSite: "lax" as const,
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge,
  };
}
