"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Eye, EyeOff, Loader2, Lock, ShieldAlert } from "lucide-react";

export function AdminLoginForm({
  configured,
  requireUsername,
}: {
  configured: boolean;
  requireUsername: boolean;
}) {
  const router = useRouter();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    try {
      const res = await fetch("/api/admin/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password }),
      });

      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setError(data.error || "Invalid credentials.");
        setLoading(false);
        return;
      }

      router.refresh();
    } catch {
      setError("Network error while signing in. Please try again.");
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#FFFFFF] flex flex-col justify-center px-4 py-12">
      <div className="mx-auto w-full max-w-md border border-[#E5E5E5] bg-[#FFFFFF] p-8 sm:p-10 space-y-6">
        <div className="flex items-center justify-between border-b border-[#E5E5E5] pb-5">
          <div className="flex items-center gap-3">
            <img
              src="/gwd-logo.svg"
              alt="GWD Community"
              className="h-8 w-auto object-contain"
            />
            <span className="h-5 w-px bg-[#E5E5E5]" />
            <span className="font-display text-xs font-bold uppercase tracking-[0.22em] text-[#111111]">
              THE C-SUITE
            </span>
          </div>
          <span className="inline-flex items-center gap-1.5 border border-[#C8102E] bg-[#C8102E]/10 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-[#C8102E]">
            <Lock className="h-3 w-3" />
            Admin
          </span>
        </div>

        <div className="space-y-1.5">
          <h1 className="font-display text-2xl font-bold uppercase tracking-tight text-[#111111]">
            Admin Portal Sign In
          </h1>
          <p className="text-xs text-[#777777]">
            Authorised GWD Community organisers only.
          </p>
        </div>

        {!configured && (
          <div className="flex items-start gap-3 border border-[#C8102E] bg-[#C8102E]/5 p-4 text-xs text-[#C8102E] leading-relaxed">
            <ShieldAlert className="h-4 w-4 shrink-0 mt-0.5" />
            <div>
              <p className="font-bold uppercase tracking-wider">
                Authentication Not Configured
              </p>
              <p className="mt-1 text-[#111111]">
                Server environment variables{" "}
                <code className="font-mono font-bold">ADMIN_PASSWORD</code> and{" "}
                <code className="font-mono font-bold">ADMIN_SESSION_SECRET</code>{" "}
                (min 16 characters) must be configured before the Admin Portal
                can be accessed.
              </p>
            </div>
          </div>
        )}

        {error && (
          <div
            role="alert"
            className="flex items-start gap-2.5 border border-[#C8102E] bg-[#C8102E]/5 p-3.5 text-xs text-[#C8102E]"
          >
            <ShieldAlert className="h-4 w-4 shrink-0 mt-0.5" />
            <p>{error}</p>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          {requireUsername && (
            <div>
              <label
                htmlFor="admin-username"
                className="block text-[11px] font-bold uppercase tracking-[0.18em] text-[#111111] mb-1.5"
              >
                Admin Username / Email *
              </label>
              <input
                id="admin-username"
                type="text"
                required
                autoComplete="username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="Enter admin username or email"
                className="w-full border border-[#E5E5E5] bg-[#FFFFFF] px-4 py-3 text-sm text-[#111111] placeholder:text-[#777777]/60 focus:border-[#C8102E] focus:outline-none"
              />
            </div>
          )}

          <div>
            <label
              htmlFor="admin-password"
              className="block text-[11px] font-bold uppercase tracking-[0.18em] text-[#111111] mb-1.5"
            >
              Admin Password *
            </label>
            <div className="relative">
              <input
                id="admin-password"
                type={showPassword ? "text" : "password"}
                required
                autoComplete="current-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter admin password"
                className="w-full border border-[#E5E5E5] bg-[#FFFFFF] pl-4 pr-11 py-3 text-sm text-[#111111] placeholder:text-[#777777]/60 focus:border-[#C8102E] focus:outline-none"
              />
              <button
                type="button"
                onClick={() => setShowPassword((v) => !v)}
                aria-label={showPassword ? "Hide password" : "Show password"}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-[#777777] hover:text-[#111111]"
              >
                {showPassword ? (
                  <EyeOff className="h-4 w-4" />
                ) : (
                  <Eye className="h-4 w-4" />
                )}
              </button>
            </div>
          </div>

          <button
            type="submit"
            disabled={loading || !configured}
            className="w-full inline-flex items-center justify-center gap-2 bg-[#C8102E] py-3.5 text-xs font-semibold uppercase tracking-[0.2em] text-white hover:bg-[#A50E26] transition-colors disabled:opacity-50"
          >
            {loading ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                Verifying...
              </>
            ) : (
              "Sign In to Admin Portal"
            )}
          </button>
        </form>

        <div className="border-t border-[#E5E5E5] pt-4 text-center">
          <Link
            href="/"
            className="text-xs font-semibold uppercase tracking-wider text-[#777777] hover:text-[#111111]"
          >
            ← Return to THE C-SUITE Website
          </Link>
        </div>
      </div>
    </div>
  );
}
