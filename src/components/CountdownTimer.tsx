"use client";

import React, { useEffect, useState } from "react";
import { EVENT_CONFIG } from "@/config/event";

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

function calculateTimeLeft(): TimeLeft {
  const target = new Date(EVENT_CONFIG.eventStartISO).getTime();
  const diff = Math.max(0, target - Date.now());
  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / 1000 / 60) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  };
}

export function CountdownTimer() {
  const [timeLeft, setTimeLeft] = useState<TimeLeft | null>(null);

  useEffect(() => {
    setTimeLeft(calculateTimeLeft());
    const timer = setInterval(() => setTimeLeft(calculateTimeLeft()), 1000);
    return () => clearInterval(timer);
  }, []);

  const units = [
    { label: "D", value: timeLeft ? String(timeLeft.days).padStart(2, "0") : "--" },
    { label: "H", value: timeLeft ? String(timeLeft.hours).padStart(2, "0") : "--" },
    { label: "M", value: timeLeft ? String(timeLeft.minutes).padStart(2, "0") : "--" },
    { label: "S", value: timeLeft ? String(timeLeft.seconds).padStart(2, "0") : "--" },
  ];

  return (
    <div className="inline-flex items-baseline gap-4 sm:gap-5 font-display tabular-nums">
      {units.map((u, idx) => (
        <React.Fragment key={u.label}>
          <div className="flex items-baseline gap-1">
            <span className="text-2xl sm:text-3xl font-bold tracking-tight text-[#111111]">
              {u.value}
            </span>
            <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#777777]">
              {u.label}
            </span>
          </div>
          {idx < units.length - 1 && (
            <span className="text-[#C8102E] font-bold text-lg">/</span>
          )}
        </React.Fragment>
      ))}
    </div>
  );
}
