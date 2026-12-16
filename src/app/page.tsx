import React from "react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { HeroSection } from "@/components/home/HeroSection";
import { SectionEvent } from "@/components/home/SectionEvent";
import { SectionExperience } from "@/components/home/SectionExperience";
import { SectionCompetition } from "@/components/home/SectionCompetition";
import { SectionSchedule } from "@/components/home/SectionSchedule";
import { SectionPrize } from "@/components/home/SectionPrize";
import { SectionJoin } from "@/components/home/SectionJoin";
import { FaqSection } from "@/components/home/FaqSection";

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#FFFFFF]">
      <Navbar />
      <main className="flex-1">
        <HeroSection />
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
