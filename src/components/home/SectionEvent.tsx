"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { EVENT_CONFIG } from "@/config/event";
import { SpotlightCard } from "@/components/ui/spotlight-card";
import { cn } from "@/lib/utils";

const STAGE_GUESTS = [
  {
    id: 1,
    role: "Startup founders",
    detail:
      "Founders building early-stage and growth startups sharing real product, revenue, and hiring lessons.",
  },
  {
    id: 2,
    role: "TEDx speakers",
    detail:
      "High-impact storytellers and leaders dissecting strategic decision-making under pressure.",
  },
  {
    id: 3,
    role: "People from T-Hub",
    detail:
      "Ecosystem builders from Hyderabad's startup hub connecting ambitious student teams with mentors.",
  },
  {
    id: 4,
    role: "Community leads",
    detail:
      "Tech and business community leaders opening doors to collaborations, fellowships, and networks.",
  },
  {
    id: 5,
    role: "Startups that hire",
    detail:
      "Hiring teams actively looking for sharp student operators for internships and real-world roles.",
  },
];

const KEY_PILLARS = [
  {
    label: "Venue",
    value: EVENT_CONFIG.venue,
    note: "Vidya Jyothi Institute of Technology, Hyderabad",
  },
  {
    label: "Eligibility",
    value: "1st–4th Year, BBA & MBA",
    note: "Inter-college teams of 4 participants",
  },
  {
    label: "Guest Lineup",
    value: "10–12 Invited Guests",
    note: "Speakers, panellists, and hiring startups on Day 2",
  },
  {
    label: "Certificates",
    value: "Every Participant",
    note: "Official GWD Community participation certification",
  },
];

export function SectionEvent() {
  const [selectedChair, setSelectedChair] = useState(1);
  const currentGuest =
    STAGE_GUESTS.find((g) => g.id === selectedChair) ?? STAGE_GUESTS[0];

  return (
    <section
      id="about"
      className="bg-[#0C0C0F] text-white py-24 sm:py-32 border-b border-white/10"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 space-y-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-4 space-y-3">
            <span className="text-xs font-mono font-bold uppercase tracking-[0.24em] text-[#C8102E]">
              03 — SPEAKERS &amp; INTERNSHIPS
            </span>
            <p className="text-xs font-mono uppercase tracking-[0.18em] text-white/50">
              Day 2 • 10 to 12 Guests on Stage
            </p>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-8 space-y-6"
          >
            <h2 className="font-display text-4xl sm:text-6xl font-bold uppercase tracking-[-0.03em] leading-[0.95] text-white">
              THESE CHAIRS ARE FOR PEOPLE WHO GIVE INTERNSHIPS.
            </h2>

            <p className="text-base leading-relaxed text-white/70 max-w-2xl">
              On day two, 10 to 12 guests from startups and communities walk on
              stage. They come with openings, and they come to find students.
            </p>
          </motion.div>
        </div>

        {/* Interactive 5-Chair Stage Callout */}
        <SpotlightCard
          variant="dark"
          className="rounded-2xl border-white/15 bg-[#121217] p-6 sm:p-10 space-y-8"
        >
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-4">
            {STAGE_GUESTS.map((guest) => {
              const isSelected = guest.id === selectedChair;
              return (
                <button
                  key={guest.id}
                  type="button"
                  onClick={() => setSelectedChair(guest.id)}
                  className={cn(
                    "group relative flex flex-col items-center text-center rounded-xl border p-4 transition-all",
                    isSelected
                      ? "border-[#C8102E] bg-[#C8102E]/15 shadow-[0_0_28px_rgba(200,16,46,0.25)]"
                      : "border-white/10 bg-white/[0.02] hover:border-white/30"
                  )}
                >
                  {/* Stage Chair Icon */}
                  <div
                    className={cn(
                      "mb-3 flex h-12 w-12 items-center justify-center rounded-full border-2 font-mono text-xs font-bold transition-colors",
                      isSelected
                        ? "border-[#C8102E] bg-[#C8102E] text-white"
                        : "border-white/25 bg-[#09090B] text-white/75 group-hover:border-white/50"
                    )}
                  >
                    0{guest.id}
                  </div>
                  <span
                    className={cn(
                      "font-display text-xs sm:text-sm font-bold leading-snug",
                      isSelected ? "text-white" : "text-white/75"
                    )}
                  >
                    {guest.role}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="border-t border-white/10 pt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-1">
              <p className="font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-[#C8102E]">
                STAGE CHAIR 0{currentGuest.id} • {currentGuest.role}
              </p>
              <p className="text-sm sm:text-base text-white/80">
                {currentGuest.detail}
              </p>
            </div>
          </div>
        </SpotlightCard>

        {/* Event Key Facts Bento */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {KEY_PILLARS.map((pillar) => (
            <SpotlightCard
              key={pillar.label}
              variant="dark"
              className="rounded-xl p-6 space-y-1.5"
            >
              <p className="text-[10px] font-mono font-bold uppercase tracking-[0.22em] text-[#C8102E]">
                {pillar.label}
              </p>
              <p className="font-display text-lg font-bold text-white">
                {pillar.value}
              </p>
              <p className="text-xs text-white/60">{pillar.note}</p>
            </SpotlightCard>
          ))}
        </div>
      </div>
    </section>
  );
}
