"use client";

import { motion, useReducedMotion, type Variants } from "motion/react";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface RevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  once?: boolean;
  amount?: number;
  as?: "div" | "span" | "p" | "h1" | "h2" | "h3" | "li";
}

/** Fade + rise on enter. */
export function Reveal({
  children,
  className,
  delay = 0,
  y = 28,
  once = true,
  amount = 0.25,
  as = "div",
}: RevealProps) {
  const reduced = useReducedMotion();
  const Comp = motion[as];
  return (
    <Comp
      className={className}
      initial={reduced ? false : { opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once, amount }}
      transition={{ duration: 1, delay, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </Comp>
  );
}

const lineVariants: Variants = {
  hidden: { y: "110%", rotate: 2 },
  visible: (i: number) => ({
    y: 0,
    rotate: 0,
    transition: { duration: 1.1, delay: i * 0.09, ease: [0.16, 1, 0.3, 1] },
  }),
};

/**
 * Splits text on `\n` and reveals each line with a masked rise.
 * The in-view trigger lives on the unclipped parent and propagates to the
 * clipped lines through variants, so the observer always sees the element.
 */
export function RevealLines({
  text,
  className,
  lineClassName,
  delay = 0,
  as: Tag = "h2",
}: {
  text: string;
  className?: string;
  lineClassName?: string;
  delay?: number;
  as?: "h1" | "h2" | "h3" | "p";
}) {
  const reduced = useReducedMotion();
  const lines = text.split("\n");
  const MotionTag = motion[Tag];
  return (
    <MotionTag
      className={cn(className)}
      initial={reduced ? false : "hidden"}
      whileInView="visible"
      viewport={{ once: true, amount: 0.3 }}
    >
      {lines.map((line, i) => (
        <span key={i} className="block overflow-hidden pb-[0.12em] -mb-[0.12em]">
          <motion.span
            className={cn("block origin-[0_100%]", lineClassName)}
            custom={i + delay}
            variants={lineVariants}
          >
            {line}
          </motion.span>
        </span>
      ))}
    </MotionTag>
  );
}

const wipeVariants = (hidden: string): Variants => ({
  hidden: { clipPath: hidden },
  visible: (d: number) => ({
    clipPath: "inset(0 0 0 0)",
    transition: { duration: 1.3, delay: d, ease: [0.76, 0, 0.24, 1] },
  }),
});

const zoomVariants: Variants = {
  hidden: { scale: 1.25 },
  visible: (d: number) => ({
    scale: 1,
    transition: { duration: 1.6, delay: d, ease: [0.16, 1, 0.3, 1] },
  }),
};

/** Image wrapper that reveals via a clip-path wipe and slight scale. */
export function RevealImage({
  children,
  className,
  delay = 0,
  direction = "up",
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  direction?: "up" | "left" | "right";
}) {
  const reduced = useReducedMotion();
  const hidden =
    direction === "up"
      ? "inset(100% 0 0 0)"
      : direction === "left"
        ? "inset(0 100% 0 0)"
        : "inset(0 0 0 100%)";
  return (
    <motion.div
      className={cn("relative", className)}
      initial={reduced ? false : "hidden"}
      whileInView="visible"
      viewport={{ once: true, amount: 0.25 }}
    >
      <motion.div
        className="absolute inset-0 overflow-hidden rounded-[inherit]"
        variants={wipeVariants(hidden)}
        custom={delay}
      >
        <motion.div className="h-full w-full" variants={zoomVariants} custom={delay}>
          {children}
        </motion.div>
      </motion.div>
    </motion.div>
  );
}
