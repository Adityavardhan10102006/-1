"use client";

import React, { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { SlidersHorizontal, Box } from "lucide-react";
import { cn } from "@/lib/utils";
import { Boardroom3D } from "@/components/home/Boardroom3D";
import { SpotlightCard } from "@/components/ui/spotlight-card";

const CHAIR_DECISIONS = [
  {
    id: 1,
    num: "01",
    name: "Production",
    question: "How many do you make?",
    detail:
      "Plan your production volume and allocate operational resources carefully. Over-producing ties up capital; under-producing leaves demand unfulfilled.",
  },
  {
    id: 2,
    num: "02",
    name: "Pricing",
    question: "What do you charge?",
    detail:
      "Set competitive prices in a shared virtual market where rival corporations react every round. Balance unit margin with customer demand.",
  },
  {
    id: 3,
    num: "03",
    name: "Loans",
    question: "How much do you borrow?",
    detail:
      "Make financial decisions including corporate loans and liquidity management to fund expansion without jeopardising solvency.",
  },
  {
    id: 4,
    num: "04",
    name: "Research",
    question: "Where do you invest?",
    detail:
      "Invest in research to elevate product competitiveness and build a lasting strategic edge across the simulation.",
  },
  {
    id: 5,
    num: "05",
    name: "Marketing",
    question: "How do you grow?",
    detail:
      "Deploy strategic marketing budgets to win customer mindshare and expand market share against competing teams.",
  },
];

export function SectionExperience() {
  const [activeId, setActiveId] = useState(1);
  const [panelMode, setPanelMode] = useState<"boardroom" | "simulator">(
    "boardroom"
  );

  // Live Strategy Sandbox state
  const [production, setProduction] = useState(1200);
  const [price, setPrice] = useState(420);
  const [loan, setLoan] = useState(150000);
  const [research, setResearch] = useState(65000);
  const [marketing, setMarketing] = useState(80000);

  const simMetrics = useMemo(() => {
    const demandIndex =
      Math.max(0.25, 1.45 - (price - 250) / 550) *
      (1 + research / 260000 + marketing / 220000);
    const unitsSold = Math.min(production, Math.round(900 * demandIndex));
    const revenue = unitsSold * price;
    const unitCost = Math.max(120, 215 - research / 2400);
    const productionCost = production * unitCost;
    const interest = Math.round(loan * 0.08);
    const netProfit =
      revenue - productionCost - research - marketing - interest;
    const marginPct = revenue > 0 ? Math.round((netProfit / revenue) * 100) : 0;
    const marketShare = Math.min(
      34,
      Math.max(4, Math.round((unitsSold / 2200) * 24))
    );
    const solvency =
      loan > 350000 && netProfit < 0
        ? "High Leverage Risk"
        : netProfit >= 0
          ? "Healthy Liquidity"
          : "Cash Burn Alert";

    return {
      unitsSold,
      revenue,
      netProfit,
      marginPct,
      marketShare,
      solvency,
    };
  }, [production, price, loan, research, marketing]);

  const current =
    CHAIR_DECISIONS.find((d) => d.id === activeId) ?? CHAIR_DECISIONS[0];

  return (
    <section
      id="experience"
      className="bg-[#F7F7F7] py-24 sm:py-32 border-b border-[#E5E5E5]"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-end pb-14 border-b border-[#E5E5E5]">
          <div className="lg:col-span-4 space-y-2">
            <span className="text-xs font-mono font-bold uppercase tracking-[0.24em] text-[#C8102E]">
              02 — THE C-SUITE EXPERIENCE
            </span>
            <p className="text-xs uppercase tracking-[0.18em] text-[#777777]">
              Interconnected Business Decision Areas
            </p>
          </div>
          <div className="lg:col-span-8 space-y-3">
            <motion.h2
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.55 }}
              className="font-display text-4xl sm:text-6xl font-bold uppercase tracking-[-0.03em] leading-[0.98] text-[#111111]"
            >
              FIVE CHAIRS. FIVE CALLS.
            </motion.h2>
            <p className="max-w-2xl text-sm sm:text-base text-[#777777]">
              Participants make interconnected business decisions across five
              core areas in a shared virtual market—every call shifts your
              company&apos;s trajectory.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 pt-12 items-start">
          {/* 5 Interactive Decision Panels */}
          <div className="lg:col-span-6 divide-y divide-[#E5E5E5] border-b border-[#E5E5E5]">
            {CHAIR_DECISIONS.map((item) => {
              const isSelected = item.id === activeId;
              return (
                <button
                  key={item.num}
                  type="button"
                  onClick={() => {
                    setActiveId(item.id);
                    setPanelMode("boardroom");
                  }}
                  className={cn(
                    "w-full py-5 px-3 -mx-3 flex items-center justify-between text-left transition-all",
                    isSelected
                      ? "bg-[#FFFFFF] text-[#111111] shadow-[inset_3px_0_0_#C8102E]"
                      : "text-[#777777] hover:text-[#111111] hover:bg-[#FFFFFF]/60"
                  )}
                >
                  <div className="flex items-baseline gap-5">
                    <span
                      className={cn(
                        "font-mono text-xs font-bold tracking-widest transition-colors",
                        isSelected ? "text-[#C8102E]" : "text-[#777777]"
                      )}
                    >
                      {item.num}
                    </span>
                    <div>
                      <span className="font-display text-2xl sm:text-3xl font-bold tracking-tight block">
                        {item.name}
                      </span>
                      <span className="text-xs text-[#777777]">
                        {item.question}
                      </span>
                    </div>
                  </div>
                  <span
                    className={cn(
                      "text-[10px] font-mono font-bold uppercase tracking-widest px-2.5 py-1 border",
                      isSelected
                        ? "border-[#C8102E] text-[#C8102E] bg-[#FFFFFF]"
                        : "border-transparent text-[#777777]"
                    )}
                  >
                    {isSelected ? "Active" : "Inspect"}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Interactive 3D Boardroom + Live Strategy Sandbox */}
          <div className="lg:col-span-6">
            <SpotlightCard className="p-6 sm:p-8 space-y-6">
              {/* Mode Switcher */}
              <div className="flex items-center justify-between border-b border-[#E5E5E5] pb-4 gap-3 flex-wrap">
                <span className="font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-[#C8102E]">
                  {panelMode === "boardroom"
                    ? `CHAIR ${current.num} — ${current.name}`
                    : "LIVE STRATEGY SANDBOX"}
                </span>

                <div className="inline-flex border border-[#E5E5E5] bg-[#F7F7F7] p-0.5">
                  <button
                    type="button"
                    onClick={() => setPanelMode("boardroom")}
                    className={cn(
                      "inline-flex items-center gap-1.5 px-3 py-1.5 text-[10px] font-mono font-bold uppercase tracking-wider transition-colors",
                      panelMode === "boardroom"
                        ? "bg-[#111111] text-white"
                        : "text-[#777777] hover:text-[#111111]"
                    )}
                  >
                    <Box className="h-3 w-3" />
                    3D Table
                  </button>
                  <button
                    type="button"
                    onClick={() => setPanelMode("simulator")}
                    className={cn(
                      "inline-flex items-center gap-1.5 px-3 py-1.5 text-[10px] font-mono font-bold uppercase tracking-wider transition-colors",
                      panelMode === "simulator"
                        ? "bg-[#C8102E] text-white"
                        : "text-[#777777] hover:text-[#111111]"
                    )}
                  >
                    <SlidersHorizontal className="h-3 w-3" />
                    Try a Round
                  </button>
                </div>
              </div>

              {panelMode === "boardroom" ? (
                <>
                  <Boardroom3D
                    activeChair={activeId}
                    onSelectChair={(id) => setActiveId(id)}
                  />
                  <div className="border-t border-[#E5E5E5] pt-5 space-y-2">
                    <p className="font-display text-lg font-bold text-[#111111]">
                      {current.question}
                    </p>
                    <p className="text-sm leading-relaxed text-[#777777]">
                      {current.detail}
                    </p>
                  </div>
                </>
              ) : (
                <div className="space-y-5">
                  {/* Live Projected KPIs */}
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                    <div className="border border-[#E5E5E5] bg-[#F7F7F7] p-3">
                      <p className="text-[9px] font-mono uppercase tracking-wider text-[#777777]">
                        Revenue
                      </p>
                      <p className="mt-1 font-display text-base font-bold text-[#111111]">
                        ₹{(simMetrics.revenue / 100000).toFixed(2)}L
                      </p>
                    </div>
                    <div className="border border-[#E5E5E5] bg-[#F7F7F7] p-3">
                      <p className="text-[9px] font-mono uppercase tracking-wider text-[#777777]">
                        Net Profit
                      </p>
                      <p
                        className={cn(
                          "mt-1 font-display text-base font-bold",
                          simMetrics.netProfit >= 0
                            ? "text-emerald-700"
                            : "text-[#C8102E]"
                        )}
                      >
                        {simMetrics.netProfit >= 0 ? "+" : "-"}₹
                        {Math.abs(Math.round(simMetrics.netProfit / 1000))}K
                      </p>
                    </div>
                    <div className="border border-[#E5E5E5] bg-[#F7F7F7] p-3">
                      <p className="text-[9px] font-mono uppercase tracking-wider text-[#777777]">
                        Market Share
                      </p>
                      <p className="mt-1 font-display text-base font-bold text-[#C8102E]">
                        {simMetrics.marketShare}%
                      </p>
                    </div>
                    <div className="border border-[#E5E5E5] bg-[#F7F7F7] p-3">
                      <p className="text-[9px] font-mono uppercase tracking-wider text-[#777777]">
                        Solvency
                      </p>
                      <p className="mt-1 font-mono text-[11px] font-bold text-[#111111]">
                        {simMetrics.solvency}
                      </p>
                    </div>
                  </div>

                  {/* 5 Executive Sliders */}
                  <div className="space-y-3.5 text-xs">
                    <div>
                      <div className="flex justify-between font-mono mb-1">
                        <span className="font-bold text-[#111111]">
                          01. PRODUCTION
                        </span>
                        <span className="text-[#C8102E] font-bold">
                          {production} units
                        </span>
                      </div>
                      <input
                        type="range"
                        min={400}
                        max={2500}
                        step={50}
                        value={production}
                        onChange={(e) => setProduction(Number(e.target.value))}
                        className="w-full accent-[#C8102E] cursor-pointer"
                      />
                    </div>

                    <div>
                      <div className="flex justify-between font-mono mb-1">
                        <span className="font-bold text-[#111111]">
                          02. UNIT PRICE
                        </span>
                        <span className="text-[#C8102E] font-bold">
                          ₹{price}
                        </span>
                      </div>
                      <input
                        type="range"
                        min={250}
                        max={750}
                        step={10}
                        value={price}
                        onChange={(e) => setPrice(Number(e.target.value))}
                        className="w-full accent-[#C8102E] cursor-pointer"
                      />
                    </div>

                    <div>
                      <div className="flex justify-between font-mono mb-1">
                        <span className="font-bold text-[#111111]">
                          03. CORPORATE LOAN
                        </span>
                        <span className="text-[#C8102E] font-bold">
                          ₹{(loan / 1000).toFixed(0)}K
                        </span>
                      </div>
                      <input
                        type="range"
                        min={0}
                        max={500000}
                        step={25000}
                        value={loan}
                        onChange={(e) => setLoan(Number(e.target.value))}
                        className="w-full accent-[#C8102E] cursor-pointer"
                      />
                    </div>

                    <div>
                      <div className="flex justify-between font-mono mb-1">
                        <span className="font-bold text-[#111111]">
                          04. R&amp;D INVESTMENT
                        </span>
                        <span className="text-[#C8102E] font-bold">
                          ₹{(research / 1000).toFixed(0)}K
                        </span>
                      </div>
                      <input
                        type="range"
                        min={0}
                        max={200000}
                        step={5000}
                        value={research}
                        onChange={(e) => setResearch(Number(e.target.value))}
                        className="w-full accent-[#C8102E] cursor-pointer"
                      />
                    </div>

                    <div>
                      <div className="flex justify-between font-mono mb-1">
                        <span className="font-bold text-[#111111]">
                          05. MARKETING BUDGET
                        </span>
                        <span className="text-[#C8102E] font-bold">
                          ₹{(marketing / 1000).toFixed(0)}K
                        </span>
                      </div>
                      <input
                        type="range"
                        min={0}
                        max={200000}
                        step={5000}
                        value={marketing}
                        onChange={(e) => setMarketing(Number(e.target.value))}
                        className="w-full accent-[#C8102E] cursor-pointer"
                      />
                    </div>
                  </div>

                  <p className="text-[11px] text-[#777777] border-t border-[#E5E5E5] pt-3">
                    Preview model: Demand elasticity, unit cost reduction from
                    R&amp;D, and loan interest interact every round.
                  </p>
                </div>
              )}
            </SpotlightCard>
          </div>
        </div>
      </div>
    </section>
  );
}
