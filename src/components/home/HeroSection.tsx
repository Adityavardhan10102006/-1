"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight, ArrowDownRight } from "lucide-react";
import { CountdownTimer } from "@/components/CountdownTimer";
import { Boardroom3D } from "@/components/home/Boardroom3D";

export function HeroSection() {
  return (
    <section className="relative min-h-screen flex flex-col justify-between bg-[#FFFFFF] pt-28 pb-12 border-b border-[#E5E5E5]">
      <div className="pointer-events-none absolute inset-0 bg-editorial-grid opacity-60" />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-5 sm:px-8 flex-1 flex flex-col justify-center">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {/* Editorial Left Column */}
          <div className="lg:col-span-7 space-y-6">
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className="text-[11px] font-bold uppercase tracking-[0.32em] text-[#C8102E]"
            >
              GWD COMMUNITY PRESENTS
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.08 }}
              className="font-display text-5xl sm:text-6xl lg:text-7xl font-bold uppercase leading-[0.94] tracking-[-0.035em] text-[#111111]"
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
              <p className="font-display text-xl sm:text-2xl font-bold tracking-tight text-[#111111]">
                Where every move makes or breaks a business.
              </p>
              <p className="max-w-xl text-sm sm:text-base leading-relaxed text-[#777777]">
                Two-day inter-college business simulation at VJIT, Hyderabad.
                Step up to the table across six live simulation rounds.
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
                className="inline-flex items-center justify-center gap-2.5 bg-[#C8102E] px-8 py-4 text-xs font-semibold uppercase tracking-[0.2em] text-white transition-colors hover:bg-[#A50E26]"
              >
                Register Now
                <ArrowUpRight className="h-4 w-4" />
              </Link>
              <a
                href="#experience"
                className="inline-flex items-center justify-center gap-2.5 border border-[#E5E5E5] bg-[#FFFFFF] px-8 py-4 text-xs font-semibold uppercase tracking-[0.2em] text-[#111111] transition-colors hover:border-[#111111]"
              >
                Explore the Experience
                <ArrowDownRight className="h-4 w-4 text-[#C8102E]" />
              </a>
            </motion.div>
          </div>

          {/* 3D Virtual Boardroom Scene */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="lg:col-span-5 rounded-sm border border-[#E5E5E5] bg-[#FAFAFA] p-4 shadow-[0_12px_36px_rgba(17,17,17,0.04)]"
          >
            <Boardroom3D />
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
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6 border-t border-[#E5E5E5] pt-6">
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#777777]">
              Dates
            </p>
            <p className="mt-1 font-display text-sm font-bold uppercase tracking-[0.12em] text-[#111111]">
              6–7 January 2027
            </p>
          </div>

          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#777777]">
              Location
            </p>
            <p className="mt-1 font-display text-sm font-bold uppercase tracking-[0.12em] text-[#111111]">
              VJIT, Hyderabad
            </p>
          </div>

          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#777777]">
              Registration Fee
            </p>
            <p className="mt-1 font-display text-sm font-bold uppercase tracking-[0.12em] text-[#111111]">
              ₹299 per participant
            </p>
          </div>

          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#777777]">
              Prize Pool
            </p>
            <p className="mt-1 font-display text-sm font-bold uppercase tracking-[0.12em] text-[#C8102E]">
              ₹25,000 prize pool
            </p>
          </div>

          <div className="lg:text-right">
            <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#777777] mb-1">
              Countdown
            </p>
            <CountdownTimer />
          </div>
        </div>
      </motion.div>
    </section>
  );
}
