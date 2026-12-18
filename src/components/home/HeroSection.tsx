"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight, ArrowDownRight } from "lucide-react";
import { CountdownTimer } from "@/components/CountdownTimer";
import { Boardroom3D, BOARDROOM_CHAIRS } from "@/components/home/Boardroom3D";
import { InteractiveGrid } from "@/components/ui/interactive-grid";
import { ShimmerBadge } from "@/components/ui/shimmer-badge";
import { SpotlightCard } from "@/components/ui/spotlight-card";

export function HeroSection() {
  const [heroChair, setHeroChair] = useState(1);
  const currentChair =
    BOARDROOM_CHAIRS.find((c) => c.id === heroChair) ?? BOARDROOM_CHAIRS[0];

  return (
    <section className="relative min-h-screen flex flex-col justify-between bg-[#09090B] text-white pt-28 pb-12 border-b border-white/10 overflow-hidden">
      {/* Volumetric Auditorium Stage Spotlights */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div
          className="absolute -top-32 left-1/2 -translate-x-1/2 h-[540px] w-[960px] opacity-40 blur-3xl"
          style={{
            background:
              "radial-gradient(ellipse at top, rgba(200,16,46,0.38) 0%, rgba(200,16,46,0.08) 45%, rgba(9,9,11,0) 75%)",
          }}
        />
        <div
          className="absolute top-0 left-[18%] h-[420px] w-[220px] -rotate-12 opacity-15 blur-2xl"
          style={{
            background:
              "linear-gradient(to bottom, rgba(255,255,255,0.45), transparent)",
          }}
        />
        <div
          className="absolute top-0 right-[18%] h-[420px] w-[220px] rotate-12 opacity-15 blur-2xl"
          style={{
            background:
              "linear-gradient(to bottom, rgba(255,255,255,0.4), transparent)",
          }}
        />
      </div>

      <InteractiveGrid className="opacity-30" />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-5 sm:px-8 flex-1 flex flex-col justify-center">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {/* Editorial Left Column */}
          <div className="lg:col-span-7 space-y-6">
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
            >
              <ShimmerBadge className="border-white/15 bg-white/5 text-white/90">
                GWD COMMUNITY PRESENTS • VJIT HYDERABAD
              </ShimmerBadge>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.08 }}
              className="font-display text-5xl sm:text-7xl lg:text-8xl font-bold uppercase leading-[0.88] tracking-[-0.04em] text-white"
            >
              THE
              <br />
              C-SUITE<span className="text-[#C8102E]">.</span>
            </motion.h1>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.16 }}
              className="space-y-3 pt-2"
            >
              <p className="font-display text-xl sm:text-2xl font-bold tracking-tight text-white">
                Where every move makes or breaks a business.
              </p>
              <p className="max-w-xl text-sm sm:text-base leading-relaxed text-white/70">
                Two days. One live market. 50+ teams from 10+ colleges, each
                running a company of its own across six live simulation rounds.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.22 }}
              className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-2"
            >
              <Link
                href="/register"
                className="group inline-flex items-center justify-center gap-2.5 rounded-full bg-[#C8102E] px-8 py-4 text-xs font-semibold uppercase tracking-[0.18em] text-white shadow-[0_12px_32px_rgba(200,16,46,0.4)] transition-all hover:bg-[#A50E26] hover:scale-[1.02]"
              >
                Register now
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
              <a
                href="#experience"
                className="group inline-flex items-center justify-center gap-2.5 rounded-full border border-white/20 bg-white/5 px-8 py-4 text-xs font-semibold uppercase tracking-[0.18em] text-white backdrop-blur-sm transition-colors hover:border-white/50 hover:bg-white/10"
              >
                See what happens
                <ArrowDownRight className="h-4 w-4 text-[#C8102E] transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
              </a>
            </motion.div>
          </div>

          {/* 3D Virtual Boardroom Scene in Dark Spotlight Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="lg:col-span-5"
          >
            <SpotlightCard
              variant="dark"
              className="rounded-xl bg-[#111115]/90 p-5 shadow-[0_24px_64px_rgba(0,0,0,0.65)] backdrop-blur-xl"
            >
              <div className="flex items-center justify-between border-b border-white/10 pb-3 mb-2">
                <span className="font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-white/55">
                  AUDITORIUM STAGE • 5 CHAIRS
                </span>
                <span className="font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-[#C8102E]">
                  CHAIR 0{currentChair.id} • {currentChair.label}
                </span>
              </div>

              <Boardroom3D
                activeChair={heroChair}
                onSelectChair={setHeroChair}
              />

              <div className="border-t border-white/10 pt-3 flex items-center justify-between text-[10px] font-mono uppercase tracking-[0.16em] text-white/55">
                <span>Click any chair to inspect</span>
                <span className="text-white font-semibold">
                  ₹1 Cr Opening Cash
                </span>
              </div>
            </SpotlightCard>
          </motion.div>
        </div>
      </div>

      {/* Bottom Event Metadata Strip */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.65, delay: 0.28 }}
        className="relative z-10 mx-auto w-full max-w-7xl px-5 sm:px-8 mt-10"
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6 border-t border-white/10 pt-6">
          <div>
            <p className="text-[10px] font-mono font-semibold uppercase tracking-[0.22em] text-white/50">
              Dates
            </p>
            <p className="mt-1 font-display text-sm font-bold uppercase tracking-[0.12em] text-white">
              6 &amp; 7 January 2027
            </p>
          </div>

          <div>
            <p className="text-[10px] font-mono font-semibold uppercase tracking-[0.22em] text-white/50">
              Venue
            </p>
            <p className="mt-1 font-display text-sm font-bold uppercase tracking-[0.12em] text-white">
              E-Block Seminar Hall, VJIT
            </p>
          </div>

          <div>
            <p className="text-[10px] font-mono font-semibold uppercase tracking-[0.22em] text-white/50">
              Registration Fee
            </p>
            <p className="mt-1 font-display text-sm font-bold uppercase tracking-[0.12em] text-white">
              ₹299 per participant
            </p>
          </div>

          <div>
            <p className="text-[10px] font-mono font-semibold uppercase tracking-[0.22em] text-white/50">
              Prize Pool
            </p>
            <p className="mt-1 font-display text-sm font-bold uppercase tracking-[0.12em] text-[#C8102E]">
              ₹25,000 prize pool
            </p>
          </div>

          <div className="lg:text-right">
            <p className="text-[10px] font-mono font-semibold uppercase tracking-[0.22em] text-white/50 mb-1">
              Countdown
            </p>
            <CountdownTimer variant="dark" />
          </div>
        </div>
      </motion.div>
    </section>
  );
}
