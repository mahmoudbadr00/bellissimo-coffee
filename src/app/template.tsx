"use client";

import { motion } from "motion/react";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";
import type { ReactNode } from "react";

/** Curtain reveal on every route entry: the room's darkness lifting. */
export default function Template({ children }: { children: ReactNode }) {
  const reduced = usePrefersReducedMotion();
  return (
    <>
      {!reduced && (
        <motion.div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-[90] flex items-center justify-center bg-night"
          initial={{ clipPath: "inset(0 0 0 0)" }}
          animate={{ clipPath: "inset(0 0 100% 0)" }}
          transition={{ duration: 1.1, ease: [0.76, 0, 0.24, 1], delay: 0.1 }}
        >
          <motion.span
            className="font-latin text-[clamp(2rem,6vw,4.5rem)] italic text-cream"
            initial={{ opacity: 1, y: 0 }}
            animate={{ opacity: 0, y: -30 }}
            transition={{ duration: 0.6, ease: "easeInOut", delay: 0.25 }}
          >
            Bellissimo
          </motion.span>
        </motion.div>
      )}
      {children}
    </>
  );
}
