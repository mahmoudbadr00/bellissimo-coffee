"use client";

import { useOpenNow } from "@/hooks/useOpenNow";
import { useLocale } from "@/lib/i18n/LocaleProvider";
import { cn } from "@/lib/utils";

export function OpenBadge({ className, tone = "dark" }: { className?: string; tone?: "dark" | "auto" }) {
  const open = useOpenNow();
  const { t } = useLocale();
  const label =
    open === null ? t.hero.daily : open ? t.hero.openNow : t.hero.closedNow;
  const detail = open === null ? "" : open ? t.hero.closesAt : t.hero.opensAt;

  return (
    <span
      className={cn(
        "inline-flex items-center gap-2.5 rounded-full border px-3.5 py-1.5 text-[0.7rem] font-semibold uppercase tracking-[0.16em] backdrop-blur-md rtl:tracking-normal rtl:text-[0.85rem]",
        tone === "dark"
          ? "border-white/15 bg-black/25 text-cream"
          : "border-line bg-surface/70 text-ink",
        className,
      )}
      aria-live="polite"
    >
      <span
        className={cn(
          "pulse-dot relative inline-block size-2 rounded-full",
          open === false ? "bg-brick-2 text-brick-2" : "bg-emerald-400 text-emerald-400",
        )}
      />
      {label}
      {detail && <span className="font-normal normal-case tracking-normal opacity-70">· {detail}</span>}
    </span>
  );
}
