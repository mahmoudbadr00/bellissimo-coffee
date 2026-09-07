"use client";

import { Star, ArrowUpRight } from "lucide-react";
import { motion } from "motion/react";
import { useLocale } from "@/lib/i18n/LocaleProvider";
import { cafe } from "@/data/cafe";
import { location } from "@/data/location";
import { reviews, reviewTags } from "@/data/reviews";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { formatNumber } from "@/lib/utils";

export function Reviews() {
  const { t, l, locale } = useLocale();

  return (
    <section id="reviews" className="relative z-10 bg-bg-2 text-ink">
      <div className="container-x py-24 md:py-32">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SectionHeading eyebrow={t.reviews.eyebrow} title={t.reviews.title} />
            <Reveal delay={0.2} className="mt-10 flex items-end gap-5">
              <span className="font-latin text-[clamp(4rem,8vw,7rem)] leading-none tracking-[-0.04em] text-ink" dir="ltr">
                {cafe.googleRating}
              </span>
              <div className="pb-2">
                <div className="flex gap-0.5 text-amber">
                  {[0, 1, 2, 3].map((i) => (
                    <Star key={i} className="size-4 fill-current" />
                  ))}
                  <Star className="size-4 fill-current opacity-40" />
                </div>
                <p className="mt-2 text-[0.85rem] text-muted">
                  {formatNumber(cafe.googleReviewCount, locale)} {t.reviews.count} · {t.reviews.rating}
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.3} className="mt-10">
              <p className="eyebrow mb-4">{t.reviews.tags}</p>
              <ul className="flex flex-wrap gap-2">
                {reviewTags.map((tag) => (
                  <li
                    key={tag.label.en}
                    className="inline-flex items-center gap-2 rounded-full border border-line px-3.5 py-1.5 text-[0.8rem] text-ink/85"
                  >
                    {l(tag.label)}
                    <span className="font-latin-body text-[0.68rem] text-amber">×{tag.count}</span>
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal delay={0.4} className="mt-10">
              <a
                href={location.businessProfileUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2 border-b border-line-strong pb-1 text-[0.72rem] font-semibold uppercase tracking-[0.18em] text-ink transition-colors hover:border-amber hover:text-amber rtl:text-[0.9rem] rtl:tracking-normal"
              >
                {t.reviews.readAll}
                <ArrowUpRight className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 rtl:-scale-x-100" />
              </a>
              <p className="mt-4 max-w-xs text-[0.72rem] leading-relaxed text-muted">{t.reviews.note}</p>
            </Reveal>
          </div>

          <div className="lg:col-span-8">
            <div className="columns-1 gap-4 md:columns-2 xl:columns-3">
              {reviews.map((r, i) => (
                <motion.figure
                  key={r.id}
                  className="mb-4 break-inside-avoid rounded-[1.25rem] border border-line bg-surface p-6 md:p-7"
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.8, delay: (i % 3) * 0.08, ease: [0.16, 1, 0.3, 1] }}
                >
                  <div className="flex gap-0.5 text-amber">
                    {Array.from({ length: r.rating }).map((_, s) => (
                      <Star key={s} className="size-3.5 fill-current" />
                    ))}
                  </div>
                  <blockquote className="mt-4 font-display text-[1.25rem] leading-snug text-ink rtl:leading-[1.6]">
                    “{l(r.quote)}”
                  </blockquote>
                  <figcaption className="mt-5 flex items-center gap-3 border-t border-line pt-4">
                    <span className="inline-flex size-8 items-center justify-center rounded-full bg-amber/15 font-latin text-[0.85rem] italic text-amber">
                      {r.author.charAt(0)}
                    </span>
                    <div>
                      <p className="text-[0.85rem] font-semibold text-ink">{r.author}</p>
                      {l(r.meta) && <p className="text-[0.7rem] text-muted">{l(r.meta)}</p>}
                    </div>
                  </figcaption>
                </motion.figure>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
