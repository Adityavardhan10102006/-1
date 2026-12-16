import React from "react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

export default function PrivacyPolicyPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#FFFFFF]">
      <Navbar />
      <main className="flex-1 pt-32 pb-24 mx-auto max-w-3xl px-5 sm:px-8 space-y-6">
        <p className="font-mono text-xs font-bold uppercase tracking-[0.24em] text-[#C8102E]">
          Legal &amp; Data Protection
        </p>
        <h1 className="font-display text-3xl sm:text-4xl font-bold uppercase text-[#111111]">
          Privacy Policy
        </h1>
        <div className="border border-[#E5E5E5] bg-[#F7F7F7] p-6 sm:p-8 space-y-4 text-sm leading-relaxed text-[#777777]">
          <p>
            THE C-SUITE collects participant details (Full Name, Email ID,
            College Name, and Roll Number) and UPI payment verification proofs
            solely for event registration, team association, and manual payment
            verification by the GWD Community organising team at VJIT, Hyderabad.
          </p>
          <p>
            Private participant contact details and payment screenshots are
            never exposed publicly on team summary or status pages.
          </p>
        </div>
      </main>
      <Footer />
    </div>
  );
}
