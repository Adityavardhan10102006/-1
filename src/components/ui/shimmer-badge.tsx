"use client";

import React from "react";
import { cn } from "@/lib/utils";

interface ShimmerBadgeProps {
  children: React.ReactNode;
  className?: string;
  pulse?: boolean;
}

export function ShimmerBadge({
  children,
  className,
  pulse = true,
}: ShimmerBadgeProps) {
  return (
    <div
      className={cn(
        "inline-flex items-center gap-2.5 border border-[#E5E5E5] bg-[#F7F7F7] px-3.5 py-1.5 text-[10px] font-mono font-bold uppercase tracking-[0.24em] text-[#111111]",
        className
      )}
    >
      {pulse && (
        <span className="relative flex h-2 w-2">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#C8102E] opacity-75" />
          <span className="relative inline-flex h-2 w-2 rounded-full bg-[#C8102E]" />
        </span>
      )}
      <span>{children}</span>
    </div>
  );
}
