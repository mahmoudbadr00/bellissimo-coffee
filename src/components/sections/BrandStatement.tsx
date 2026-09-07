"use client";

import Image from "next/image";
import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { useLocale } from "@/lib/i18n/LocaleProvider";
import { placeImages } from "@/data/gallery";
import { Reveal, RevealImage, RevealLines } from "@/components/ui/Reveal";
import { Marquee } from "@/components/ui/Marquee";
import { highlights } from "@/data/cafe";
import { categories } from "@/data/categories";

export function BrandStatement() {
  const { t, l } = useLocale();
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const imgY = useTransform(scrollYProgress, [0, 1], ["-8%", "8%"]);

  const marqueeItems = [
    ...categories.map((c) => l(c.name)),
    ...highlights.map((h) => l(h.label)),
  ];

  return (
    <section
      id="statement"
      ref={ref}
      className="grain relative z-10 overflow-hidden bg-bg text-ink"
    >
      <div className="container-x grid gap-14 py-24 md:py-32 lg:grid-cols-12 lg:gap-8 lg:py-40">
        <div className="flex flex-col justify-center lg:col-span-7 lg:pe-12">
          <Reveal as="span" className="eyebrow mb-8" y={12}>
            {t.statement.eyebrow}
          </Reveal>
          <h2 className="font-latin text-[clamp(3.6rem,10vw,10.5rem)] leading-[0.9] tracking-[-0.04em] text-ink rtl:text-right" dir="ltr">
            <RevealLines as="p" text={t.statement.line1} lineClassName="" />
            <RevealLines
              as="p"
              text={t.statement.line2}
              delay={1}
              lineClassName="italic text-amber"
            />
          </h2>
          <Reveal
            as="p"
            delay={0.25}
            className="mt-10 max-w-xl text-pretty text-[1.08rem] leading-relaxed text-muted md:text-[1.18rem] rtl:text-[1.25rem]"
          >
            {t.statement.body}
          </Reveal>

          <Reveal delay={0.35} className="mt-12 grid grid-cols-3 gap-6 border-t border-line pt-8">
            {t.statement.facts.map((f) => (
              <div key={f.v}>
                <p className="font-display text-[clamp(1.5rem,2.6vw,2.4rem)] leading-none text-ink">
                  {f.k}
                </p>
                <p className="mt-2 text-[0.78rem] leading-snug text-muted">{f.v}</p>
              </div>
            ))}
          </Reveal>
        </div>

        <div className="relative lg:col-span-5">
          <RevealImage className="aspect-[3/4] w-full rounded-[1.5rem] md:aspect-[4/5] lg:aspect-[3/4]" direction="up">
            <motion.div className="relative h-[116%] w-full -mt-[8%]" style={{ y: imgY }}>
              <Image
                src={placeImages.butFirstCoffee}
                alt="'But first coffee' painted on the exposed brick wall inside Bellissimo Benha"
                fill
                sizes="(min-width: 1024px) 40vw, 100vw"
                className="object-cover"
              />
            </motion.div>
          </RevealImage>
          <Reveal
            delay={0.5}
            className="absolute -bottom-6 start-6 rounded-2xl border border-line bg-surface/90 px-5 py-4 text-[0.75rem] leading-relaxed text-muted shadow-lg backdrop-blur-md md:start-10"
          >
            <span className="eyebrow block mb-1">Benha</span>
            {l({ en: "The wall by the high tables, photographed in-store.", ar: "الحيطة جنب الطاولات العالية، مصوَّرة داخل الفرع." })}
          </Reveal>
        </div>
      </div>

      <div className="border-y border-line py-5">
        <Marquee duration={48}>
          {marqueeItems.map((item, i) => (
            <span key={i} className="mx-8 flex items-center gap-8 font-display text-[1.6rem] italic text-ink/70 rtl:not-italic md:text-[2rem]">
              {item}
              <span className="size-1.5 rounded-full bg-amber" />
            </span>
          ))}
        </Marquee>
      </div>
    </section>
  );
}
