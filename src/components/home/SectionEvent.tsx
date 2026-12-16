"use client";

import React from "react";
import { motion } from "framer-motion";
import { EVENT_CONFIG } from "@/config/event";

export function SectionEvent() {
  return (
    <section
      id="about"
      className="bg-[#FFFFFF] py-24 sm:py-32 border-b border-[#E5E5E5]"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-4">
            <span className="text-xs font-mono font-bold uppercase tracking-[0.24em] text-[#C8102E]">
              01 — ABOUT THE EVENT
            </span>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-8 space-y-8"
          >
            <h2 className="font-display text-4xl sm:text-6xl font-bold uppercase tracking-[-0.03em] leading-[0.98] text-[#111111]">
              BUSINESS IS A GAME OF DECISIONS.
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 border-t border-[#E5E5E5] pt-8 text-base leading-relaxed text-[#777777]">
              <p>
                THE C-SUITE is a two-day inter-college business simulation where
                teams of four operate virtual companies in a shared virtual
                business market.
              </p>
              <p>
                Open to students from 1st to 4th year, including BBA and MBA
                colleges, the event brings together {EVENT_CONFIG.targetScale} and{" "}
                {EVENT_CONFIG.guestSpeakers} at {EVENT_CONFIG.venue}.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 border-t border-[#E5E5E5] pt-8">
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#777777]">
                  Venue
                </p>
                <p className="mt-1 font-display text-sm font-bold text-[#111111]">
                  {EVENT_CONFIG.venue}
                </p>
              </div>
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#777777]">
                  Eligibility
                </p>
                <p className="mt-1 font-display text-sm font-bold text-[#111111]">
                  1st–4th Year, BBA &amp; MBA
                </p>
              </div>
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#777777]">
                  Certificates
                </p>
                <p className="mt-1 font-display text-sm font-bold text-[#111111]">
                  Every Participant
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
