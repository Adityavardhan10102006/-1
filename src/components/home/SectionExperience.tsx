"use client";

import React, { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { Play, RotateCcw } from "lucide-react";
import { cn } from "@/lib/utils";
import { SpotlightCard } from "@/components/ui/spotlight-card";

type LeverKey = "price" | "production" | "marketing" | "research" | "loans";

const LEVERS: {
  key: LeverKey;
  label: string;
  headline: string;
  subtext: string;
}[] = [
  {
    key: "price",
    label: "Price",
    headline: "What do you charge?",
    subtext:
      "Raise your price for higher unit margin, or undercut rivals to capture market share in a shared virtual market.",
  },
  {
    key: "production",
    label: "Production",
    headline: "How many do you make?",
    subtext:
      "Scale output to meet demand. Over-producing ties up working capital; under-producing leaves revenue on the table.",
  },
  {
    key: "marketing",
    label: "Marketing",
    headline: "How do you grow?",
    subtext:
      "Deploy brand and acquisition spend to win customer mindshare ahead of 50+ competing teams.",
  },
  {
    key: "research",
    label: "Research",
    headline: "What do you build next?",
    subtext:
      "Spend today and you may own tomorrow's best product. Or you may just be short of cash.",
  },
  {
    key: "loans",
    label: "Loans",
    headline: "How much do you borrow?",
    subtext:
      "Use corporate debt to fund aggressive expansion without letting interest obligations break your solvency.",
  },
];

function formatINR(amount: number): string {
  return `₹${Math.round(amount).toLocaleString("en-IN")}`;
}

export function SectionExperience() {
  const [activeLever, setActiveLever] = useState<LeverKey>("research");
  const [round, setRound] = useState(1);

  const [price, setPrice] = useState(1240);
  const [production, setProduction] = useState(18000);
  const [marketing, setMarketing] = useState(1400000);
  const [research, setResearch] = useState(1900000);
  const [loans, setLoans] = useState(0);

  const sim = useMemo(() => {
    const demandMultiplier =
      Math.max(0.35, 1.55 - (price - 800) / 1400) *
      (1 + research / 4500000 + marketing / 4000000);
    const unitsSold = Math.min(production, Math.round(13500 * demandMultiplier));
    const revenue = unitsSold * price;
    const unitCost = Math.max(420, 740 - research / 12000);
    const prodCost = production * unitCost;
    const interest = loans * 0.08;
    const roundProfit = revenue - prodCost - marketing - research - interest;
    const cash = Math.max(
      1200000,
      10000000 + loans + roundProfit * (round * 0.45) - research - marketing
    );

    const score =
      (cash / 100000) * 0.45 + (unitsSold / 500) * 0.35 + (research / 100000) * 0.2;
    const rank = Math.max(1, Math.min(50, Math.round(52 - score * 0.65)));

    // Generate 22 rival trajectories + 1 glowing user trajectory (6 rounds)
    const rivals = Array.from({ length: 22 }, (_, i) => {
      const seed = ((i * 37) % 19) - 9;
      const points = Array.from({ length: 6 }, (__, r) => {
        const y = 50 + Math.sin(i * 1.3 + r * 0.7) * (12 + r * 3.5) + seed * (r * 0.35);
        return {
          x: 10 + r * 56,
          y: Math.max(12, Math.min(108, y)),
        };
      });
      return points;
    });

    const userPoints = Array.from({ length: 6 }, (_, r) => {
      const progress = r / 5;
      const targetY = Math.max(14, Math.min(104, 18 + (rank / 50) * 78));
      const y = 60 + (targetY - 60) * progress - (r === round - 1 ? 4 : 0);
      return {
        x: 10 + r * 56,
        y: Math.max(12, Math.min(108, y)),
      };
    });

    return { cash, rank, unitsSold, roundProfit, rivals, userPoints };
  }, [price, production, marketing, research, loans, round]);

  const currentLever =
    LEVERS.find((l) => l.key === activeLever) ?? LEVERS[3];

  const handleReset = () => {
    setRound(1);
    setPrice(1240);
    setProduction(18000);
    setMarketing(1400000);
    setResearch(1900000);
    setLoans(0);
  };

  return (
    <section
      id="experience"
      className="bg-[#0C0C0F] text-white py-24 sm:py-32 border-b border-white/10 relative overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 h-[420px] w-[780px] rounded-full opacity-20 blur-3xl"
        style={{
          background:
            "radial-gradient(circle, rgba(200,16,46,0.45) 0%, rgba(12,12,15,0) 70%)",
        }}
      />

      <div className="mx-auto max-w-7xl px-5 sm:px-8 relative z-10 space-y-14">
        {/* Editorial Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end border-b border-white/10 pb-12">
          <div className="lg:col-span-4 space-y-2">
            <span className="text-xs font-mono font-bold uppercase tracking-[0.24em] text-[#C8102E]">
              01 — OPENING CAPITAL &amp; LIVE HUD
            </span>
            <p className="text-xs font-mono uppercase tracking-[0.18em] text-white/50">
              ₹1,00,00,000 Virtual Cash • 5 Levers
            </p>
          </div>
          <div className="lg:col-span-8 space-y-3">
            <motion.h2
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.55 }}
              className="font-display text-4xl sm:text-6xl font-bold uppercase tracking-[-0.03em] leading-[0.95] text-white"
            >
              YOU SIT DOWN AND RUN A COMPANY.
            </motion.h2>
            <p className="max-w-2xl text-sm sm:text-base text-white/70">
              It opens with <span className="text-white font-semibold">₹1 crore (₹1,00,00,000)</span> in virtual cash. From here on, nobody makes the calls but you and your team.
            </p>
          </div>
        </div>

        {/* Interactive Executive Laptop HUD */}
        <SpotlightCard
          variant="dark"
          className="rounded-2xl border-white/15 bg-gradient-to-b from-[#161215] to-[#0E0E12] p-5 sm:p-8 shadow-[0_30px_90px_rgba(0,0,0,0.7)]"
        >
          {/* Terminal Top Bar */}
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-5 mb-6">
            <div className="flex items-center gap-3">
              <span className="rounded bg-white px-2 py-0.5 font-mono text-[10px] font-bold text-[#111111]">
                GWD
              </span>
              <span className="font-display text-sm font-bold tracking-tight text-white">
                The C-Suite Terminal
              </span>
            </div>

            <div className="flex items-center gap-4">
              <span className="font-mono text-xs text-white/70">
                Round <strong className="text-white">{round}</strong> of 6
              </span>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setRound((r) => (r < 6 ? r + 1 : 1))}
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#C8102E] px-4 py-1.5 text-[11px] font-semibold uppercase tracking-wider text-white hover:bg-[#A50E26] transition-colors"
                >
                  <Play className="h-3 w-3" />
                  {round < 6 ? "Simulate Next Round" : "Replay Round 1"}
                </button>
                <button
                  type="button"
                  onClick={handleReset}
                  title="Reset to ₹1,00,00,000"
                  className="inline-flex items-center gap-1 rounded-full border border-white/15 bg-white/5 px-3 py-1.5 text-[11px] font-mono text-white/75 hover:text-white hover:border-white/30 transition-colors"
                >
                  <RotateCcw className="h-3 w-3" />
                  Reset
                </button>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left Column: Cash + 5 Interactive Levers */}
            <div className="lg:col-span-6 space-y-6">
              <div>
                <p className="text-xs font-mono uppercase tracking-[0.18em] text-white/55">
                  Your company&apos;s cash
                </p>
                <div className="mt-1 font-display text-4xl sm:text-5xl font-bold tracking-tight text-white tabular-nums">
                  {formatINR(sim.cash)}
                </div>
              </div>

              {/* 5 Interactive Decision Levers */}
              <div className="space-y-2.5">
                {[
                  {
                    key: "price" as LeverKey,
                    label: "Price",
                    display: `₹${price.toLocaleString("en-IN")}`,
                    min: 600,
                    max: 2200,
                    step: 40,
                    value: price,
                    onChange: setPrice,
                  },
                  {
                    key: "production" as LeverKey,
                    label: "Production",
                    display: `${production.toLocaleString("en-IN")} units`,
                    min: 4000,
                    max: 32000,
                    step: 1000,
                    value: production,
                    onChange: setProduction,
                  },
                  {
                    key: "marketing" as LeverKey,
                    label: "Marketing",
                    display: `₹${(marketing / 100000).toFixed(1)} lakh`,
                    min: 0,
                    max: 3500000,
                    step: 100000,
                    value: marketing,
                    onChange: setMarketing,
                  },
                  {
                    key: "research" as LeverKey,
                    label: "Research",
                    display: `₹${(research / 100000).toFixed(1)} lakh`,
                    min: 0,
                    max: 3500000,
                    step: 100000,
                    value: research,
                    onChange: setResearch,
                  },
                  {
                    key: "loans" as LeverKey,
                    label: "Loans",
                    display:
                      loans === 0
                        ? "Not set"
                        : `₹${(loans / 100000).toFixed(1)} lakh`,
                    min: 0,
                    max: 5000000,
                    step: 250000,
                    value: loans,
                    onChange: setLoans,
                  },
                ].map((item) => {
                  const isActive = activeLever === item.key;
                  return (
                    <div
                      key={item.key}
                      onClick={() => setActiveLever(item.key)}
                      className={cn(
                        "cursor-pointer rounded-xl border p-3.5 transition-all",
                        isActive
                          ? "border-[#C8102E] bg-[#C8102E]/20 shadow-[0_0_24px_rgba(200,16,46,0.22)]"
                          : "border-white/10 bg-white/[0.03] hover:border-white/25"
                      )}
                    >
                      <div className="flex items-center justify-between text-sm">
                        <span className="font-display font-bold text-white">
                          {item.label}
                        </span>
                        <span
                          className={cn(
                            "font-mono text-xs font-semibold",
                            isActive ? "text-white" : "text-white/75"
                          )}
                        >
                          {item.display}
                        </span>
                      </div>
                      {isActive && (
                        <div className="mt-3">
                          <input
                            type="range"
                            min={item.min}
                            max={item.max}
                            step={item.step}
                            value={item.value}
                            onChange={(e) =>
                              item.onChange(Number(e.target.value))
                            }
                            className="w-full accent-[#C8102E] cursor-pointer"
                            aria-label={item.label}
                          />
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Right Column: Live Market Trajectory Chart + Active Lever Callout */}
            <div className="lg:col-span-6 space-y-6">
              <div className="rounded-xl border border-white/10 bg-[#0A0A0D] p-5 space-y-4">
                <div className="flex items-center justify-between">
                  <span className="font-display text-sm font-bold text-white">
                    The market
                  </span>
                  <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-bold uppercase tracking-wider text-[#C8102E]">
                    <span className="h-2 w-2 rounded-full bg-[#C8102E] animate-pulse" />
                    Live
                  </span>
                </div>

                {/* SVG Multi-Company Trajectory Chart */}
                <div className="relative w-full h-44">
                  <svg
                    viewBox="0 0 300 120"
                    className="w-full h-full overflow-visible"
                    aria-label="Live market trajectories of 50+ competing teams"
                  >
                    {/* Grid lines */}
                    {[25, 60, 95].map((y) => (
                      <line
                        key={y}
                        x1="0"
                        y1={y}
                        x2="300"
                        y2={y}
                        stroke="rgba(255,255,255,0.06)"
                        strokeDasharray="3 4"
                      />
                    ))}

                    {/* Rival Company Trajectories */}
                    {sim.rivals.map((pts, idx) => {
                      const d = pts
                        .map((p, i) => `${i === 0 ? "M" : "L"} ${p.x} ${p.y}`)
                        .join(" ");
                      return (
                        <path
                          key={idx}
                          d={d}
                          fill="none"
                          stroke="rgba(255,255,255,0.18)"
                          strokeWidth="1"
                        />
                      );
                    })}

                    {/* User's Glowing Crimson Trajectory */}
                    <path
                      d={sim.userPoints
                        .map((p, i) => `${i === 0 ? "M" : "L"} ${p.x} ${p.y}`)
                        .join(" ")}
                      fill="none"
                      stroke="#C8102E"
                      strokeWidth="2.8"
                      strokeLinecap="round"
                    />
                    <circle
                      cx={sim.userPoints[round - 1]?.x ?? 10}
                      cy={sim.userPoints[round - 1]?.y ?? 60}
                      r="5"
                      fill="#C8102E"
                      stroke="#FFFFFF"
                      strokeWidth="1.5"
                    />
                  </svg>
                </div>

                <div className="flex items-end justify-between border-t border-white/10 pt-4">
                  <div>
                    <p className="text-[11px] font-mono uppercase tracking-wider text-white/50">
                      Your place
                    </p>
                    <p className="font-display text-3xl font-bold text-white mt-0.5 tabular-nums">
                      {sim.rank}{" "}
                      <span className="text-sm font-normal text-white/55">
                        of 50+
                      </span>
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-[11px] font-mono uppercase tracking-wider text-white/50">
                      Round Sales
                    </p>
                    <p className="font-mono text-sm font-bold text-white mt-0.5">
                      {sim.unitsSold.toLocaleString("en-IN")} units
                    </p>
                  </div>
                </div>
              </div>

              {/* Active Lever Editorial Callout */}
              <div className="rounded-xl border border-white/10 bg-white/[0.03] p-5 space-y-2">
                <div className="flex flex-wrap gap-2 pb-2 border-b border-white/10">
                  {LEVERS.map((l) => (
                    <button
                      key={l.key}
                      type="button"
                      onClick={() => setActiveLever(l.key)}
                      className={cn(
                        "text-[11px] font-mono uppercase tracking-wider px-2.5 py-1 transition-colors",
                        activeLever === l.key
                          ? "border-b-2 border-[#C8102E] text-white font-bold"
                          : "text-white/50 hover:text-white"
                      )}
                    >
                      {l.label}
                    </button>
                  ))}
                </div>
                <h3 className="font-display text-2xl font-bold text-white pt-1">
                  {currentLever.headline}
                </h3>
                <p className="text-sm leading-relaxed text-white/70">
                  {currentLever.subtext}
                </p>
              </div>
            </div>
          </div>
        </SpotlightCard>
      </div>
    </section>
  );
}
