import React from "react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { HeroSection } from "@/components/home/HeroSection";
import { Marquee } from "@/components/ui/marquee";
import { FloatingCtaDock } from "@/components/ui/floating-cta-dock";
import { SectionExperience } from "@/components/home/SectionExperience";
import { SectionCompetition } from "@/components/home/SectionCompetition";
import { SectionEvent } from "@/components/home/SectionEvent";
import { SectionSchedule } from "@/components/home/SectionSchedule";
import { SectionPrize } from "@/components/home/SectionPrize";
import { SectionJoin } from "@/components/home/SectionJoin";
import { FaqSection } from "@/components/home/FaqSection";

const TICKER_ITEMS = [
  "₹1,00,00,000 OPENING CAPITAL",
  "6 LIVE SIMULATION ROUNDS",
  "50+ COMPETING TEAMS",
  "5 EXECUTIVE CHAIRS",
  "10–12 STARTUP & T-HUB GUESTS",
  "₹25,000 PRIZE POOL",
  "6–7 JANUARY 2027 • VJIT HYDERABAD",
];

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#09090B]">
      <Navbar />
      <main className="flex-1">
        <HeroSection />
        <Marquee items={TICKER_ITEMS} />
        <SectionExperience />
        <SectionCompetition />
        <SectionEvent />
        <SectionSchedule />
        <SectionPrize />
        <SectionJoin />
        <FaqSection />
      </main>
      <Footer />
      <FloatingCtaDock />
    </div>
  );
}
