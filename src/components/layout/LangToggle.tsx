"use client";

import { useLocale } from "@/lib/i18n/LocaleProvider";
import { cn } from "@/lib/utils";

export function LangToggle({ className, tone = "auto" }: { className?: string; tone?: "auto" | "light" }) {
  const { t, toggleLocale, locale } = useLocale();
  return (
    <button
      type="button"
      onClick={toggleLocale}
      aria-label={t.nav.switchLangAria}
      lang={locale === "en" ? "ar" : "en"}
      className={cn(
        "inline-flex h-10 items-center justify-center rounded-full border px-4 text-[0.78rem] font-semibold transition-colors duration-500",
        locale === "en" ? "font-body-ar" : "font-latin-body uppercase tracking-[0.16em] text-[0.68rem]",
        tone === "light"
          ? "border-white/15 text-cream hover:border-amber hover:text-amber"
          : "border-line text-ink hover:border-amber hover:text-amber",
        className,
      )}
      style={locale === "en" ? { fontFamily: "var(--font-body-ar)" } : undefined}
    >
      {t.nav.switchLang}
    </button>
  );
}
