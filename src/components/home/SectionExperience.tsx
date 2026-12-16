"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { Boardroom3D } from "@/components/home/Boardroom3D";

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
                  onClick={() => setActiveId(item.id)}
                  className={cn(
                    "w-full py-5 flex items-center justify-between text-left transition-colors",
                    isSelected
                      ? "text-[#111111]"
                      : "text-[#777777] hover:text-[#111111]"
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

          {/* Interactive 3D Chair Focus + Detail */}
          <div className="lg:col-span-6 border border-[#E5E5E5] bg-[#FFFFFF] p-6 sm:p-8 space-y-6">
            <Boardroom3D
              activeChair={activeId}
              onSelectChair={(id) => setActiveId(id)}
            />

            <div className="border-t border-[#E5E5E5] pt-6 space-y-2">
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-[#C8102E]">
                  CHAIR {current.num} — {current.name}
                </span>
                <span className="text-xs font-semibold text-[#111111]">
                  {current.question}
                </span>
              </div>
              <p className="text-sm leading-relaxed text-[#777777]">
                {current.detail}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
