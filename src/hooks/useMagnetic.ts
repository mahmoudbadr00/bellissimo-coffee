"use client";

import { useCallback, useRef } from "react";
import { useMotionValue, useSpring } from "motion/react";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

/**
 * Magnetic hover: the element eases toward the pointer while hovered.
 * Returns spring-backed x/y motion values, pointer handlers and a callback
 * ref (the element ref itself stays private to the hook).
 */
export function useMagnetic(strength = 0.35) {
  const el = useRef<HTMLElement | null>(null);
  const reduced = usePrefersReducedMotion();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 220, damping: 18, mass: 0.4 });
  const sy = useSpring(y, { stiffness: 220, damping: 18, mass: 0.4 });

  const attach = useCallback((node: HTMLElement | null) => {
    el.current = node;
  }, []);

  const onPointerMove = useCallback(
    (e: React.PointerEvent<HTMLElement>) => {
      if (reduced || e.pointerType !== "mouse") return;
      const node = el.current;
      if (!node) return;
      const r = node.getBoundingClientRect();
      x.set((e.clientX - (r.left + r.width / 2)) * strength);
      y.set((e.clientY - (r.top + r.height / 2)) * strength);
    },
    [reduced, strength, x, y],
  );

  const onPointerLeave = useCallback(() => {
    x.set(0);
    y.set(0);
  }, [x, y]);

  return { attach, x: sx, y: sy, onPointerMove, onPointerLeave };
}
