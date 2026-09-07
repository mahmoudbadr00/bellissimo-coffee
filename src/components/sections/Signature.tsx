"use client";

import Image from "next/image";
import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { useLocale } from "@/lib/i18n/LocaleProvider";
import { getItem, signatureIds } from "@/data/menu";
import { getCategory } from "@/data/categories";
import { Price } from "@/components/ui/Price";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { useMenuModal } from "@/components/menu/MenuModalProvider";
import { cn } from "@/lib/utils";
import type { MenuItem } from "@/types";

const focal: Record<string, string> = {
  "lazy-cake": "28% 78%",
  "flat-white": "50% 55%",
  "iced-caramel-macchiato": "55% 50%",
};

export function Signature() {
  const { t } = useLocale();
  const items = signatureIds.map((id) => getItem(id)!).filter(Boolean);

  return (
    <section id="signature" className="relative z-10 bg-bg text-ink">
      <div className="container-x pb-10 pt-24 md:pt-32">
        <SectionHeading
          eyebrow={t.signature.eyebrow}
          title={t.signature.title}
          body={t.signature.body}
        />
      </div>

      <div className="relative">
        {items.map((item, i) => (
          <SignaturePanel key={item.id} item={item} index={i} label={t.signature.labels[i]} total={items.length} />
        ))}
      </div>
    </section>
  );
}

function SignaturePanel({
  item,
  index,
  label,
  total,
}: {
  item: MenuItem;
  index: number;
  label: string;
  total: number;
}) {
  const { t, l, locale } = useLocale();
  const { open } = useMenuModal();
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const scale = useTransform(scrollYProgress, [0, 1], [1, 0.92]);
  const radius = useTransform(scrollYProgress, [0, 1], ["0rem", "2rem"]);
  const dim = useTransform(scrollYProgress, [0, 1], [0, 0.6]);
  const imgScale = useTransform(scrollYProgress, [0, 1], [1.05, 1.2]);
  const isLast = index === total - 1;
  const category = getCategory(item.category);

  return (
    <div ref={ref} className={cn("relative h-[100svh]", !isLast && "mb-[-1px]")}
      style={{ zIndex: index + 1 }}
    >
      <motion.article
        className="sticky top-0 h-[100svh] overflow-hidden bg-night text-cream"
        style={{ scale: isLast ? 1 : scale, borderRadius: isLast ? 0 : radius }}
      >
        <motion.div className="absolute inset-0" style={{ scale: imgScale }}>
          {item.image && (
            <Image
              src={item.image}
              alt={item.name.en}
              fill
              sizes="100vw"
              className="object-cover"
              style={{ objectPosition: focal[item.id] ?? "50% 50%" }}
            />
          )}
        </motion.div>
        <div className="absolute inset-0 bg-gradient-to-t from-night via-night/45 to-night/15 lg:bg-gradient-to-r lg:from-night lg:via-night/60 lg:to-transparent" />
        <motion.div className="absolute inset-0 bg-night" style={{ opacity: isLast ? 0 : dim }} />

        <div className="container-x relative flex h-full flex-col justify-end pb-14 md:pb-20 lg:justify-center lg:pb-0">
          <div className="max-w-2xl">
            <p className="eyebrow mb-5 flex items-center gap-3 text-amber-2">
              <span className="font-latin-body">0{index + 1}</span>
              <span className="h-px w-8 bg-amber-2/60" />
              {label}
            </p>
            <h3 className="font-display text-balance text-[clamp(3rem,8vw,7.5rem)] leading-[0.95] tracking-[-0.03em] text-cream rtl:leading-[1.25] rtl:tracking-normal rtl:text-[clamp(2.6rem,6.5vw,6rem)]">
              {l(item.name)}
            </h3>
            {item.description && (
              <p className="mt-6 max-w-lg text-pretty text-[1.02rem] leading-relaxed text-cream/75 md:text-[1.1rem] rtl:text-[1.2rem]">
                {l(item.description)}
              </p>
            )}
            <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-4">
              <div>
                <span className="eyebrow block text-cream/50">{l(category.name)}</span>
                <Price
                  value={item.price}
                  large={item.priceLarge}
                  className="mt-1 font-display text-[2rem] text-cream"
                />
              </div>
              <button
                type="button"
                onClick={() => open(item)}
                className="group inline-flex items-center gap-2 border-b border-cream/30 pb-1 text-[0.72rem] font-semibold uppercase tracking-[0.18em] text-cream transition-colors hover:border-amber hover:text-amber rtl:text-[0.9rem] rtl:tracking-normal"
              >
                {t.signature.view}
                <ArrowUpRight className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 rtl:-scale-x-100" />
              </button>
            </div>
          </div>
          <p className="pointer-events-none absolute bottom-8 end-[clamp(1.25rem,4vw,4rem)] hidden font-latin text-[0.85rem] italic text-cream/40 lg:block rtl:not-italic">
            <span dir={locale === "en" ? "rtl" : "ltr"}>{locale === "en" ? item.name.ar : item.name.en}</span>
          </p>
        </div>
      </motion.article>
    </div>
  );
}
