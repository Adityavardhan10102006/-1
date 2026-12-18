"use client";

import React, { useEffect, useState } from "react";
import { EVENT_CONFIG } from "@/config/event";
import { cn } from "@/lib/utils";

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  completed: boolean;
}

function calculateTimeLeft(): TimeLeft {
  const target = new Date(EVENT_CONFIG.eventStartISO).getTime();
  const diff = target - Date.now();
  if (diff <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, completed: true };
  }
  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / 1000 / 60) % 60),
    seconds: Math.floor((diff / 1000) % 60),
    completed: false,
  };
}

export function CountdownTimer({
  variant = "dark",
}: {
  variant?: "dark" | "light";
}) {
  const [timeLeft, setTimeLeft] = useState<TimeLeft>(() => calculateTimeLeft());

  useEffect(() => {
    setTimeLeft(calculateTimeLeft());
    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  if (timeLeft.completed) {
    return (
      <span className="inline-block font-display text-sm font-bold uppercase tracking-[0.16em] text-[#C8102E]">
        Event Live / Completed
      </span>
    );
  }

  const units = [
    { label: "D", value: String(timeLeft.days).padStart(2, "0") },
    { label: "H", value: String(timeLeft.hours).padStart(2, "0") },
    { label: "M", value: String(timeLeft.minutes).padStart(2, "0") },
    { label: "S", value: String(timeLeft.seconds).padStart(2, "0") },
  ];

  return (
    <div
      className="inline-flex items-baseline gap-2.5 sm:gap-3.5 font-display tabular-nums"
      aria-label="Countdown to 6 January 2027"
    >
      {units.map((u, idx) => (
        <React.Fragment key={u.label}>
          <div className="flex items-baseline gap-1">
            <span
              suppressHydrationWarning
              className={cn(
                "text-2xl sm:text-3xl font-bold tracking-tight",
                variant === "dark" ? "text-white" : "text-[#111111]"
              )}
            >
              {u.value}
            </span>
            <span
              className={cn(
                "text-[10px] font-bold uppercase tracking-[0.2em]",
                variant === "dark" ? "text-white/50" : "text-[#777777]"
              )}
            >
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
