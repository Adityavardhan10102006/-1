"use client";

import React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { SpotlightCard } from "@/components/ui/spotlight-card";

export function SectionJoin() {
  return (
    <section className="bg-[#09090B] text-white py-24 sm:py-32 border-b border-white/10">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SpotlightCard
          variant="dark"
          className="rounded-2xl border-white/15 bg-gradient-to-br from-[#190B0E] via-[#111115] to-[#0D0D10] p-8 sm:p-12 lg:p-14"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-end">
            <div className="lg:col-span-8 space-y-6">
              <span className="text-xs font-mono font-bold uppercase tracking-[0.24em] text-[#C8102E]">
                06 — REGISTRATION
              </span>
              <h2 className="font-display text-4xl sm:text-6xl lg:text-7xl font-bold uppercase tracking-[-0.03em] leading-[0.94] text-white">
                STEP INTO THE BOARDROOM.
              </h2>
              <p className="max-w-xl text-base text-white/70">
                Register individually to create a new team or join an existing
                four-member team using a Team Reference ID, then complete your
                ₹299 UPI QR payment.
              </p>
            </div>

            <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col gap-4 lg:items-end">
              <Link
                href="/register"
                className="group w-full sm:w-auto lg:w-full inline-flex items-center justify-center gap-2.5 rounded-full bg-[#C8102E] px-8 py-4 text-xs font-semibold uppercase tracking-[0.2em] text-white shadow-[0_12px_32px_rgba(200,16,46,0.4)] transition-all hover:bg-[#A50E26]"
              >
                REGISTER NOW
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
              <Link
                href="/team"
                className="w-full sm:w-auto lg:w-full inline-flex items-center justify-center gap-2.5 rounded-full border border-white/20 bg-white/5 px-8 py-4 text-xs font-semibold uppercase tracking-[0.2em] text-white transition-colors hover:border-white/50"
              >
                VIEW TEAM SUMMARY
              </Link>
            </div>
          </div>
        </SpotlightCard>
      </div>
    </section>
  );
}
