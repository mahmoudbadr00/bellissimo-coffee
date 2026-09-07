"use client";

import Image from "next/image";
import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { useLocale } from "@/lib/i18n/LocaleProvider";
import { placeImages } from "@/data/gallery";
import { branches } from "@/data/location";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal, RevealImage } from "@/components/ui/Reveal";

export function Story() {
  const { t, l } = useLocale();
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y1 = useTransform(scrollYProgress, [0, 1], [40, -60]);
  const y2 = useTransform(scrollYProgress, [0, 1], [80, -40]);
  const y3 = useTransform(scrollYProgress, [0, 1], [0, -100]);

  return (
    <section id="story" ref={ref} className="grain relative z-10 overflow-hidden bg-bg-2 text-ink">
      <div className="container-x py-24 md:py-32 lg:py-40">
        <div className="grid gap-16 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-5">
            <SectionHeading eyebrow={t.story.eyebrow} title={t.story.title} />
            <Reveal as="p" delay={0.15} className="mt-8 text-pretty text-[1.08rem] leading-relaxed text-ink-2 md:text-[1.15rem] rtl:text-[1.22rem]">
              {t.story.p1}
            </Reveal>
            <Reveal as="p" delay={0.25} className="mt-5 text-pretty text-[1.02rem] leading-relaxed text-muted rtl:text-[1.15rem]">
              {t.story.p2}
            </Reveal>

            <Reveal delay={0.3} className="mt-10 flex flex-wrap gap-2">
              {branches.map((b) => (
                <span
                  key={b.id}
                  className={
                    b.isMain
                      ? "rounded-full bg-amber px-3.5 py-1.5 text-[0.7rem] font-semibold uppercase tracking-[0.14em] text-night rtl:text-[0.85rem] rtl:tracking-normal"
                      : "rounded-full border border-line px-3.5 py-1.5 text-[0.7rem] font-semibold uppercase tracking-[0.14em] text-muted rtl:text-[0.85rem] rtl:tracking-normal"
                  }
                >
                  {l(b.city)}
                </span>
              ))}
            </Reveal>

            <ol className="mt-14 flex flex-col divide-y divide-line border-t border-line">
              {t.story.pillars.map((p, i) => (
                <Reveal as="li" key={p.title} delay={0.1 * i} className="grid grid-cols-[3rem_1fr] gap-4 py-6">
                  <span className="font-latin-body pt-1 text-[0.7rem] font-semibold tracking-[0.2em] text-amber">
                    0{i + 1}
                  </span>
                  <div>
                    <h3 className="font-display text-[1.5rem] leading-tight text-ink rtl:leading-[1.4]">{p.title}</h3>
                    <p className="mt-2 text-pretty text-[0.95rem] leading-relaxed text-muted rtl:text-[1.05rem]">{p.body}</p>
                  </div>
                </Reveal>
              ))}
            </ol>
          </div>

          <div className="relative lg:col-span-7">
            <div className="relative mx-auto grid max-w-3xl grid-cols-12 gap-4 lg:ms-auto">
              <motion.div className="col-span-8 col-start-1" style={{ y: y1 }}>
                <RevealImage className="aspect-[4/5] rounded-[1.25rem]">
                  <Image
                    src={placeImages.bar}
                    alt="The speciality coffee bar at Bellissimo Benha"
                    fill
                    sizes="(min-width: 1024px) 40vw, 70vw"
                    className="object-cover"
                  />
                </RevealImage>
              </motion.div>
              <motion.div className="col-span-5 col-start-8 -mt-24 lg:-mt-32" style={{ y: y2 }}>
                <RevealImage className="aspect-[3/4] rounded-[1.25rem]" delay={0.15} direction="left">
                  <Image
                    src={placeImages.banquette}
                    alt="Bellissimo mugs and bags on the shelf by the orange banquette"
                    fill
                    sizes="(min-width: 1024px) 22vw, 40vw"
                    className="object-cover"
                  />
                </RevealImage>
              </motion.div>
              <motion.div className="col-span-7 col-start-3 -mt-16 lg:col-start-2" style={{ y: y3 }}>
                <RevealImage className="aspect-[16/10] rounded-[1.25rem]" delay={0.25}>
                  <Image
                    src={placeImages.twoCups}
                    alt="Two Bellissimo Coffee takeaway cups in a carrier"
                    fill
                    sizes="(min-width: 1024px) 32vw, 60vw"
                    className="object-cover"
                  />
                </RevealImage>
              </motion.div>
              <motion.p
                className="pointer-events-none absolute -end-2 top-[46%] hidden rotate-90 font-latin text-[0.7rem] uppercase tracking-[0.4em] text-muted lg:block"
                style={{ y: y1 }}
              >
                <span dir="ltr">Speciality coffee · Benha</span>
              </motion.p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
