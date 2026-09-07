"use client";

import Image from "next/image";
import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { useLocale } from "@/lib/i18n/LocaleProvider";
import { placeImages } from "@/data/gallery";
import { hours, bestTime } from "@/data/hours";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";

const phaseImages = [
  { src: placeImages.icedCup, alt: "An iced latte beside a laptop in the morning light", pos: "object-[50%_60%]" },
  { src: placeImages.longTable, alt: "The long communal table in the afternoon", pos: "object-center" },
  { src: placeImages.facade, alt: "The facade glowing after dark", pos: "object-[50%_45%]" },
];

export function DayToNight() {
  const { t, l } = useLocale();
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const veil = useTransform(scrollYProgress, [0.15, 0.85], [0, 1]);
  const sun = useTransform(scrollYProgress, [0, 1], ["-10%", "110%"]);

  return (
    <section id="day" ref={ref} className="relative z-10 overflow-hidden bg-bg-2 text-ink">
      {/* The room getting darker as you scroll. */}
      <motion.div className="pointer-events-none absolute inset-0 bg-night" style={{ opacity: veil }} aria-hidden="true" />
      <motion.div
        className="pointer-events-none absolute -top-40 size-[34rem] rounded-full bg-amber/25 blur-[120px]"
        style={{ left: sun }}
        aria-hidden="true"
      />

      <div className="container-x relative py-24 md:py-32">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <SectionHeading eyebrow={t.day.eyebrow} title={t.day.title} />
          <Reveal delay={0.2} className="max-w-sm text-[0.9rem] leading-relaxed text-muted">
            {l(bestTime)}
          </Reveal>
        </div>

        <div className="mt-14 grid gap-4 md:grid-cols-3">
          {t.day.phases.map((phase, i) => (
            <motion.article
              key={phase.title}
              className="group relative aspect-[3/4] overflow-hidden rounded-[1.25rem] bg-night text-cream md:aspect-[4/5] lg:aspect-[3/4]"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 1, delay: i * 0.12, ease: [0.16, 1, 0.3, 1] }}
            >
              <Image
                src={phaseImages[i].src}
                alt={phaseImages[i].alt}
                fill
                sizes="(min-width: 768px) 33vw, 100vw"
                className={`object-cover transition-transform duration-[1600ms] ease-out-expo group-hover:scale-105 ${phaseImages[i].pos}`}
              />
              <div
                className="absolute inset-0 bg-gradient-to-t from-night via-night/40 to-transparent"
                style={{ opacity: 0.75 + i * 0.1 }}
              />
              <div className="absolute inset-0 flex flex-col justify-between p-6 md:p-7">
                <div className="flex items-center justify-between">
                  <span className="eyebrow text-amber-2">{phase.time}</span>
                  <span className="font-latin-body text-[0.62rem] tracking-[0.2em] text-cream/60">0{i + 1}</span>
                </div>
                <div>
                  <h3 className="font-display text-[clamp(1.8rem,2.6vw,2.6rem)] leading-[1.02] text-cream rtl:leading-[1.3]">
                    {phase.title}
                  </h3>
                  <p className="mt-3 max-w-xs text-pretty text-[0.92rem] leading-relaxed text-cream/75 rtl:text-[1.02rem]">
                    {phase.body}
                  </p>
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        <Reveal delay={0.2} className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-line pt-6 text-[0.8rem] text-muted">
          <span>
            {t.location.daily} · {l(hours.display)}
          </span>
          <span className="font-latin text-[1.05rem] italic">Where the taste of coffee can make your day</span>
        </Reveal>
      </div>
    </section>
  );
}
