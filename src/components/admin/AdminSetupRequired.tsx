import React from "react";
import Link from "next/link";
import { ArrowLeft, KeyRound, Lock, ShieldCheck } from "lucide-react";

const SETUP_STEPS = [
  "Open your Vercel project.",
  "Navigate to Settings → Environment Variables.",
  "Add the two required variables.",
  "Select the appropriate environments (Production and Preview, as required).",
  "Save the changes.",
  "Redeploy the application.",
];

export function AdminSetupRequired() {
  return (
    <div className="min-h-screen bg-[#FFFFFF] text-[#111111] flex flex-col justify-center px-4 py-12">
      <div className="mx-auto w-full max-w-2xl border border-[#E5E5E5] bg-[#FFFFFF] shadow-[0_12px_36px_rgba(17,17,17,0.04)]">
        {/* Top Brand Bar */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#E5E5E5] bg-[#F7F7F7] px-6 sm:px-8 py-5">
          <div className="flex items-center gap-3">
            <img
              src="/gwd-logo.svg"
              alt="GWD Community"
              className="h-7 w-auto object-contain"
            />
            <span className="h-5 w-px bg-[#E5E5E5]" />
            <span className="font-display text-xs font-bold uppercase tracking-[0.22em] text-[#111111]">
              THE C-SUITE
            </span>
          </div>

          <span className="inline-flex items-center gap-1.5 border border-[#C8102E]/40 bg-[#C8102E]/10 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.18em] text-[#C8102E]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#C8102E]" />
            Configuration Pending
          </span>
        </div>

        {/* Main Body */}
        <div className="p-6 sm:p-10 space-y-8">
          <div className="flex items-start gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center border border-[#C8102E]/30 bg-[#C8102E]/5 text-[#C8102E]">
              <Lock className="h-5 w-5" />
            </div>
            <div className="space-y-2">
              <h1 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#111111]">
                Admin Portal Setup Required
              </h1>
              <p className="text-sm font-medium text-[#111111]">
                The Admin Portal is not yet configured.
              </p>
              <p className="text-sm leading-relaxed text-[#777777]">
                To protect the event management dashboard, the administrator
                authentication settings must be configured before access can be
                enabled.
              </p>
            </div>
          </div>

          {/* Required Configuration Cards */}
          <div className="space-y-3">
            <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#777777]">
              Required Configuration
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="border border-[#E5E5E5] bg-[#F7F7F7] p-5 space-y-2">
                <div className="flex items-center gap-2 text-[#C8102E]">
                  <KeyRound className="h-4 w-4" />
                  <code className="font-mono text-xs font-bold text-[#111111]">
                    ADMIN_PASSWORD
                  </code>
                </div>
                <p className="text-xs leading-relaxed text-[#777777]">
                  Administrator login password.
                </p>
              </div>

              <div className="border border-[#E5E5E5] bg-[#F7F7F7] p-5 space-y-2">
                <div className="flex items-center gap-2 text-[#C8102E]">
                  <ShieldCheck className="h-4 w-4" />
                  <code className="font-mono text-xs font-bold text-[#111111]">
                    ADMIN_SESSION_SECRET
                  </code>
                </div>
                <p className="text-xs leading-relaxed text-[#777777]">
                  Secure session-signing secret (minimum 16 characters).
                </p>
              </div>
            </div>
          </div>

          {/* Numbered Setup Guide */}
          <div className="space-y-3 border-t border-[#E5E5E5] pt-6">
            <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#777777]">
              Configuration Instructions
            </p>
            <ol className="divide-y divide-[#E5E5E5] border border-[#E5E5E5] bg-[#FFFFFF]">
              {SETUP_STEPS.map((step, idx) => (
                <li
                  key={step}
                  className="px-4 py-3 flex items-baseline gap-4 text-xs sm:text-sm text-[#111111]"
                >
                  <span className="font-mono text-xs font-bold text-[#C8102E]">
                    0{idx + 1}
                  </span>
                  <span>{step}</span>
                </li>
              ))}
            </ol>
          </div>

          {/* Security Notice */}
          <div className="border-l-2 border-[#C8102E] bg-[#F7F7F7] px-4 py-3.5 text-xs leading-relaxed text-[#777777]">
            <strong className="text-[#111111]">Security Notice:</strong>{" "}
            Administrator credentials and session secrets are stored exclusively
            in server-side environment variables and are never exposed publicly,
            logged, or included in frontend code.
          </div>

          {/* Footer Action */}
          <div className="border-t border-[#E5E5E5] pt-6 flex items-center justify-between">
            <Link
              href="/"
              className="inline-flex items-center gap-2 border border-[#E5E5E5] bg-[#FFFFFF] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#111111] hover:border-[#111111] transition-colors"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Return to Main Website
            </Link>
            <span className="text-[11px] text-[#777777] hidden sm:inline">
              Login enables automatically after redeployment
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
