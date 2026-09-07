"use client";

import Image from "next/image";
import { motion } from "motion/react";
import type { MenuItem } from "@/types";
import { useLocale } from "@/lib/i18n/LocaleProvider";
import { Price } from "@/components/ui/Price";
import { useMenuModal } from "./MenuModalProvider";
import { TagPill } from "./TagPill";

export function MenuItemCard({ item, index = 0 }: { item: MenuItem; index?: number }) {
  const { t, l } = useLocale();
  const { open } = useMenuModal();

  return (
    <motion.button
      type="button"
      onClick={() => open(item)}
      className="group text-start"
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.8, delay: index * 0.08, ease: [0.16, 1, 0.3, 1] }}
    >
      <div className="relative aspect-[4/5] overflow-hidden rounded-[1.1rem] bg-surface-2">
        {item.image && (
          <Image
            src={item.image}
            alt={item.name.en}
            fill
            sizes="(min-width: 640px) 25vw, 100vw"
            className="object-cover transition-transform duration-[1200ms] ease-out-expo group-hover:scale-105"
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-night/70 via-transparent to-transparent opacity-80 transition-opacity duration-500 group-hover:opacity-100" />
        {item.tags && item.tags[0] && <TagPill tag={item.tags[0]} className="absolute start-3 top-3 bg-night/60 backdrop-blur-md" />}
        <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-4">
          <span className="translate-y-1 text-[0.62rem] uppercase tracking-[0.16em] text-cream/80 opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100 rtl:tracking-normal">
            {t.menu.details}
          </span>
          <Price value={item.price} large={item.priceLarge} className="font-display text-[1.35rem] text-cream" showCurrency={false} />
        </div>
      </div>
      <h4 className="mt-3 font-display text-[1.2rem] leading-tight text-ink transition-colors group-hover:text-amber rtl:leading-[1.4]">
        {l(item.name)}
      </h4>
      {item.description && <p className="mt-1 line-clamp-2 text-[0.8rem] leading-relaxed text-muted">{l(item.description)}</p>}
    </motion.button>
  );
}
