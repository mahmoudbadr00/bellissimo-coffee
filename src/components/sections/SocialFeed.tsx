"use client";

import Image from "next/image";
import { motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { useLocale } from "@/lib/i18n/LocaleProvider";
import { social } from "@/data/social";
import { placeImages } from "@/data/gallery";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";

const feed = [
  { src: placeImages.icedCup, alt: "Iced latte in a Bellissimo cup" },
  { src: placeImages.cinnamonRoll, alt: "Lotus cinnamon roll and cappuccino" },
  { src: placeImages.twoCups, alt: "Takeaway cups in a carrier" },
  { src: placeImages.studyBar, alt: "The study bar" },
  { src: placeImages.banquette, alt: "Mugs on the merchandise shelf" },
  { src: placeImages.bar, alt: "The speciality coffee bar" },
];

export function SocialFeed() {
  const { t } = useLocale();
  const instagram = social.find((s) => s.id === "instagram")!;

  return (
    <section id="social" className="relative z-10 bg-bg text-ink">
      <div className="container-x py-24 md:py-32">
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <SectionHeading eyebrow={t.social.eyebrow} title={t.social.title} body={t.social.body} />
          <Reveal delay={0.2} className="flex flex-wrap gap-x-6 gap-y-2">
            {social.map((s) => (
              <a
                key={s.id}
                href={s.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-1.5 text-[0.72rem] font-semibold uppercase tracking-[0.16em] text-ink transition-colors hover:text-amber rtl:tracking-normal rtl:text-[0.88rem]"
              >
                {s.label}
                <ArrowUpRight className="size-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 rtl:-scale-x-100" />
              </a>
            ))}
          </Reveal>
        </div>

        <div className="mt-12 grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-6">
          {feed.map((f, i) => (
            <motion.a
              key={f.src}
              href={instagram.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${t.social.follow} ${instagram.handle}`}
              className="group relative aspect-square overflow-hidden rounded-[1rem] bg-surface-2"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.8, delay: i * 0.05, ease: [0.16, 1, 0.3, 1] }}
            >
              <Image
                src={f.src}
                alt={f.alt}
                fill
                sizes="(min-width: 1024px) 16vw, (min-width: 768px) 33vw, 50vw"
                className="object-cover transition-transform duration-[1200ms] ease-out-expo group-hover:scale-105"
              />
              <div className="absolute inset-0 flex items-end bg-gradient-to-t from-night/70 to-transparent p-3 opacity-0 transition-opacity duration-500 group-hover:opacity-100">
                <span className="font-latin-body text-[0.65rem] tracking-[0.12em] text-cream" dir="ltr">
                  {instagram.handle}
                </span>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
