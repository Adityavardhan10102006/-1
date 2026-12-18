"use client";

import React from "react";
import { cn } from "@/lib/utils";

interface MarqueeProps {
  items: string[];
  className?: string;
}

export function Marquee({ items, className }: MarqueeProps) {
  const repeated = [...items, ...items];

  return (
    <div
      className={cn(
        "relative w-full overflow-hidden border-b border-[#E5E5E5] bg-[#111111] py-3.5 text-[#FFFFFF] select-none",
        className
      )}
    >
      {/* Edge fade masks */}
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-[#111111] to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-[#111111] to-transparent" />

      <div className="flex w-max animate-marquee items-center">
        {repeated.map((item, idx) => (
          <div
            key={`${item}-${idx}`}
            className="flex items-center gap-6 px-6 text-[11px] font-mono font-semibold uppercase tracking-[0.22em] text-white/90 whitespace-nowrap"
          >
            <span>{item}</span>
            <span className="h-1.5 w-1.5 rounded-full bg-[#C8102E]" />
          </div>
        ))}
      </div>
    </div>
  );
}
