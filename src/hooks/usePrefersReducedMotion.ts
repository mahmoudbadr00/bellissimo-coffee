"use client";

import { useSyncExternalStore } from "react";

const QUERY = "(prefers-reduced-motion: reduce)";

function subscribe(onChange: () => void) {
  const mql = window.matchMedia(QUERY);
  mql.addEventListener("change", onChange);
  return () => mql.removeEventListener("change", onChange);
}

const getSnapshot = () => window.matchMedia(QUERY).matches;
// The server can't know the visitor's setting, so it always renders the
// animated version. React uses this same value while hydrating, then
// re-renders with the real preference, so server and client HTML match.
const getServerSnapshot = () => false;

/**
 * Hydration-safe replacement for motion's useReducedMotion, which reads the
 * media query on the first client render and makes it differ from the
 * server HTML for visitors who have reduced motion turned on.
 */
export function usePrefersReducedMotion(): boolean {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}
