"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "motion/react";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { useLocale } from "@/lib/i18n/LocaleProvider";
import { categories } from "@/data/categories";
import { getItem, itemsByCategory, mostRecommendedIds } from "@/data/menu";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";
import { Price } from "@/components/ui/Price";
import { useMenuModal } from "@/components/menu/MenuModalProvider";
import { cn, formatNumber } from "@/lib/utils";
import type { MenuCategory } from "@/types";

const tileLayout: Record<MenuCategory["id"], string> = {
  hot: "md:col-span-2 md:row-span-2 aspect-[4/5] md:aspect-auto",
  cold: "aspect-[4/5] md:aspect-auto",
  bakery: "aspect-[4/5] md:aspect-auto",
  waffles: "aspect-[4/5] md:aspect-auto",
  tarts: "aspect-[4/5] md:aspect-auto",
  cakes: "md:col-span-2 aspect-[4/5] md:aspect-auto",
};

export function MenuPreview() {
  const { t, l, locale } = useLocale();
  const { open } = useMenuModal();
  const recommended = mostRecommendedIds.map((id) => getItem(id)!).filter(Boolean);

  return (
    <section id="menu" className="relative z-10 bg-bg text-ink">
      <div className="container-x py-24 md:py-32">
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <SectionHeading eyebrow={t.menu.eyebrow} title={t.menu.title} body={t.menu.body} />
          <Reveal delay={0.2} className="shrink-0">
            <Button href="/menu" variant="outline" icon={<ArrowRight className="size-4" />}>
              {t.menu.viewAll}
            </Button>
          </Reveal>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-3 md:auto-rows-[18rem] md:grid-cols-4 lg:auto-rows-[20rem] xl:auto-rows-[22rem]">
          {categories.map((c, i) => {
            const items = itemsByCategory(c.id);
            const min = Math.min(...items.map((m) => m.price));
            return (
              <motion.div
                key={c.id}
                className={cn("group relative overflow-hidden rounded-[1.25rem] bg-surface-2", tileLayout[c.id])}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.9, delay: i * 0.06, ease: [0.16, 1, 0.3, 1] }}
              >
                <Link href={`/menu#${c.id}`} className="absolute inset-0 block focus-visible:outline-amber">
                  <Image
                    src={c.cover}
                    alt={c.name.en}
                    fill
                    sizes="(min-width: 768px) 50vw, 100vw"
                    className="object-cover transition-transform duration-[1400ms] ease-out-expo group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-night/90 via-night/35 to-night/5 transition-opacity duration-700 group-hover:opacity-90" />
                  <div className="absolute inset-0 flex flex-col justify-between p-5 text-cream md:p-6">
                    <div className="flex items-start justify-between">
                      <span className="font-latin-body text-[0.62rem] font-semibold uppercase tracking-[0.2em] text-cream/70">
                        {formatNumber(items.length, locale)} {t.menu.items}
                      </span>
                      <span className="inline-flex size-9 items-center justify-center rounded-full border border-white/20 bg-black/20 backdrop-blur-md transition-all duration-500 group-hover:border-amber group-hover:bg-amber group-hover:text-night">
                        <ArrowUpRight className="size-4 rtl:-scale-x-100" />
                      </span>
                    </div>
                    <div>
                      <h3
                        className={cn(
                          "font-display leading-[1.02] text-cream rtl:leading-[1.3]",
                          c.id === "hot" ? "text-[clamp(2rem,4vw,3.6rem)]" : "text-[clamp(1.6rem,2.4vw,2.2rem)]",
                        )}
                      >
                        {l(c.name)}
                      </h3>
                      <p className="mt-2 line-clamp-2 max-w-md text-[0.85rem] leading-relaxed text-cream/70">
                        {l(c.tagline)}
                      </p>
                      <p className="mt-3 text-[0.72rem] uppercase tracking-[0.16em] text-amber-2 rtl:tracking-normal rtl:text-[0.85rem]">
                        {t.menu.from} <Price value={min} className="text-cream" />
                      </p>
                    </div>
                  </div>
                </Link>
              </motion.div>
            );
          })}
        </div>

        {/* Most recommended rail */}
        <div className="mt-20">
          <div className="mb-6 flex items-end justify-between gap-4">
            <Reveal>
              <span className="eyebrow">{t.menu.mostRecommended}</span>
              <p className="mt-2 font-display text-[1.6rem] leading-tight text-ink md:text-[2rem]">
                {t.reviews.eyebrow}
              </p>
            </Reveal>
          </div>
          <div className="no-scrollbar -mx-[clamp(1.25rem,4vw,4rem)] flex snap-x snap-mandatory gap-4 overflow-x-auto px-[clamp(1.25rem,4vw,4rem)] pb-4">
            {recommended.map((item, i) => (
              <motion.button
                key={item.id}
                type="button"
                onClick={() => open(item)}
                className="group w-[16rem] shrink-0 snap-start text-start md:w-[18.5rem]"
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.8, delay: i * 0.06, ease: [0.16, 1, 0.3, 1] }}
              >
                <div className="relative aspect-[4/5] overflow-hidden rounded-[1.1rem] bg-surface-2">
                  {item.image && (
                    <Image
                      src={item.image}
                      alt={item.name.en}
                      fill
                      sizes="300px"
                      className="object-cover transition-transform duration-[1200ms] ease-out-expo group-hover:scale-105"
                    />
                  )}
                  <span className="absolute start-3 top-3 rounded-full bg-night/60 px-2.5 py-1 font-latin-body text-[0.6rem] font-semibold uppercase tracking-[0.18em] text-cream backdrop-blur-md">
                    0{i + 1}
                  </span>
                  <div className="absolute inset-x-0 bottom-0 translate-y-2 bg-gradient-to-t from-night/85 to-transparent p-4 pt-10 opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
                    <span className="text-[0.68rem] uppercase tracking-[0.16em] text-amber-2 rtl:tracking-normal">
                      {t.menu.details} →
                    </span>
                  </div>
                </div>
                <div className="mt-3.5 flex items-baseline justify-between gap-3">
                  <h4 className="font-display text-[1.25rem] leading-tight text-ink transition-colors group-hover:text-amber">
                    {l(item.name)}
                  </h4>
                  <Price value={item.price} large={item.priceLarge} className="text-[0.95rem] text-ink" />
                </div>
                <p className="mt-1 text-[0.8rem] text-muted">{l(categories.find((c) => c.id === item.category)!.name)}</p>
              </motion.button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
