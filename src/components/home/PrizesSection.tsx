"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Trophy, Award, Sparkles, ArrowRight } from "lucide-react";
import { EVENT_CONFIG } from "@/config/event";

export function PrizesSection() {
  return (
    <section
      id="prizes"
      className="relative overflow-hidden border-t border-white/10 bg-[#090909] py-24 sm:py-28"
    >
      {/* Subtle metallic & red ambient glow */}
      <div className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[420px] w-[720px] rounded-full bg-[#D4AF37]/8 blur-[150px]" />
      <div className="pointer-events-none absolute bottom-0 left-1/4 h-[300px] w-[420px] rounded-full bg-[#C8102E]/10 blur-[140px]" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto space-y-4"
        >
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#D4AF37]">
            Prizes &amp; Recognition
          </p>
          <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-white">
            THINK BIG. PLAY SMART. WIN BIG.
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="mt-12 mx-auto max-w-4xl rounded-3xl border border-[#D4AF37]/30 bg-gradient-to-b from-[#17171a] to-[#0e0e11] p-8 sm:p-12 text-center shadow-[0_0_60px_rgba(212,175,55,0.08)]"
        >
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl border border-[#D4AF37]/40 bg-[#D4AF37]/10 text-[#D4AF37]">
            <Trophy className="h-8 w-8" />
          </div>

          <p className="mt-6 font-display text-5xl sm:text-7xl font-bold tracking-tight bg-gradient-to-b from-white via-zinc-100 to-zinc-400 bg-clip-text text-transparent">
            {EVENT_CONFIG.prizePool.amountDisplay}
          </p>
          <p className="mt-2 text-xs sm:text-sm font-semibold uppercase tracking-[0.28em] text-[#D4AF37]">
            TOTAL PRIZE POOL
          </p>

          <div className="mt-10 grid grid-cols-1 sm:grid-cols-3 gap-4 text-left">
            <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-5">
              <Sparkles className="h-5 w-5 text-[#D4AF37] mb-3" />
              <p className="text-sm font-medium text-zinc-200">
                {EVENT_CONFIG.prizePool.note}
              </p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-5">
              <Award className="h-5 w-5 text-[#C8102E] mb-3" />
              <p className="text-sm font-medium text-zinc-200">
                Certificates for every participant.
              </p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-5">
              <Trophy className="h-5 w-5 text-zinc-300 mb-3" />
              <p className="text-sm font-medium text-zinc-200">
                Recognition for outstanding business strategy and teamwork.
              </p>
            </div>
          </div>

          <div className="mt-10">
            <Link
              href="/register"
              className="inline-flex items-center gap-2 rounded-full bg-[#C8102E] px-8 py-4 text-xs sm:text-sm font-semibold uppercase tracking-[0.16em] text-white shadow-[0_0_30px_rgba(200,16,46,0.4)] transition hover:bg-[#e01a38]"
            >
              Register Your 4-Member Team
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
