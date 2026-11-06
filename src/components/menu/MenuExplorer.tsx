"use client";

import Image from "next/image";
import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Search, X } from "lucide-react";
import { useLocale } from "@/lib/i18n/LocaleProvider";
import { categories, subcategories } from "@/data/categories";
import { menu } from "@/data/menu";
import { placeImages } from "@/data/gallery";
import { cafe } from "@/data/cafe";
import { Reveal } from "@/components/ui/Reveal";
import { scrollToId } from "@/components/layout/SmoothScroll";
import { cn, formatNumber } from "@/lib/utils";
import type { CategoryId, MenuItem } from "@/types";
import { MenuItemRow } from "./MenuItemRow";
import { MenuItemCard } from "./MenuItemCard";

export function MenuExplorer() {
  const { t, l, locale } = useLocale();
  const [query, setQuery] = useState("");
  const [active, setActive] = useState<CategoryId>("hot");
  const sectionRefs = useRef<Partial<Record<CategoryId, HTMLElement | null>>>({});

  const q = query.trim().toLowerCase();
  const results = useMemo(() => {
    if (!q) return null;
    return menu.filter(
      (m) =>
        m.name.en.toLowerCase().includes(q) ||
        m.name.ar.includes(q) ||
        m.description?.en.toLowerCase().includes(q) ||
        m.description?.ar.includes(q),
    );
  }, [q]);

  useEffect(() => {
    if (results) return;
    const observers = categories.map((c) => {
      const el = sectionRefs.current[c.id];
      if (!el) return null;
      const io = new IntersectionObserver(
        ([entry]) => entry.isIntersecting && setActive(c.id),
        { rootMargin: "-35% 0px -55% 0px", threshold: 0 },
      );
      io.observe(el);
      return io;
    });
    return () => observers.forEach((o) => o?.disconnect());
  }, [results]);

  useEffect(() => {
    // Jump to a hash target (/menu#cakes) once mounted.
    const hash = window.location.hash.slice(1);
    if (hash && categories.some((c) => c.id === hash)) {
      setTimeout(() => scrollToId(hash, -140), 900);
    }
  }, []);

  return (
    <div className="bg-bg text-ink">
      {/* Header */}
      <header className="relative overflow-hidden bg-night pt-32 text-cream md:pt-40">
        <Image
          src={placeImages.bar}
          alt=""
          fill
          loading="eager"
          fetchPriority="high"
          sizes="100vw"
          className="object-cover object-[50%_60%] opacity-40"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-night/40 via-night/70 to-night" />
        <div className="container-x relative pb-14 md:pb-20">
          <Reveal as="span" className="eyebrow block" y={10}>
            {cafe.name.en} · Benha
          </Reveal>
          <Reveal as="h1" delay={0.05} className="mt-5 font-display text-[clamp(3rem,7vw,6.5rem)] leading-[0.98] tracking-[-0.03em] rtl:leading-[1.25] rtl:tracking-normal">
            {t.menu.pageTitle}
          </Reveal>
          <Reveal as="p" delay={0.15} className="mt-5 max-w-xl text-pretty text-[1.05rem] text-cream/70 rtl:text-[1.15rem]">
            {t.menu.pageSub}
          </Reveal>
          <Reveal delay={0.25} className="mt-8 flex flex-wrap gap-x-8 gap-y-3 text-[0.75rem] uppercase tracking-[0.16em] text-cream/60 rtl:tracking-normal rtl:text-[0.9rem]">
            <span>
              <span className="font-latin-body text-cream">{formatNumber(cafe.menuItemCount, locale)}</span> {t.menu.items}
            </span>
            <span>
              <span className="font-latin-body text-cream" dir="ltr">
                {cafe.priceRange.min} – {cafe.priceRange.max}
              </span>{" "}
              {t.menu.egp}
            </span>
            <span>
              {formatNumber(categories.length, locale)} {locale === "en" ? "sections" : "أقسام"}
            </span>
          </Reveal>
        </div>
      </header>

      {/* Sticky toolbar */}
      <div className="sticky top-[4.4rem] z-30 border-b border-line bg-bg/85 backdrop-blur-xl md:top-[4.9rem]">
        <div className="container-x flex items-center gap-3 py-3">
          <nav aria-label="Menu sections" className="no-scrollbar -ms-2 flex flex-1 items-center gap-1 overflow-x-auto ps-2">
            {categories.map((c) => (
              <button
                key={c.id}
                type="button"
                onClick={() => {
                  setQuery("");
                  scrollToId(c.id, -130);
                }}
                className={cn(
                  "relative shrink-0 rounded-full px-3.5 py-2 text-[0.7rem] font-semibold uppercase tracking-[0.14em] transition-colors rtl:text-[0.88rem] rtl:tracking-normal",
                  !results && active === c.id ? "text-night" : "text-muted hover:text-ink",
                )}
                aria-current={!results && active === c.id ? "true" : undefined}
              >
                {!results && active === c.id && (
                  <motion.span
                    layoutId="menu-chip"
                    className="absolute inset-0 rounded-full bg-amber"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                  />
                )}
                <span className="relative">{l(c.name)}</span>
              </button>
            ))}
          </nav>
          <label className="relative flex h-10 w-[11rem] shrink-0 items-center rounded-full border border-line bg-surface px-3 transition-colors focus-within:border-amber md:w-[16rem]">
            <Search className="size-4 shrink-0 text-muted" />
            <span className="sr-only">{t.menu.search}</span>
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={t.menu.searchPlaceholder}
              className="w-full bg-transparent px-2 text-[0.85rem] text-ink outline-none placeholder:text-muted/70"
            />
            {query && (
              <button type="button" onClick={() => setQuery("")} aria-label={t.menu.clear} className="text-muted hover:text-ink">
                <X className="size-4" />
              </button>
            )}
          </label>
        </div>
      </div>

      <AnimatePresence mode="wait" initial={false}>
        {results ? (
          <motion.div
            key="results"
            className="container-x py-12"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
          >
            <p className="eyebrow mb-6">
              {t.menu.showing} {formatNumber(results.length, locale)} {t.menu.of} {formatNumber(menu.length, locale)}
            </p>
            {results.length ? (
              <ul className="divide-y divide-line border-y border-line">
                {results.map((item) => (
                  <MenuItemRow key={item.id} item={item} showCategory />
                ))}
              </ul>
            ) : (
              <p className="py-20 text-center font-display text-[1.6rem] text-muted">{t.menu.noResults}</p>
            )}
          </motion.div>
        ) : (
          <motion.div key="sections" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            {categories.map((c, i) => (
              <CategorySection
                key={c.id}
                categoryId={c.id}
                index={i}
                ref={(el) => {
                  sectionRefs.current[c.id] = el;
                }}
              />
            ))}
            <p className="container-x pb-20 pt-4 text-[0.78rem] text-muted">{t.menu.seasonalNote}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function CategorySection({
  categoryId,
  index,
  ref,
}: {
  categoryId: CategoryId;
  index: number;
  ref: (el: HTMLElement | null) => void;
}) {
  const { t, l, locale } = useLocale();
  const category = categories.find((c) => c.id === categoryId)!;
  const items = menu.filter((m) => m.category === categoryId);
  const subs = subcategories.filter((s) => s.category === categoryId);
  const featured = items.filter((m) => m.featured).slice(0, 3);
  const featuredIds = new Set(featured.map((f) => f.id));
  const rest = items.filter((m) => !featuredIds.has(m.id));
  const min = Math.min(...items.map((m) => m.price));
  const max = Math.max(...items.map((m) => m.priceLarge ?? m.price));

  const grouped: { title?: string; items: MenuItem[] }[] = subs.length
    ? subs.map((s) => ({ title: l(s.name), items: rest.filter((m) => m.subcategory === s.id) }))
    : [{ items: rest }];

  return (
    <section
      id={categoryId}
      ref={ref}
      className={cn("scroll-mt-40 border-b border-line", index % 2 === 1 && "bg-bg-2")}
    >
      <div className="container-x py-16 md:py-24">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Category cover + intro */}
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-40">
              <Reveal className="relative aspect-[4/5] overflow-hidden rounded-[1.25rem] bg-surface-2 lg:aspect-[3/4]">
                <Image src={category.cover} alt={category.name.en} fill sizes="(min-width: 1024px) 30vw, 100vw" className="object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-night/85 via-night/20 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-6 text-cream">
                  <span className="font-latin-body text-[0.62rem] tracking-[0.2em] text-amber-2">
                    {String(index + 1).padStart(2, "0")} / {String(categories.length).padStart(2, "0")}
                  </span>
                  <h2 className="mt-2 font-display text-[clamp(2rem,3vw,3rem)] leading-[1.02] rtl:leading-[1.3]">{l(category.name)}</h2>
                  <p className="mt-2 text-[0.85rem] text-cream/75">{l(category.tagline)}</p>
                </div>
              </Reveal>
              <Reveal delay={0.1} className="mt-5 flex items-center justify-between text-[0.72rem] uppercase tracking-[0.16em] text-muted rtl:tracking-normal rtl:text-[0.85rem]">
                <span>
                  {formatNumber(items.length, locale)} {t.menu.items}
                </span>
                <span className="font-latin-body" dir="ltr">
                  {min} – {max} {t.menu.egp}
                </span>
              </Reveal>
            </div>
          </div>

          <div className="lg:col-span-8">
            {featured.length > 0 && (
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                {featured.map((item, i) => (
                  <MenuItemCard key={item.id} item={item} index={i} />
                ))}
              </div>
            )}
            {grouped.map((g, gi) => (
              <div key={g.title ?? gi} className={cn(featured.length > 0 || gi > 0 ? "mt-10" : "")}>
                {g.title && <h3 className="eyebrow mb-3">{g.title}</h3>}
                <ul className="divide-y divide-line border-y border-line">
                  {g.items.map((item) => (
                    <MenuItemRow key={item.id} item={item} />
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

