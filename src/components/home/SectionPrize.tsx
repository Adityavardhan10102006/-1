"use client";

import React from "react";
import { motion } from "framer-motion";
import { EVENT_CONFIG } from "@/config/event";

export function SectionPrize() {
  return (
    <section
      id="prizes"
      className="bg-[#FFFFFF] py-24 sm:py-36 border-b border-[#E5E5E5]"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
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
            <div className="font-display text-[4.25rem] sm:text-[7rem] lg:text-[9rem] font-bold leading-none tracking-[-0.04em] text-[#111111]">
              {EVENT_CONFIG.prizePool.amountDisplay}
              <span className="text-[#C8102E]">.</span>
            </div>

            <p className="text-sm text-[#777777]">
              {EVENT_CONFIG.prizePool.note}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 border-t border-[#E5E5E5] pt-8 text-sm font-medium text-[#111111]">
              <p>Certificates for every participant.</p>
              <p>Networking opportunities.</p>
              <p>Interaction with invited speakers and panellists.</p>
              <p>Practical business decision-making experience.</p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
