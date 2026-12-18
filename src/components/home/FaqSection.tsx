"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Plus, Minus } from "lucide-react";
import { EVENT_CONFIG } from "@/config/event";

const FAQS = [
  {
    q: "Who can participate?",
    a: `Eligibility: ${EVENT_CONFIG.eligibility}`,
  },
  {
    q: "What is the team size?",
    a: "Each team consists of four (4) participants.",
  },
  {
    q: "How does team registration work?",
    a: "Every participant registers individually. The first participant selects Create a New Team to receive a unique Team Reference ID, and the remaining three teammates select Join an Existing Team using that Reference ID.",
  },
  {
    q: "What is the registration fee?",
    a: `The registration fee is ₹${EVENT_CONFIG.pricing.perParticipant} per participant (₹1,196 total for a four-person team), paid individually.`,
  },
  {
    q: "How does QR payment work?",
    a: "Each participant scans the official UPI QR code on the payment screen, pays ₹299, enters their UPI Transaction ID / UTR, and uploads their payment screenshot.",
  },
  {
    q: "How is payment verified?",
    a: "After submission, payment status is set to Pending Verification. The GWD organising team manually verifies payments against the receiving account before approving.",
  },
  {
    q: "What happens when a team is full?",
    a: "Once four participants have joined a Team Reference ID (4/4), the team is marked full and no fifth participant is allowed to join.",
  },
  {
    q: "What is included in the event?",
    a: "Two days of business simulation across six live rounds, certificates for every participant, guest speaker talks, panel discussions, networking, and competition for the ₹25,000 prize pool.",
  },
];

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="bg-[#FFFFFF] py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-4 space-y-3">
            <span className="text-xs font-mono font-bold uppercase tracking-[0.24em] text-[#C8102E]">
              07 — FAQ AND CONTACT
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-bold uppercase tracking-tight text-[#111111]">
              FREQUENTLY ASKED.
            </h2>
          </div>

          <div className="lg:col-span-8 divide-y divide-[#E5E5E5] border-t border-b border-[#E5E5E5]">
            {FAQS.map((item, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div key={item.q}>
                  <button
                    type="button"
                    onClick={() => setOpenIndex(isOpen ? null : idx)}
                    className="flex w-full items-center justify-between gap-6 py-6 text-left group"
                  >
                    <span className="font-display text-base sm:text-lg font-semibold text-[#111111] group-hover:text-[#C8102E] transition">
                      {item.q}
                    </span>
                    {isOpen ? (
                      <Minus className="h-4 w-4 shrink-0 text-[#C8102E]" />
                    ) : (
                      <Plus className="h-4 w-4 shrink-0 text-[#777777] group-hover:text-[#C8102E] transition" />
                    )}
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.24, ease: "easeInOut" }}
                        className="overflow-hidden"
                      >
                        <div className="pb-6 pr-8 text-sm sm:text-base leading-relaxed text-[#777777]">
                          {item.a}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
