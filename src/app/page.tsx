import React from "react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { HeroSection } from "@/components/home/HeroSection";
import { Marquee } from "@/components/ui/marquee";
import { SectionEvent } from "@/components/home/SectionEvent";
import { SectionExperience } from "@/components/home/SectionExperience";
import { SectionCompetition } from "@/components/home/SectionCompetition";
import { SectionSchedule } from "@/components/home/SectionSchedule";
import { SectionPrize } from "@/components/home/SectionPrize";
import { SectionJoin } from "@/components/home/SectionJoin";
import { FaqSection } from "@/components/home/FaqSection";

const TICKER_ITEMS = [
  "6 LIVE SIMULATION ROUNDS",
  "₹25,000 PRIZE POOL",
  "50+ COMPETING TEAMS",
  "6–7 JANUARY 2027",
  "VJIT HYDERABAD",
  "5 EXECUTIVE CHAIRS",
  "₹299 PER PARTICIPANT",
];

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#FFFFFF]">
      <Navbar />
      <main className="flex-1">
        <HeroSection />
        <Marquee items={TICKER_ITEMS} />
        <SectionEvent />
        <SectionExperience />
        <SectionCompetition />
        <SectionSchedule />
        <SectionPrize />
        <SectionJoin />
        <FaqSection />
      </main>
      <Footer />
    </div>
  );
}
