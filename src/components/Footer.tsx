import React from "react";
import Link from "next/link";
import { EVENT_CONFIG } from "@/config/event";

export function Footer() {
  return (
    <footer
      id="contact"
      className="border-t border-[#E5E5E5] bg-[#F7F7F7] pt-20 pb-12"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-12 pb-16 border-b border-[#E5E5E5]">
          <div className="md:col-span-5 space-y-5">
            <div className="flex items-center gap-4">
              <img
                src="/gwd-logo.svg"
                alt="GWD Community"
                className="h-9 w-auto object-contain"
              />
              <span className="h-6 w-px bg-[#E5E5E5]" />
              <span className="font-display text-sm font-bold uppercase tracking-[0.22em] text-[#111111]">
                {EVENT_CONFIG.eventName}
              </span>
            </div>
            <p className="max-w-sm text-sm leading-relaxed text-[#777777]">
              {EVENT_CONFIG.subtitle}
            </p>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#C8102E]">
              {EVENT_CONFIG.datesDisplay} • {EVENT_CONFIG.shortLocation}
            </p>
          </div>

          <div className="md:col-span-3 space-y-4">
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#777777]">
              Navigation
            </p>
            <ul className="space-y-2.5 text-xs font-medium uppercase tracking-[0.16em] text-[#111111]">
              <li>
                <Link href="/#about" className="hover:text-[#C8102E] transition">
                  01 / About
                </Link>
              </li>
              <li>
                <Link href="/#experience" className="hover:text-[#C8102E] transition">
                  02 / Experience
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
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#777777]">
              Organiser &amp; Venue
            </p>
            <div className="space-y-2 text-sm text-[#777777]">
              <p className="text-[#111111] font-semibold">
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
                  <p className="text-xs italic text-[#777777]">
                    {EVENT_CONFIG.contact.notice}
                  </p>
                )}
            </div>
            <div className="flex items-center gap-6 pt-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#111111]">
              <Link href="/admin" className="hover:text-[#C8102E] transition">
                Admin Prototype
              </Link>
            </div>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-[11px] uppercase tracking-[0.16em] text-[#777777]">
          <p>© {new Date().getFullYear()} GWD Community, VJIT Hyderabad.</p>
          <div className="flex items-center gap-6">
            <Link href="/privacy" className="hover:text-[#111111] transition">
              Privacy Policy
            </Link>
            <Link href="/terms" className="hover:text-[#111111] transition">
              Terms &amp; Conditions
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
