"use client";

import type { ItemTag } from "@/types";
import { useLocale } from "@/lib/i18n/LocaleProvider";
import { cn } from "@/lib/utils";

export function TagPill({ tag, className }: { tag: ItemTag; className?: string }) {
  const { t } = useLocale();
  const label = tag === "recommended" ? t.menu.recommended : tag === "signature" ? t.menu.signature : t.menu.seasonal;
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full px-2.5 py-1 text-[0.6rem] font-semibold uppercase tracking-[0.16em] rtl:text-[0.75rem] rtl:tracking-normal",
        tag === "recommended" && "bg-amber/15 text-amber",
        tag === "signature" && "bg-brick/15 text-brick-2",
        tag === "seasonal" && "bg-emerald-500/15 text-emerald-500",
        className,
      )}
    >
      {label}
    </span>
  );
}
