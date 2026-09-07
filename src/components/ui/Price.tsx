"use client";

import { useLocale } from "@/lib/i18n/LocaleProvider";
import { cn } from "@/lib/utils";

export function Price({
  value,
  large,
  className,
  showCurrency = true,
}: {
  value: number;
  large?: number;
  className?: string;
  showCurrency?: boolean;
}) {
  const { t } = useLocale();
  return (
    <span className={cn("font-latin-body tabular-nums", className)} dir="ltr">
      {value}
      {large ? ` / ${large}` : ""}
      {showCurrency && (
        <span className="ms-1 text-[0.7em] uppercase tracking-[0.12em] text-muted">
          {t.menu.egp}
        </span>
      )}
    </span>
  );
}
