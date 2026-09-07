"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import type { Locale, Localized } from "@/types";
import { dictionary, type Dictionary } from "./dictionary";

const STORAGE_KEY = "bellissimo-locale";

/* ── A tiny external store backed by localStorage ─────────────────────── */
const listeners = new Set<() => void>();

function readLocale(): Locale {
  try {
    const v = window.localStorage.getItem(STORAGE_KEY);
    return v === "ar" ? "ar" : "en";
  } catch {
    return "en";
  }
}

function writeLocale(next: Locale) {
  try {
    window.localStorage.setItem(STORAGE_KEY, next);
  } catch {
    /* ignore */
  }
  listeners.forEach((fn) => fn());
}

function subscribe(fn: () => void) {
  listeners.add(fn);
  const onStorage = (e: StorageEvent) => e.key === STORAGE_KEY && fn();
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(fn);
    window.removeEventListener("storage", onStorage);
  };
}

const getServerSnapshot = (): Locale => "en";

/* ── Context ───────────────────────────────────────────────────────────── */
interface LocaleContextValue {
  locale: Locale;
  dir: "ltr" | "rtl";
  isRtl: boolean;
  t: Dictionary;
  setLocale: (locale: Locale) => void;
  toggleLocale: () => void;
  /** Pick the right language from a localized record. */
  l: (value: Localized | undefined) => string;
}

const LocaleContext = createContext<LocaleContextValue | null>(null);

export function LocaleProvider({ children }: { children: ReactNode }) {
  const locale = useSyncExternalStore(subscribe, readLocale, getServerSnapshot);

  useEffect(() => {
    document.documentElement.lang = locale;
    document.documentElement.dir = locale === "ar" ? "rtl" : "ltr";
  }, [locale]);

  const setLocale = useCallback((next: Locale) => writeLocale(next), []);
  const toggleLocale = useCallback(() => writeLocale(locale === "en" ? "ar" : "en"), [locale]);

  const value = useMemo<LocaleContextValue>(() => {
    const dir = locale === "ar" ? "rtl" : "ltr";
    return {
      locale,
      dir,
      isRtl: dir === "rtl",
      t: dictionary[locale],
      setLocale,
      toggleLocale,
      l: (v) => (v ? v[locale] : ""),
    };
  }, [locale, setLocale, toggleLocale]);

  return <LocaleContext.Provider value={value}>{children}</LocaleContext.Provider>;
}

export function useLocale() {
  const ctx = useContext(LocaleContext);
  if (!ctx) throw new Error("useLocale must be used within LocaleProvider");
  return ctx;
}
