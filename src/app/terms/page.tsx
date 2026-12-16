import React from "react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

export default function TermsPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#FFFFFF]">
      <Navbar />
      <main className="flex-1 pt-32 pb-24 mx-auto max-w-3xl px-5 sm:px-8 space-y-6">
        <p className="font-mono text-xs font-bold uppercase tracking-[0.24em] text-[#C8102E]">
          Event Guidelines
        </p>
        <h1 className="font-display text-3xl sm:text-4xl font-bold uppercase text-[#111111]">
          Terms &amp; Conditions
        </h1>
        <div className="border border-[#E5E5E5] bg-[#F7F7F7] p-6 sm:p-8 space-y-4 text-sm leading-relaxed text-[#777777]">
          <p>
            1. Teams consist of four (4) participants who register individually
            using a shared Team Reference ID.
          </p>
          <p>
            2. Each participant pays ₹299 individually via the official UPI QR
            code and submits their UTR and payment screenshot.
          </p>
          <p>
            3. Registration is confirmed only after manual payment verification
            by the GWD organising team.
          </p>
        </div>
      </main>
      <Footer />
    </div>
  );
}
