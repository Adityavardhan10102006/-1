"use client";

import React from "react";
import { motion } from "framer-motion";
import { EVENT_CONFIG } from "@/config/event";
import { SpotlightCard } from "@/components/ui/spotlight-card";

const KEY_PILLARS = [
  {
    label: "Venue",
    value: EVENT_CONFIG.venue,
    note: "Vidya Jyothi Institute of Technology, Hyderabad",
  },
  {
    label: "Eligibility",
    value: "1st–4th Year, BBA & MBA",
    note: "Inter-college teams of 4 participants",
  },
  {
    label: "Target Scale",
    value: "50+ Teams • ~200 Students",
    note: "10–12 invited industry speakers & panellists",
  },
  {
    label: "Certificates",
    value: "Every Participant",
    note: "Official GWD Community participation certification",
  },
];

export function SectionEvent() {
  return (
    <section
      id="about"
      className="bg-[#FFFFFF] py-24 sm:py-32 border-b border-[#E5E5E5]"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-4 space-y-3">
            <span className="text-xs font-mono font-bold uppercase tracking-[0.24em] text-[#C8102E]">
              01 — ABOUT THE EVENT
            </span>
            <p className="text-xs uppercase tracking-[0.18em] text-[#777777]">
              Two Days • Shared Virtual Market
            </p>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-8 space-y-10"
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

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              {KEY_PILLARS.map((pillar) => (
                <SpotlightCard
                  key={pillar.label}
                  className="bg-[#F7F7F7] p-6 space-y-1.5"
                >
                  <p className="text-[10px] font-mono font-bold uppercase tracking-[0.22em] text-[#C8102E]">
                    {pillar.label}
                  </p>
                  <p className="font-display text-lg font-bold text-[#111111]">
                    {pillar.value}
                  </p>
                  <p className="text-xs text-[#777777]">{pillar.note}</p>
                </SpotlightCard>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
