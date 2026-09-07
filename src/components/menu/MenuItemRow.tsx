"use client";

import Image from "next/image";
import { motion } from "motion/react";
import type { MenuItem } from "@/types";
import { useLocale } from "@/lib/i18n/LocaleProvider";
import { getCategory } from "@/data/categories";
import { Price } from "@/components/ui/Price";
import { useMenuModal } from "./MenuModalProvider";
import { TagPill } from "./TagPill";

export function MenuItemRow({ item, showCategory = false }: { item: MenuItem; showCategory?: boolean }) {
  const { l, locale } = useLocale();
  const { open } = useMenuModal();

  return (
    <motion.li
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
    >
      <button
        type="button"
        onClick={() => open(item)}
        className="group grid w-full grid-cols-[3.25rem_1fr_auto] items-center gap-4 py-3.5 text-start transition-colors hover:bg-surface/70 md:grid-cols-[3.75rem_1fr_auto] md:gap-5"
      >
        <span className="relative aspect-square overflow-hidden rounded-xl bg-surface-2">
          {item.image && (
            <Image
              src={item.image}
              alt=""
              fill
              sizes="64px"
              className="object-cover transition-transform duration-700 ease-out-expo group-hover:scale-110"
            />
          )}
        </span>
        <span className="min-w-0">
          <span className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <span className="font-display text-[1.15rem] leading-tight text-ink transition-colors group-hover:text-amber md:text-[1.25rem] rtl:leading-[1.4]">
              {l(item.name)}
            </span>
            <span className="text-[0.85rem] text-muted" dir={locale === "en" ? "rtl" : "ltr"} lang={locale === "en" ? "ar" : "en"}>
              {locale === "en" ? item.name.ar : item.name.en}
            </span>
            {item.tags?.map((tg) => (
              <TagPill key={tg} tag={tg} />
            ))}
          </span>
          {(item.description || showCategory) && (
            <span className="mt-1 block truncate text-[0.82rem] text-muted">
              {showCategory && <span className="text-amber">{l(getCategory(item.category).name)}</span>}
              {showCategory && item.description && " · "}
              {item.description && l(item.description)}
            </span>
          )}
        </span>
        <span className="flex flex-col items-end gap-0.5 ps-2">
          <Price value={item.price} large={item.priceLarge} className="text-[1rem] text-ink md:text-[1.05rem]" />
          {item.priceLarge && (
            <span className="text-[0.6rem] uppercase tracking-[0.14em] text-muted rtl:tracking-normal">S / L</span>
          )}
        </span>
      </button>
    </motion.li>
  );
}
