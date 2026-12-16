"use client";

import React from "react";
import { motion } from "framer-motion";
import { Calendar, CheckCircle2 } from "lucide-react";

const SCHEDULE_DAYS = [
  {
    day: "DAY 01",
    date: "6 JANUARY 2027",
    theme: "Market Launch & Opening Rounds",
    items: [
      "Opening ceremony with dignitaries.",
      "Introduction to the event and rules.",
      "Software demonstration.",
      "First three to four live rounds.",
    ],
  },
  {
    day: "DAY 02",
    date: "7 JANUARY 2027",
    theme: "Final Rounds, Industry Insights & Awards",
    items: [
      "Final live rounds.",
      "Guest speaker talks.",
      "Panel discussion.",
      "Networking with guests.",
      "Closing ceremony.",
      "Results and prize distribution.",
    ],
  },
];

export function ScheduleSection() {
  return (
    <section
      id="schedule"
      className="relative border-t border-white/10 bg-[#0c0c0e] py-24 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="max-w-2xl space-y-4"
        >
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#C8102E]">
            Event Timeline
          </p>
          <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-white">
            TWO DAYS OF HIGH-STAKES STRATEGY.
          </h2>
        </motion.div>

        {/* Horizontal on desktop (2-column progression), vertical on mobile */}
        <div className="mt-14 relative">
          {/* Desktop horizontal connector line */}
          <div className="hidden lg:block absolute top-8 left-0 right-0 h-px bg-gradient-to-r from-[#C8102E]/60 via-white/20 to-[#C8102E]/60" />

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {SCHEDULE_DAYS.map((block, idx) => (
              <motion.div
                key={block.day}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5, delay: idx * 0.12 }}
                className="relative flex flex-col"
              >
                {/* Timeline node */}
                <div className="flex items-center gap-3 mb-6">
                  <div className="relative z-10 flex h-16 w-16 items-center justify-center rounded-2xl border border-[#C8102E]/50 bg-[#151518] shadow-[0_0_24px_rgba(200,16,46,0.2)]">
                    <Calendar className="h-6 w-6 text-[#C8102E]" />
                  </div>
                  <div>
                    <p className="font-display text-xs font-bold uppercase tracking-[0.22em] text-[#C8102E]">
                      {block.day} — {block.date}
                    </p>
                    <h3 className="font-display text-xl font-bold text-white mt-0.5">
                      {block.theme}
                    </h3>
                  </div>
                </div>

                {/* Vertical mobile line + card */}
                <div className="relative pl-6 lg:pl-0 border-l border-white/15 lg:border-l-0 ml-8 lg:ml-0">
                  <div className="rounded-3xl border border-white/10 bg-[#151515]/85 p-6 sm:p-8 space-y-4">
                    {block.items.map((item) => (
                      <div key={item} className="flex items-start gap-3">
                        <CheckCircle2 className="h-5 w-5 shrink-0 text-[#C8102E] mt-0.5" />
                        <p className="text-sm sm:text-base text-zinc-200">{item}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
