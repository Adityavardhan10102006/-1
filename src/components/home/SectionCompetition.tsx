"use client";

import React from "react";
import { motion } from "framer-motion";
import { AnimatedCounter } from "@/components/AnimatedCounter";
import { SpotlightCard } from "@/components/ui/spotlight-card";

const JOURNEY_STEPS = [
  {
    step: "01",
    title: "Enter the Shared Market",
    desc: "Teams operate virtual companies competing simultaneously in one shared virtual business market.",
  },
  {
    step: "02",
    title: "Submit Strategic Calls",
    desc: "Manage production and pricing, allocate resources, invest in research and marketing, and decide on loans.",
  },
  {
    step: "03",
    title: "Six Live Simulation Rounds",
    desc: "Compete across six live simulation rounds where rival teams' decisions directly impact market share.",
  },
  {
    step: "04",
    title: "Live Round Results",
    desc: "Performance reports and market shifts are displayed after each round so teams can adapt fast.",
  },
];

const STATS = [
  { value: 6, suffix: "", label: "Live Simulation Rounds" },
  { value: 4, suffix: "", label: "Participants Per Team" },
  { value: 50, suffix: "+", label: "Target Competing Teams" },
  { value: 2, suffix: "", label: "Days of Competition" },
];

export function SectionCompetition() {
  return (
    <section className="bg-[#FFFFFF] py-24 sm:py-32 border-b border-[#E5E5E5]">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 space-y-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-end pb-10 border-b border-[#E5E5E5]">
          <div className="lg:col-span-4">
            <span className="text-xs font-mono font-bold uppercase tracking-[0.24em] text-[#C8102E]">
              03 — HOW THE SIMULATION WORKS
            </span>
          </div>
          <div className="lg:col-span-8">
            <h2 className="font-display text-4xl sm:text-5xl font-bold uppercase tracking-[-0.03em] text-[#111111]">
              SIX LIVE ROUNDS. ONE SHARED MARKET.
            </h2>
          </div>
        </div>

        {/* Visual Simulation Journey Diagram */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {JOURNEY_STEPS.map((item, idx) => (
            <motion.div
              key={item.step}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.45, delay: idx * 0.08 }}
            >
              <SpotlightCard className="bg-[#F7F7F7] p-6 h-full space-y-3">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs font-bold text-[#C8102E]">
                    STEP {item.step}
                  </span>
                  <span className="h-1.5 w-1.5 rounded-full bg-[#C8102E]" />
                </div>
                <h3 className="font-display text-lg font-bold text-[#111111]">
                  {item.title}
                </h3>
                <p className="text-sm leading-relaxed text-[#777777]">
                  {item.desc}
                </p>
              </SpotlightCard>
            </motion.div>
          ))}
        </div>

        {/* Stat Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 border-t border-l border-[#E5E5E5]">
          {STATS.map((stat, idx) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.45, delay: idx * 0.08 }}
              className="border-r border-b border-[#E5E5E5] p-8 sm:p-10 bg-[#FFFFFF] hover:bg-[#FAFAFA] transition-colors"
            >
              <div className="font-display text-5xl sm:text-6xl font-bold tracking-tight text-[#C8102E]">
                <AnimatedCounter target={stat.value} suffix={stat.suffix} />
              </div>
              <p className="mt-3 text-xs sm:text-sm font-semibold uppercase tracking-[0.16em] text-[#111111]">
                {stat.label}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
