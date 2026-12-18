"use client";

import React from "react";
import { motion } from "framer-motion";
import { SpotlightCard } from "@/components/ui/spotlight-card";

const DAYS = [
  {
    day: "DAY 1 — 6 JANUARY 2027",
    subtitle: "Launch & Initial Simulation Rounds",
    events: [
      "Opening ceremony.",
      "Introduction to the competition and rules.",
      "Software demonstration.",
      "Initial live simulation rounds.",
    ],
  },
  {
    day: "DAY 2 — 7 JANUARY 2027",
    subtitle: "Final Rounds, Speakers & Awards",
    events: [
      "Remaining simulation rounds.",
      "Guest talks.",
      "Panel discussion.",
      "Networking.",
      "Closing ceremony.",
      "Results and prize distribution.",
    ],
  },
];

export function SectionSchedule() {
  return (
    <section
      id="schedule"
      className="bg-[#09090B] text-white py-24 sm:py-32 border-b border-white/10"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-end pb-14 border-b border-white/10">
          <div className="lg:col-span-4">
            <span className="text-xs font-mono font-bold uppercase tracking-[0.24em] text-[#C8102E]">
              04 — TWO DAYS AT THE TABLE
            </span>
          </div>
          <div className="lg:col-span-8">
            <h2 className="font-display text-4xl sm:text-6xl font-bold uppercase tracking-[-0.03em] leading-[0.98] text-white">
              TWO DAYS AT THE TABLE.
            </h2>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 pt-14">
          {DAYS.map((block, idx) => (
            <motion.div
              key={block.day}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.45, delay: idx * 0.1 }}
            >
              <SpotlightCard variant="dark" className="rounded-2xl p-8 sm:p-10 h-full">
                <div className="border-b border-white/10 pb-6">
                  <p className="font-mono text-xs font-bold uppercase tracking-[0.22em] text-[#C8102E]">
                    {block.day}
                  </p>
                  <h3 className="mt-2 font-display text-2xl font-bold text-white">
                    {block.subtitle}
                  </h3>
                </div>

                <ol className="divide-y divide-white/10 mt-2">
                  {block.events.map((item, i) => (
                    <li
                      key={item}
                      className="py-4 flex items-baseline gap-5 text-sm sm:text-base text-white/85 group"
                    >
                      <span className="font-mono text-xs font-bold text-[#C8102E] transition-transform group-hover:translate-x-0.5">
                        0{i + 1}
                      </span>
                      <span className="group-hover:text-white transition-colors">
                        {item}
                      </span>
                    </li>
                  ))}
                </ol>
              </SpotlightCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
