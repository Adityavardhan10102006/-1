"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";

const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "About", href: "/#about" },
  { label: "Experience", href: "/#experience" },
  { label: "Schedule", href: "/#schedule" },
  { label: "Prizes", href: "/#prizes" },
  { label: "Team Summary", href: "/team" },
  { label: "Status", href: "/status" },
  { label: "Contact", href: "/#contact" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300 border-b",
        scrolled
          ? "bg-[#FFFFFF]/95 backdrop-blur-md border-[#E5E5E5] py-3.5"
          : "bg-[#FFFFFF]/85 backdrop-blur-sm border-[#E5E5E5]/70 py-5"
      )}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 sm:px-8">
        <Link href="/" className="flex items-center gap-3.5">
          <img
            src="/gwd-logo.svg"
            alt="GWD Community"
            className="h-8 w-auto object-contain"
          />
          <span className="hidden sm:inline-block h-5 w-px bg-[#E5E5E5]" />
          <span className="hidden sm:inline-block font-display text-xs font-bold uppercase tracking-[0.26em] text-[#111111]">
            THE C-SUITE
          </span>
        </Link>

        <nav className="hidden lg:flex items-center gap-6">
          {NAV_LINKS.map((link) => {
            const active = pathname === link.href;
            return (
              <Link
                key={link.label}
                href={link.href}
                className={cn(
                  "text-[11px] font-semibold uppercase tracking-[0.18em] transition-colors",
                  active
                    ? "text-[#C8102E]"
                    : "text-[#777777] hover:text-[#111111]"
                )}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden lg:flex items-center gap-4">
          <Link
            href="/admin"
            className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#777777] hover:text-[#111111] transition-colors"
          >
            Admin
          </Link>
          <Link
            href="/register"
            className="inline-flex items-center gap-2 bg-[#C8102E] px-5 py-2.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-white transition-colors hover:bg-[#A50E26]"
          >
            Register Now
            <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle navigation menu"
          className="lg:hidden inline-flex items-center justify-center border border-[#E5E5E5] p-2 text-[#111111] hover:border-[#C8102E]"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {mobileOpen && (
        <div className="lg:hidden border-t border-[#E5E5E5] bg-[#FFFFFF] px-5 pb-6 pt-3">
          <nav className="flex flex-col divide-y divide-[#E5E5E5]">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="py-3.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#111111] hover:text-[#C8102E]"
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/register"
              onClick={() => setMobileOpen(false)}
              className="py-3.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#C8102E]"
            >
              Register Now →
            </Link>
            <Link
              href="/admin"
              onClick={() => setMobileOpen(false)}
              className="py-3.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#777777]"
            >
              Admin Preview
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
