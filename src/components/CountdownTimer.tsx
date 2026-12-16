"use client";

import React, { useEffect, useState } from "react";
import { EVENT_CONFIG } from "@/config/event";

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

export function CountdownTimer() {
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
      className="inline-flex items-baseline gap-3 sm:gap-4 font-display tabular-nums"
      aria-label="Countdown to 6 January 2027"
    >
      {units.map((u, idx) => (
        <React.Fragment key={u.label}>
          <div className="flex items-baseline gap-1">
            <span
              suppressHydrationWarning
              className="text-2xl sm:text-3xl font-bold tracking-tight text-[#111111]"
            >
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
