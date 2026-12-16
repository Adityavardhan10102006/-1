"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  Tag,
  Factory,
  Megaphone,
  FlaskConical,
  Landmark,
  BarChart3,
} from "lucide-react";
import { cn } from "@/lib/utils";

const DECISION_AREAS = [
  {
    id: "pricing",
    number: "01",
    title: "PRICING",
    subtitle: "Market Positioning & Margin",
    description: "Decide how your products compete in the market.",
    icon: Tag,
    metrics: [
      { label: "Price Elasticity Impact", value: "High" },
      { label: "Target Gross Margin", value: "34% – 48%" },
      { label: "Competitive Lever", value: "Demand & Revenue" },
    ],
  },
  {
    id: "production",
    number: "02",
    title: "PRODUCTION",
    subtitle: "Supply & Capacity Control",
    description: "Manage production and resources.",
    icon: Factory,
    metrics: [
      { label: "Plant Utilization", value: "Optimal 85%" },
      { label: "Inventory Risk", value: "Stockout vs Holding" },
      { label: "Competitive Lever", value: "Unit Cost & Supply" },
    ],
  },
  {
    id: "marketing",
    number: "03",
    title: "MARKETING",
    subtitle: "Brand & Customer Acquisition",
    description: "Make strategic marketing investments.",
    icon: Megaphone,
    metrics: [
      { label: "Market Share Capture", value: "Direct Lift" },
      { label: "Channel Allocation", value: "ROI Driven" },
      { label: "Competitive Lever", value: "Brand Demand" },
    ],
  },
  {
    id: "research",
    number: "04",
    title: "RESEARCH",
    subtitle: "Innovation & Development",
    description: "Invest in business development.",
    icon: FlaskConical,
    metrics: [
      { label: "Product Quality Edge", value: "+18% Value" },
      { label: "Horizon", value: "Multi-Round Compounding" },
      { label: "Competitive Lever", value: "Long-Term Moat" },
    ],
  },
  {
    id: "finance",
    number: "05",
    title: "FINANCE",
    subtitle: "Capital Structure & Liquidity",
    description: "Manage loans and financial decisions.",
    icon: Landmark,
    metrics: [
      { label: "Debt-to-Equity Balance", value: "Controlled" },
      { label: "Cashflow Buffer", value: "Solvency Guard" },
      { label: "Competitive Lever", value: "Capital Efficiency" },
    ],
  },
];

export function SimulationSection() {
  const [activeId, setActiveId] = useState(DECISION_AREAS[0].id);
  const activeArea =
    DECISION_AREAS.find((d) => d.id === activeId) ?? DECISION_AREAS[0];
  const ActiveIcon = activeArea.icon;

  return (
    <section
      id="simulation"
      className="relative border-t border-white/10 bg-[#090909] py-24 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-6"
        >
          <div className="max-w-2xl space-y-4">
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#C8102E]">
              Simulation Mechanics
            </p>
            <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-white">
              RUN A COMPANY. OWN THE MARKET.
            </h2>
          </div>
          <p className="max-w-md text-sm sm:text-base text-zinc-400">
            Teams compete across <span className="text-white font-semibold">six live rounds</span>,
            submitting executive decisions and observing real-time market results
            after every round.
          </p>
        </motion.div>

        <div className="mt-14 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* 5 Interactive Decision Levers */}
          <div className="lg:col-span-7 space-y-3">
            {DECISION_AREAS.map((area) => {
              const Icon = area.icon;
              const isActive = area.id === activeId;
              return (
                <button
                  key={area.id}
                  type="button"
                  onClick={() => setActiveId(area.id)}
                  className={cn(
                    "w-full text-left rounded-2xl border p-5 transition-all duration-200 flex items-start gap-4",
                    isActive
                      ? "border-[#C8102E]/60 bg-[#151518] shadow-[0_0_28px_rgba(200,16,46,0.14)]"
                      : "border-white/10 bg-[#121214]/70 hover:border-white/25 hover:bg-[#151518]"
                  )}
                >
                  <div
                    className={cn(
                      "flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border transition-colors",
                      isActive
                        ? "border-[#C8102E]/50 bg-[#C8102E]/20 text-[#C8102E]"
                        : "border-white/10 bg-white/[0.03] text-zinc-400"
                    )}
                  >
                    <Icon className="h-5 w-5" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-display text-base sm:text-lg font-bold tracking-wide text-white">
                        {area.number}. {area.title}
                      </span>
                      <span className="text-[11px] uppercase tracking-[0.16em] text-zinc-500 hidden sm:inline">
                        {area.subtitle}
                      </span>
                    </div>
                    <p className="mt-1 text-sm text-zinc-400">
                      {area.description}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Live Executive Console Preview */}
          <div className="lg:col-span-5">
            <div className="glass-panel rounded-3xl p-6 sm:p-7 sticky top-24">
              <div className="flex items-center justify-between border-b border-white/10 pb-4">
                <div className="flex items-center gap-2.5">
                  <BarChart3 className="h-4 w-4 text-[#C8102E]" />
                  <span className="text-xs font-semibold uppercase tracking-[0.18em] text-zinc-300">
                    GWD Simulation Engine
                  </span>
                </div>
                <span className="text-xs font-mono text-zinc-500">
                  ROUND 01 / 06
                </span>
              </div>

              <div className="mt-6 flex items-center gap-4">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#C8102E]/15 border border-[#C8102E]/40 text-[#C8102E]">
                  <ActiveIcon className="h-7 w-7" />
                </div>
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#C8102E]">
                    Decision Module {activeArea.number}
                  </p>
                  <h3 className="font-display text-2xl font-bold text-white">
                    {activeArea.title}
                  </h3>
                </div>
              </div>

              <p className="mt-4 text-sm leading-relaxed text-zinc-300">
                {activeArea.description} Balance short-term quarterly results
                against long-term market dominance as competing teams react in
                real time.
              </p>

              <div className="mt-6 space-y-3">
                {activeArea.metrics.map((m) => (
                  <div
                    key={m.label}
                    className="flex items-center justify-between rounded-xl border border-white/10 bg-[#090909]/70 px-4 py-3"
                  >
                    <span className="text-xs text-zinc-400">{m.label}</span>
                    <span className="font-display text-sm font-semibold text-white">
                      {m.value}
                    </span>
                  </div>
                ))}
              </div>

              <div className="mt-6 rounded-xl border border-white/10 bg-white/[0.03] p-4 text-xs text-zinc-400">
                After each of the <span className="text-white font-medium">6 live rounds</span>,
                teams review market share, revenue, and profitability reports
                before locking in their next quarter&apos;s strategy.
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
