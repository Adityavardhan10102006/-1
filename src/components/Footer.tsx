import React from "react";
import Link from "next/link";
import { EVENT_CONFIG } from "@/config/event";

export function Footer() {
  return (
    <footer
      id="contact"
      className="border-t border-white/10 bg-[#09090B] pt-20 pb-24 text-white"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-12 pb-16 border-b border-white/10">
          <div className="md:col-span-5 space-y-5">
            <div className="flex items-center gap-4">
              <div className="rounded bg-white px-2.5 py-1.5">
                <img
                  src="/gwd-logo.svg"
                  alt="GWD Community"
                  className="h-7 w-auto object-contain"
                />
              </div>
              <span className="h-6 w-px bg-white/15" />
              <span className="font-display text-sm font-bold uppercase tracking-[0.22em] text-white">
                {EVENT_CONFIG.eventName}
              </span>
            </div>
            <p className="max-w-sm text-sm leading-relaxed text-white/65">
              {EVENT_CONFIG.subtitle}
            </p>
            <p className="text-xs font-mono font-semibold uppercase tracking-[0.18em] text-[#C8102E]">
              {EVENT_CONFIG.datesDisplay} • {EVENT_CONFIG.shortLocation}
            </p>
          </div>

          <div className="md:col-span-3 space-y-4">
            <p className="text-[11px] font-mono font-semibold uppercase tracking-[0.22em] text-white/50">
              Navigation
            </p>
            <ul className="space-y-2.5 text-xs font-medium uppercase tracking-[0.16em] text-white/85">
              <li>
                <Link href="/#experience" className="hover:text-[#C8102E] transition">
                  01 / Live Simulation
                </Link>
              </li>
              <li>
                <Link href="/#market" className="hover:text-[#C8102E] transition">
                  02 / 50+ Companies
                </Link>
              </li>
              <li>
                <Link href="/#about" className="hover:text-[#C8102E] transition">
                  03 / Speakers &amp; Internships
                </Link>
              </li>
              <li>
                <Link href="/#schedule" className="hover:text-[#C8102E] transition">
                  04 / Two Days
                </Link>
              </li>
              <li>
                <Link href="/#prizes" className="hover:text-[#C8102E] transition">
                  05 / Prizes
                </Link>
              </li>
              <li>
                <Link href="/register" className="hover:text-[#C8102E] transition">
                  Register Now
                </Link>
              </li>
              <li>
                <Link href="/team" className="hover:text-[#C8102E] transition">
                  Team Summary
                </Link>
              </li>
              <li>
                <Link href="/status" className="hover:text-[#C8102E] transition">
                  Registration Status
                </Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4 space-y-4">
            <p className="text-[11px] font-mono font-semibold uppercase tracking-[0.22em] text-white/50">
              Organiser &amp; Venue
            </p>
            <div className="space-y-2 text-sm text-white/65">
              <p className="text-white font-semibold">
                {EVENT_CONFIG.organiser} — {EVENT_CONFIG.institution}
              </p>
              <p>Venue: {EVENT_CONFIG.venue}</p>
              {EVENT_CONFIG.contact.officialEmail && (
                <p>Email: {EVENT_CONFIG.contact.officialEmail}</p>
              )}
              {EVENT_CONFIG.contact.officialPhone && (
                <p>Phone: {EVENT_CONFIG.contact.officialPhone}</p>
              )}
              {!EVENT_CONFIG.contact.officialEmail &&
                !EVENT_CONFIG.contact.officialPhone && (
                  <p className="text-xs italic text-white/50">
                    {EVENT_CONFIG.contact.notice}
                  </p>
                )}
            </div>
            <div className="flex items-center gap-6 pt-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-white/80">
              <Link href="/admin" className="hover:text-[#C8102E] transition">
                Admin Portal
              </Link>
            </div>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-[11px] uppercase tracking-[0.16em] text-white/50">
          <p>© {new Date().getFullYear()} GWD Community, VJIT Hyderabad.</p>
          <div className="flex items-center gap-6">
            <Link href="/privacy" className="hover:text-white transition">
              Privacy Policy
            </Link>
            <Link href="/terms" className="hover:text-white transition">
              Terms &amp; Conditions
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
