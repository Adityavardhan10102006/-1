"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

export function FloatingCtaDock() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > 420);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ y: 40, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 40, opacity: 0 }}
          transition={{ duration: 0.28, ease: "easeOut" }}
          className="fixed bottom-5 left-1/2 z-50 -translate-x-1/2 w-[calc(100%-2rem)] max-w-md"
        >
          <Link
            href="/register"
            className="group flex items-center justify-between rounded-full bg-[#C8102E] px-6 py-3.5 text-white shadow-[0_14px_40px_rgba(200,16,46,0.45)] ring-1 ring-white/20 backdrop-blur-md transition-all hover:bg-[#A50E26] hover:scale-[1.015]"
          >
            <span className="inline-flex items-center gap-2 font-display text-sm font-bold tracking-tight">
              Register now
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </span>
            <span className="font-mono text-[11px] font-semibold tracking-wider text-white/90">
              6 &amp; 7 January 2027
            </span>
          </Link>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
