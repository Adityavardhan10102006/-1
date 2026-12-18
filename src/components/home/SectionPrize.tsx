"use client";

import React from "react";
import { motion } from "framer-motion";
import { EVENT_CONFIG } from "@/config/event";
import { SpotlightCard } from "@/components/ui/spotlight-card";

const PRIZE_PERKS = [
  {
    code: "01",
    title: "Certificates",
    desc: "Certificates for every participant.",
  },
  {
    code: "02",
    title: "Networking",
    desc: "Networking opportunities across colleges.",
  },
  {
    code: "03",
    title: "Industry Panels",
    desc: "Interaction with invited speakers and panellists.",
  },
  {
    code: "04",
    title: "Executive Edge",
    desc: "Practical business decision-making experience.",
  },
];

export function SectionPrize() {
  return (
    <section
      id="prizes"
      className="bg-[#FFFFFF] py-24 sm:py-36 border-b border-[#E5E5E5] relative overflow-hidden"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-4">
            <span className="text-xs font-mono font-bold uppercase tracking-[0.24em] text-[#C8102E]">
              05 — PRIZES AND OPPORTUNITIES
            </span>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-8 space-y-8"
          >
            <p className="text-xs font-semibold uppercase tracking-[0.26em] text-[#777777]">
              PRIZE POOL
            </p>
            <div className="font-display text-6xl sm:text-7xl lg:text-8xl font-bold leading-none tracking-[-0.035em] text-[#111111]">
              {EVENT_CONFIG.prizePool.amountDisplay}
              <span className="text-[#C8102E]">.</span>
            </div>

            <p className="text-sm text-[#777777]">
              {EVENT_CONFIG.prizePool.note}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 border-t border-[#E5E5E5] pt-8">
              {PRIZE_PERKS.map((perk) => (
                <SpotlightCard
                  key={perk.code}
                  className="bg-[#F7F7F7] p-5 space-y-2"
                >
                  <span className="font-mono text-[10px] font-bold text-[#C8102E]">
                    {perk.code}
                  </span>
                  <p className="font-display text-sm font-bold text-[#111111]">
                    {perk.title}
                  </p>
                  <p className="text-xs leading-relaxed text-[#777777]">
                    {perk.desc}
                  </p>
                </SpotlightCard>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
