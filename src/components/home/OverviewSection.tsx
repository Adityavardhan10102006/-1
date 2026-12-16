"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  Activity,
  Award,
  Building2,
  CalendarDays,
  Trophy,
  Users,
} from "lucide-react";
import { AnimatedCounter } from "@/components/AnimatedCounter";

const HIGHLIGHTS = [
  {
    icon: Activity,
    value: 6,
    suffix: "",
    label: "Live Simulation Rounds",
    description: "Six high-stakes market cycles with real-time leaderboard shifts.",
  },
  {
    icon: Building2,
    value: 50,
    suffix: "+",
    label: "Competing Teams Target",
    description: "Inter-college corporate teams battling for market leadership.",
  },
  {
    icon: Users,
    value: 4,
    suffix: "",
    label: "Members Per Team",
    description: "Form an executive board of four strategists from your campus.",
  },
  {
    icon: Trophy,
    value: 25000,
    prefix: "₹",
    suffix: "",
    label: "Prize Pool",
    description: "Rewarding sharp corporate strategy, resilience, and execution.",
  },
  {
    icon: Award,
    value: 100,
    suffix: "%",
    label: "Certificates for Every Participant",
    description: "Official participation recognition for every competing student.",
  },
  {
    icon: CalendarDays,
    value: 2,
    suffix: " Days",
    label: "Days of Business Competition",
    description: "Two immersive days of strategy, speaker sessions, and networking.",
  },
];

export function OverviewSection() {
  return (
    <section
      id="overview"
      className="relative border-t border-white/10 bg-[#0b0b0d] py-24 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="max-w-3xl space-y-5"
        >
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#C8102E]">
            The Executive Arena
          </p>
          <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-white">
            THIS IS NOT JUST ANOTHER COLLEGE EVENT.
          </h2>
          <p className="text-base sm:text-lg leading-relaxed text-zinc-400">
            THE C-SUITE is a two-day inter-college business simulation where
            participants operate virtual companies in a shared market. Each team
            makes strategic business decisions using simulation software developed
            by GWD Community—experiencing firsthand how real businesses operate,
            compete, and adapt under pressure.
          </p>
        </motion.div>

        <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {HIGHLIGHTS.map((item, index) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5, delay: index * 0.06 }}
                className="group relative rounded-2xl border border-white/10 bg-[#151515]/80 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#C8102E]/45 hover:bg-[#19191d]"
              >
                <div className="flex items-center justify-between">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-zinc-200 transition-colors group-hover:border-[#C8102E]/40 group-hover:bg-[#C8102E]/15 group-hover:text-[#C8102E]">
                    <Icon className="h-5 w-5" />
                  </div>
                  <span className="text-[11px] font-mono text-zinc-600">
                    0{index + 1}
                  </span>
                </div>

                <div className="mt-6">
                  <div className="font-display text-3xl sm:text-4xl font-bold text-white">
                    <AnimatedCounter
                      target={item.value}
                      prefix={item.prefix}
                      suffix={item.suffix}
                    />
                  </div>
                  <h3 className="mt-2 font-display text-base font-semibold text-zinc-100">
                    {item.label}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-zinc-400">
                    {item.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
