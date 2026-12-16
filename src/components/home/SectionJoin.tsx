"use client";

import React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export function SectionJoin() {
  return (
    <section className="bg-[#F7F7F7] py-24 sm:py-32 border-b border-[#E5E5E5]">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-end">
          <div className="lg:col-span-8 space-y-6">
            <span className="text-xs font-mono font-bold uppercase tracking-[0.24em] text-[#C8102E]">
              06 — REGISTRATION
            </span>
            <h2 className="font-display text-4xl sm:text-6xl lg:text-7xl font-bold uppercase tracking-[-0.03em] leading-[0.94] text-[#111111]">
              STEP INTO THE BOARDROOM.
            </h2>
            <p className="max-w-xl text-base text-[#777777]">
              Register individually to create a new team or join an existing
              four-member team using a Team Reference ID, then complete your
              ₹299 UPI QR payment.
            </p>
          </div>

          <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col gap-4 lg:items-end">
            <Link
              href="/register"
              className="w-full sm:w-auto lg:w-full inline-flex items-center justify-center gap-2.5 bg-[#C8102E] px-8 py-4 text-xs font-semibold uppercase tracking-[0.2em] text-white transition-colors hover:bg-[#A50E26]"
            >
              REGISTER NOW
              <ArrowUpRight className="h-4 w-4" />
            </Link>
            <Link
              href="/team"
              className="w-full sm:w-auto lg:w-full inline-flex items-center justify-center gap-2.5 border border-[#E5E5E5] bg-[#FFFFFF] px-8 py-4 text-xs font-semibold uppercase tracking-[0.2em] text-[#111111] transition-colors hover:border-[#111111]"
            >
              VIEW TEAM SUMMARY
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
