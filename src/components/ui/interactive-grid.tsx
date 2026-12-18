"use client";

import React, { useCallback, useRef, useState } from "react";
import { cn } from "@/lib/utils";

interface InteractiveGridProps {
  className?: string;
}

export function InteractiveGrid({ className }: InteractiveGridProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [cursor, setCursor] = useState<{ x: number; y: number; active: boolean }>({
    x: 0,
    y: 0,
    active: false,
  });

  const handleMove = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect) return;
    setCursor({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
      active: true,
    });
  }, []);

  const handleLeave = useCallback(() => {
    setCursor((prev) => ({ ...prev, active: false }));
  }, []);

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      aria-hidden="true"
      className={cn("absolute inset-0 overflow-hidden", className)}
    >
      {/* Base architectural hairline grid */}
      <div className="pointer-events-none absolute inset-0 bg-editorial-grid opacity-80" />

      {/* Cursor-reactive GWD Red architectural glow */}
      <div
        className="pointer-events-none absolute inset-0 transition-opacity duration-500"
        style={{
          opacity: cursor.active ? 1 : 0,
          background: `radial-gradient(640px circle at ${cursor.x}px ${cursor.y}px, rgba(200, 16, 46, 0.085), transparent 55%)`,
        }}
      />

      {/* Soft top-right ambient radial vignette */}
      <div
        className="pointer-events-none absolute -top-40 right-[-10%] h-[540px] w-[540px] rounded-full opacity-40 blur-3xl"
        style={{
          background:
            "radial-gradient(circle, rgba(200,16,46,0.08) 0%, rgba(255,255,255,0) 70%)",
        }}
      />
    </div>
  );
}
