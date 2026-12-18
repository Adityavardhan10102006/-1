"use client";

import React, { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { AnimatedCounter } from "@/components/AnimatedCounter";
import { SpotlightCard } from "@/components/ui/spotlight-card";
import { cn } from "@/lib/utils";

type MarketScenario = "steady" | "price-war" | "rd-breakthrough" | "boom";

const SCENARIOS: {
  id: MarketScenario;
  label: string;
  commentary: string;
  userHeight: number;
  userRank: number;
}[] = [
  {
    id: "steady",
    label: "Live Market",
    commentary:
      "Every light in the hall is a company, as tall as it is worth. Yours is the red one.",
    userHeight: 68,
    userRank: 12,
  },
  {
    id: "price-war",
    label: "Raise Price (Rivals Cut)",
    commentary:
      "You raise your price and three rivals cut theirs. Margin rises, but volume shifts fast.",
    userHeight: 54,
    userRank: 19,
  },
  {
    id: "rd-breakthrough",
    label: "R&D Breakthrough",
    commentary:
      "Early research investment pays off — your product outscores rivals and valuation surges.",
    userHeight: 92,
    userRank: 2,
  },
  {
    id: "boom",
    label: "Demand Surge",
    commentary:
      "Market demand spikes across the auditorium — well-stocked teams capture the upside.",
    userHeight: 82,
    userRank: 5,
  },
];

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
  const [scenario, setScenario] = useState<MarketScenario>("steady");
  const activeScenario =
    SCENARIOS.find((s) => s.id === scenario) ?? SCENARIOS[0];

  const pillars = useMemo(() => {
    const userIdx = 24;
    return Array.from({ length: 48 }, (_, idx) => {
      const isUser = idx === userIdx;
      const base = 24 + ((idx * 17) % 58);
      const delta =
        scenario === "price-war"
          ? idx % 4 === 0
            ? 14
            : -6
          : scenario === "rd-breakthrough"
            ? -8
            : scenario === "boom"
              ? 12
              : 0;
      const height = isUser
        ? activeScenario.userHeight
        : Math.max(16, Math.min(88, base + delta));

      return { idx, isUser, height };
    });
  }, [scenario, activeScenario.userHeight]);

  return (
    <section
      id="market"
      className="bg-[#09090B] text-white py-24 sm:py-32 border-b border-white/10"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 space-y-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end pb-10 border-b border-white/10">
          <div className="lg:col-span-4 space-y-2">
            <span className="text-xs font-mono font-bold uppercase tracking-[0.24em] text-[#C8102E]">
              02 — 50+ COMPANIES MOVE AT ONCE
            </span>
            <p className="text-xs font-mono uppercase tracking-[0.18em] text-white/50">
              Interactive Auditorium Valuation Skyline
            </p>
          </div>
          <div className="lg:col-span-8 space-y-3">
            <h2 className="font-display text-4xl sm:text-5xl font-bold uppercase tracking-[-0.03em] text-white">
              THEN 50+ COMPANIES MOVE AT ONCE.
            </h2>
            <p className="text-sm sm:text-base text-white/70 max-w-2xl">
              {activeScenario.commentary}
            </p>
          </div>
        </div>

        {/* Interactive 50-Company Light-Pillar Skyline */}
        <SpotlightCard
          variant="dark"
          className="rounded-2xl border-white/15 bg-[#111115] p-6 sm:p-8 space-y-6"
        >
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap gap-2">
              {SCENARIOS.map((s) => (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => setScenario(s.id)}
                  className={cn(
                    "rounded-full px-4 py-1.5 text-[11px] font-mono font-semibold uppercase tracking-wider transition-all border",
                    scenario === s.id
                      ? "border-[#C8102E] bg-[#C8102E] text-white shadow-[0_0_20px_rgba(200,16,46,0.4)]"
                      : "border-white/15 bg-white/5 text-white/70 hover:text-white hover:border-white/30"
                  )}
                >
                  {s.label}
                </button>
              ))}
            </div>

            <div className="font-mono text-xs text-white/75">
              Your Company Pillar:{" "}
              <span className="text-[#C8102E] font-bold">
                Rank #{activeScenario.userRank} of 50+
              </span>
            </div>
          </div>

          {/* 48 Light Pillars */}
          <div className="relative h-52 sm:h-60 w-full flex items-end justify-between gap-1 sm:gap-1.5 border-b border-white/15 pt-8 pb-1 overflow-hidden">
            {pillars.map((p) => (
              <motion.div
                key={p.idx}
                animate={{ height: `${p.height}%` }}
                transition={{ type: "spring", stiffness: 120, damping: 16 }}
                className={cn(
                  "flex-1 rounded-t-sm transition-colors",
                  p.isUser
                    ? "bg-[#C8102E] shadow-[0_0_24px_rgba(200,16,46,0.85)] ring-1 ring-white/50"
                    : "bg-white/25 hover:bg-white/55"
                )}
                title={
                  p.isUser
                    ? `Your Company (Rank #${activeScenario.userRank})`
                    : `Rival Team #${p.idx + 1}`
                }
              />
            ))}
          </div>

          <div className="flex items-center justify-between text-[11px] font-mono uppercase tracking-wider text-white/50">
            <span>White Pillars: 49 Rival Teams</span>
            <span className="text-[#C8102E] font-bold">
              Red Pillar: Your Company
            </span>
          </div>
        </SpotlightCard>

        {/* 4-Step Simulation Journey */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {JOURNEY_STEPS.map((item, idx) => (
            <motion.div
              key={item.step}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.45, delay: idx * 0.08 }}
            >
              <SpotlightCard variant="dark" className="rounded-xl p-6 h-full space-y-3">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs font-bold text-[#C8102E]">
                    STEP {item.step}
                  </span>
                  <span className="h-1.5 w-1.5 rounded-full bg-[#C8102E]" />
                </div>
                <h3 className="font-display text-lg font-bold text-white">
                  {item.title}
                </h3>
                <p className="text-sm leading-relaxed text-white/65">
                  {item.desc}
                </p>
              </SpotlightCard>
            </motion.div>
          ))}
        </div>

        {/* Stat Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 border-t border-l border-white/10">
          {STATS.map((stat, idx) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.45, delay: idx * 0.08 }}
              className="border-r border-b border-white/10 p-8 sm:p-10 bg-[#0E0E12] hover:bg-[#14141A] transition-colors"
            >
              <div className="font-display text-5xl sm:text-6xl font-bold tracking-tight text-[#C8102E]">
                <AnimatedCounter target={stat.value} suffix={stat.suffix} />
              </div>
              <p className="mt-3 text-xs sm:text-sm font-semibold uppercase tracking-[0.16em] text-white">
                {stat.label}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
