"use client";

import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";

export const BOARDROOM_CHAIRS = [
  { id: 1, label: "Production", metric: "Output", angle: -90 },
  { id: 2, label: "Pricing", metric: "Margin", angle: -18 },
  { id: 3, label: "Loans", metric: "Capital", angle: 54 },
  { id: 4, label: "Research", metric: "Edge", angle: 126 },
  { id: 5, label: "Marketing", metric: "Share", angle: 198 },
];

export function Boardroom3D({
  activeChair = 1,
  onSelectChair,
}: {
  activeChair?: number;
  onSelectChair?: (id: number) => void;
}) {
  const [tilt, setTilt] = useState({ x: 18, y: -8 });
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(mq.matches);
    const handler = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, []);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (reducedMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({
      x: 18 - ny * 16,
      y: nx * 20,
    });
  };

  const handleMouseLeave = () => {
    setTilt({ x: 18, y: -8 });
  };

  if (reducedMotion) {
    return (
      <div className="border border-white/10 bg-[#141418] p-8 flex flex-col items-center justify-center text-center space-y-4">
        <div className="h-32 w-32 rounded-full border-2 border-[#C8102E] bg-[#09090B] flex items-center justify-center">
          <span className="font-display text-xs font-bold uppercase tracking-[0.2em] text-white">
            5 CHAIRS
          </span>
        </div>
        <p className="text-xs uppercase tracking-[0.18em] text-white/60">
          Virtual Boardroom • 6 Live Rounds
        </p>
      </div>
    );
  }

  const activeChairObj =
    BOARDROOM_CHAIRS.find((c) => c.id === activeChair) ?? BOARDROOM_CHAIRS[0];
  const activeRad = (activeChairObj.angle * Math.PI) / 180;
  const activeLineX = 144 + Math.cos(activeRad) * 116;
  const activeLineY = 144 + Math.sin(activeRad) * 116;

  return (
    <div
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative h-[320px] sm:h-[360px] w-full flex items-center justify-center select-none"
      style={{ perspective: "1100px" }}
    >
      {/* Subtle crimson stage glow behind table */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute h-56 w-56 rounded-full blur-3xl opacity-35"
        style={{
          background:
            "radial-gradient(circle, rgba(200,16,46,0.55) 0%, rgba(9,9,11,0) 70%)",
        }}
      />

      <motion.div
        animate={{
          rotateX: tilt.x,
          rotateY: tilt.y,
        }}
        transition={{ type: "spring", stiffness: 130, damping: 18 }}
        style={{ transformStyle: "preserve-3d" }}
        className="relative h-72 w-72 flex items-center justify-center"
      >
        {/* Outer Orbit Ring */}
        <svg
          className="pointer-events-none absolute inset-0 h-72 w-72"
          viewBox="0 0 288 288"
          style={{ transform: "translateZ(-10px)" }}
        >
          <circle
            cx="144"
            cy="144"
            r="134"
            fill="none"
            stroke="rgba(255,255,255,0.12)"
            strokeWidth="1"
            strokeDasharray="4 6"
          />
          <circle
            cx="144"
            cy="144"
            r="116"
            fill="none"
            stroke="rgba(255,255,255,0.08)"
            strokeWidth="1"
          />
          {/* Active Chair Signal Beam */}
          <line
            x1="144"
            y1="144"
            x2={activeLineX}
            y2={activeLineY}
            stroke="#C8102E"
            strokeWidth="2"
            strokeDasharray="3 3"
          />
        </svg>

        {/* Circular Executive Table */}
        <div
          className="relative h-44 w-44 sm:h-48 sm:w-48 rounded-full border-2 border-white/25 bg-[#121217] shadow-[0_24px_60px_rgba(0,0,0,0.65)] flex items-center justify-center"
          style={{ transform: "translateZ(12px)" }}
        >
          <div className="h-28 w-28 sm:h-32 sm:w-32 rounded-full border border-white/15 bg-[#09090B] flex flex-col items-center justify-center text-center p-3">
            <span className="font-mono text-[9px] font-bold uppercase tracking-[0.24em] text-[#C8102E]">
              {activeChairObj.metric}
            </span>
            <span className="font-display text-xs sm:text-sm font-bold uppercase tracking-tight text-white mt-0.5">
              THE C-SUITE
            </span>
            <span className="font-mono text-[9px] text-white/55 mt-0.5">
              6 Live Rounds
            </span>
          </div>
        </div>

        {/* 5 Executive Chairs */}
        {BOARDROOM_CHAIRS.map((chair) => {
          const rad = (chair.angle * Math.PI) / 180;
          const radius = 122;
          const x = Math.cos(rad) * radius;
          const y = Math.sin(rad) * radius;
          const isActive = activeChair === chair.id;

          return (
            <button
              key={chair.id}
              type="button"
              onClick={() => onSelectChair?.(chair.id)}
              style={{
                transform: `translate3d(${x}px, ${y}px, ${
                  isActive ? 34 : 16
                }px)`,
              }}
              className={`absolute flex flex-col items-center justify-center transition-all duration-300 ${
                onSelectChair ? "cursor-pointer" : "cursor-default"
              }`}
              aria-label={`Executive Chair: ${chair.label}`}
            >
              <div
                className={`h-9 w-9 sm:h-10 sm:w-10 rounded-full border-2 flex items-center justify-center font-mono text-[10px] font-bold transition-all duration-300 ${
                  isActive
                    ? "border-[#C8102E] bg-[#C8102E] text-white shadow-[0_0_24px_rgba(200,16,46,0.7)] scale-110"
                    : "border-white/30 bg-[#141418] text-white/85 hover:border-[#C8102E] hover:text-white"
                }`}
              >
                0{chair.id}
              </div>
              <span
                className={`mt-1.5 px-2 py-0.5 text-[9px] font-mono font-bold uppercase tracking-wider border backdrop-blur-sm transition-colors ${
                  isActive
                    ? "border-[#C8102E] bg-[#C8102E]/20 text-white"
                    : "border-white/15 bg-[#09090B]/90 text-white/65"
                }`}
              >
                {chair.label}
              </span>
            </button>
          );
        })}
      </motion.div>
    </div>
  );
}
