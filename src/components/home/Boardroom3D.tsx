"use client";

import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";

const CHAIRS = [
  { id: 1, label: "Production", angle: -90 },
  { id: 2, label: "Pricing", angle: -18 },
  { id: 3, label: "Loans", angle: 54 },
  { id: 4, label: "Research", angle: 126 },
  { id: 5, label: "Marketing", angle: 198 },
];

export function Boardroom3D({
  activeChair = 1,
  onSelectChair,
}: {
  activeChair?: number;
  onSelectChair?: (id: number) => void;
}) {
  const [tilt, setTilt] = useState({ x: 18, y: -10 });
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
      x: 20 - ny * 14,
      y: nx * 18,
    });
  };

  const handleMouseLeave = () => {
    setTilt({ x: 18, y: -10 });
  };

  // Lightweight fallback for reduced-motion devices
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

  return (
    <div
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative h-[320px] sm:h-[380px] w-full flex items-center justify-center select-none"
      style={{ perspective: "1000px" }}
    >
      {/* 3D Camera Plane */}
      <motion.div
        animate={{
          rotateX: tilt.x,
          rotateY: tilt.y,
        }}
        transition={{ type: "spring", stiffness: 120, damping: 18 }}
        style={{ transformStyle: "preserve-3d" }}
        className="relative h-64 w-64 sm:h-72 sm:w-72 flex items-center justify-center"
      >
        {/* Outer Orbit Ring */}
        <div
          className="absolute inset-0 rounded-full border border-[#E5E5E5]"
          style={{ transform: "translateZ(-12px)" }}
        />

        {/* Circular Executive Table */}
        <div
          className="relative h-44 w-44 sm:h-52 sm:w-52 rounded-full border-2 border-[#111111] bg-[#FFFFFF] shadow-[0_24px_48px_rgba(17,17,17,0.08)] flex items-center justify-center"
          style={{ transform: "translateZ(10px)" }}
        >
          {/* Inner Table Ring */}
          <div className="h-28 w-28 sm:h-32 sm:w-32 rounded-full border border-[#E5E5E5] bg-[#F7F7F7] flex flex-col items-center justify-center text-center p-3">
            <span className="font-mono text-[9px] font-bold uppercase tracking-[0.24em] text-[#C8102E]">
              SIMULATION
            </span>
            <span className="font-display text-xs sm:text-sm font-bold uppercase tracking-tight text-[#111111] mt-0.5">
              THE C-SUITE
            </span>
            <span className="text-[9px] text-[#777777] mt-0.5">
              6 Live Rounds
            </span>
          </div>
        </div>

        {/* 5 Executive Chairs around the Circular Table */}
        {CHAIRS.map((chair) => {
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
                  isActive ? 28 : 16
                }px)`,
              }}
              className={`absolute flex flex-col items-center justify-center transition-all duration-300 ${
                onSelectChair ? "cursor-pointer" : "cursor-default"
              }`}
              aria-label={`Executive Chair: ${chair.label}`}
            >
              <div
                className={`h-9 w-9 sm:h-10 sm:w-10 rounded-full border-2 flex items-center justify-center font-mono text-[10px] font-bold transition-colors ${
                  isActive
                    ? "border-[#C8102E] bg-[#C8102E] text-white shadow-md"
                    : "border-[#111111] bg-[#FFFFFF] text-[#111111] hover:border-[#C8102E] hover:text-[#C8102E]"
                }`}
              >
                0{chair.id}
              </div>
              <span
                className={`mt-1 px-1.5 py-0.5 text-[9px] font-bold uppercase tracking-wider bg-[#FFFFFF]/90 border ${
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
