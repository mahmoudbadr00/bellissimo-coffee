"use client";

import { motion, type Variants } from "motion/react";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

/*
 * Reduced motion: the server (and the hydration pass) always render the
 * hidden starting state so the HTML matches. Once the real preference is
 * known, `animate` jumps straight to the visible state with no transition,
 * so those visitors see the content immediately instead of an entrance.
 */
const INSTANT = { duration: 0 } as const;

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
  const reduced = usePrefersReducedMotion();
  const Comp = motion[as];
  return (
    <Comp
      className={className}
      initial={{ opacity: 0, y }}
      animate={reduced ? { opacity: 1, y: 0 } : undefined}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once, amount }}
      transition={reduced ? INSTANT : { duration: 1, delay, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </Comp>
  );
}

type Custom = { d: number; instant: boolean };

const lineVariants: Variants = {
  hidden: { y: "110%", rotate: 2 },
  visible: ({ d, instant }: Custom) => ({
    y: 0,
    rotate: 0,
    transition: instant ? INSTANT : { duration: 1.1, delay: d * 0.09, ease: [0.16, 1, 0.3, 1] },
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
  const reduced = usePrefersReducedMotion();
  const lines = text.split("\n");
  const MotionTag = motion[Tag];
  return (
    <MotionTag
      className={cn(className)}
      initial="hidden"
      animate={reduced ? "visible" : undefined}
      whileInView="visible"
      viewport={{ once: true, amount: 0.3 }}
    >
      {lines.map((line, i) => (
        <span key={i} className="block overflow-hidden pb-[0.12em] -mb-[0.12em]">
          <motion.span
            className={cn("block origin-[0_100%]", lineClassName)}
            custom={{ d: i + delay, instant: reduced } satisfies Custom}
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
  visible: ({ d, instant }: Custom) => ({
    clipPath: "inset(0 0 0 0)",
    transition: instant ? INSTANT : { duration: 1.3, delay: d, ease: [0.76, 0, 0.24, 1] },
  }),
});

const zoomVariants: Variants = {
  hidden: { scale: 1.25 },
  visible: ({ d, instant }: Custom) => ({
    scale: 1,
    transition: instant ? INSTANT : { duration: 1.6, delay: d, ease: [0.16, 1, 0.3, 1] },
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
  const reduced = usePrefersReducedMotion();
  const hidden =
    direction === "up"
      ? "inset(100% 0 0 0)"
      : direction === "left"
        ? "inset(0 100% 0 0)"
        : "inset(0 0 0 100%)";
  const custom: Custom = { d: delay, instant: reduced };
  return (
    <motion.div
      className={cn("relative", className)}
      initial="hidden"
      animate={reduced ? "visible" : undefined}
      whileInView="visible"
      viewport={{ once: true, amount: 0.25 }}
    >
      <motion.div
        className="absolute inset-0 overflow-hidden rounded-[inherit]"
        variants={wipeVariants(hidden)}
        custom={custom}
      >
        {/* `relative` so a next/image `fill` child has a positioned parent. */}
        <motion.div className="relative h-full w-full" variants={zoomVariants} custom={custom}>
          {children}
        </motion.div>
      </motion.div>
    </motion.div>
  );
}
