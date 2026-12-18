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
  const [tilt, setTilt] = useState({ x: 16, y: -8 });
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
    setTilt({ x: 16, y: -8 });
  };

  if (reducedMotion) {
    return (
      <div className="border border-[#E5E5E5] bg-[#F7F7F7] p-8 flex flex-col items-center justify-center text-center space-y-4">
        <div className="h-32 w-32 rounded-full border-2 border-[#C8102E] bg-[#FFFFFF] flex items-center justify-center">
          <span className="font-display text-xs font-bold uppercase tracking-[0.2em] text-[#111111]">
            5 CHAIRS
          </span>
        </div>
        <p className="text-xs uppercase tracking-[0.18em] text-[#777777]">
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
      className="relative h-[330px] sm:h-[380px] w-full flex items-center justify-center select-none"
      style={{ perspective: "1100px" }}
    >
      <motion.div
        animate={{
          rotateX: tilt.x,
          rotateY: tilt.y,
        }}
        transition={{ type: "spring", stiffness: 130, damping: 18 }}
        style={{ transformStyle: "preserve-3d" }}
        className="relative h-72 w-72 flex items-center justify-center"
      >
        {/* Outer Dashed Orbit Ring */}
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
            stroke="#E5E5E5"
            strokeWidth="1"
            strokeDasharray="4 6"
          />
          <circle
            cx="144"
            cy="144"
            r="116"
            fill="none"
            stroke="#111111"
            strokeOpacity="0.08"
            strokeWidth="1"
          />
          {/* Active Chair Signal Beam to Center */}
          <line
            x1="144"
            y1="144"
            x2={activeLineX}
            y2={activeLineY}
            stroke="#C8102E"
            strokeWidth="1.5"
            strokeDasharray="3 3"
          />
        </svg>

        {/* Circular Executive Table */}
        <div
          className="relative h-44 w-44 sm:h-48 sm:w-48 rounded-full border-2 border-[#111111] bg-[#FFFFFF] shadow-[0_24px_48px_rgba(17,17,17,0.09)] flex items-center justify-center"
          style={{ transform: "translateZ(12px)" }}
        >
          <div className="h-28 w-28 sm:h-32 sm:w-32 rounded-full border border-[#E5E5E5] bg-[#F7F7F7] flex flex-col items-center justify-center text-center p-3">
            <span className="font-mono text-[9px] font-bold uppercase tracking-[0.24em] text-[#C8102E]">
              {activeChairObj.metric}
            </span>
            <span className="font-display text-xs sm:text-sm font-bold uppercase tracking-tight text-[#111111] mt-0.5">
              THE C-SUITE
            </span>
            <span className="font-mono text-[9px] text-[#777777] mt-0.5">
              6 Live Rounds
            </span>
          </div>
        </div>

        {/* 5 Executive Chairs around the Circular Table */}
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
                  isActive ? 32 : 16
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
                    ? "border-[#C8102E] bg-[#C8102E] text-white shadow-[0_6px_18px_rgba(200,16,46,0.35)] scale-110"
                    : "border-[#111111] bg-[#FFFFFF] text-[#111111] hover:border-[#C8102E] hover:text-[#C8102E]"
                }`}
              >
                0{chair.id}
              </div>
              <span
                className={`mt-1.5 px-2 py-0.5 text-[9px] font-mono font-bold uppercase tracking-wider bg-[#FFFFFF]/95 border transition-colors ${
                  isActive
                    ? "border-[#C8102E] text-[#C8102E]"
                    : "border-[#E5E5E5] text-[#777777]"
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
