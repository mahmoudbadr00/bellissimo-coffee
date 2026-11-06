"use client";

import Image from "next/image";
import dynamic from "next/dynamic";
import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";
import { ArrowDown, ArrowRight, MapPin, Star } from "lucide-react";
import { useLocale } from "@/lib/i18n/LocaleProvider";
import { cafe, highlights } from "@/data/cafe";
import { location } from "@/data/location";
import { hours } from "@/data/hours";
import { placeImages } from "@/data/gallery";
import { Button } from "@/components/ui/Button";
import { OpenBadge } from "@/components/ui/OpenBadge";
import { scrollToId } from "@/components/layout/SmoothScroll";
import { formatNumber } from "@/lib/utils";

const HeroParticles = dynamic(() => import("@/components/3d/HeroParticles"), {
  ssr: false,
});

const ease = [0.16, 1, 0.3, 1] as const;

export function Hero() {
  const { t, l, locale } = useLocale();
  const reduced = usePrefersReducedMotion();
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });

  const imgScale = useTransform(scrollYProgress, [0, 1], [1, 1.18]);
  const imgY = useTransform(scrollYProgress, [0, 1], ["0%", "12%"]);
  const textY = useTransform(scrollYProgress, [0, 1], ["0%", "-30%"]);
  const textOpacity = useTransform(scrollYProgress, [0, 0.6], [1, 0]);
  const veil = useTransform(scrollYProgress, [0, 1], [0, 0.7]);

  const intro = (delay: number) => ({
    initial: { opacity: 0, y: 30 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 1.1, delay, ease },
  });

  return (
    <section
      ref={ref}
      className="relative h-[100svh] min-h-[640px] w-full overflow-hidden bg-night text-cream"
      aria-label="Intro"
    >
      {/* Facade photograph — full bleed on mobile, a full-height column on desktop. */}
      <motion.div
        className="absolute inset-0 lg:inset-y-0 lg:end-0 lg:start-auto lg:w-[46%] xl:w-[44%]"
        style={{ scale: imgScale, y: imgY }}
      >
        <Image
          src={placeImages.facade}
          alt="Bellissimo Coffee Benha, the brick facade lit at night"
          fill
          loading="eager"
          fetchPriority="high"
          sizes="(min-width: 1024px) 46vw, 100vw"
          className="object-cover object-[50%_35%] lg:object-[50%_50%]"
        />
      </motion.div>

      {/* Tonal veils: keep the sign bright, sink the edges into the room's darkness. */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-night via-night/55 to-night/10 lg:hidden" />
      <div className="pointer-events-none absolute inset-0 hidden lg:block">
        <div className="absolute inset-y-0 start-0 w-[58%] bg-night" />
        <div className="absolute inset-y-0 start-[50%] w-[18%] bg-gradient-to-r from-night via-night/70 to-transparent rtl:bg-gradient-to-l" />
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-night to-transparent" />
        <div className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-night/70 to-transparent" />
      </div>
      <motion.div className="pointer-events-none absolute inset-0 bg-night" style={{ opacity: veil }} />

      {!reduced && (
        <HeroParticles className="pointer-events-none absolute inset-0 z-[2] opacity-80 mix-blend-screen" />
      )}

      {/* Copy */}
      <motion.div
        className="container-x relative z-[3] flex h-full flex-col justify-end pb-[max(2.5rem,env(safe-area-inset-bottom))] pt-28 lg:justify-center lg:pb-0"
        style={{ y: textY, opacity: textOpacity }}
      >
        <div className="max-w-[46rem] xl:max-w-[52rem]">
          <motion.p
            {...intro(0.6)}
            className="eyebrow mb-6 flex items-center gap-3 text-amber-2"
          >
            <span className="h-px w-8 bg-amber-2" />
            {t.hero.eyebrow}
          </motion.p>

          <motion.h1
            {...intro(0.75)}
            className="font-display text-balance text-[clamp(2.75rem,7.2vw,7rem)] leading-[0.98] tracking-[-0.03em] text-cream rtl:leading-[1.25] rtl:tracking-normal rtl:text-[clamp(2.4rem,6.2vw,5.6rem)]"
          >
            {locale === "en" ? (
              <>
                Where the taste of coffee can{" "}
                <em className="not-italic text-amber-2 lg:italic" style={{ fontVariationSettings: '"opsz" 144, "SOFT" 100' }}>
                  make your day.
                </em>
              </>
            ) : (
              t.hero.headline
            )}
          </motion.h1>

          <motion.p
            {...intro(0.95)}
            className="mt-6 max-w-xl text-pretty text-[1.02rem] leading-relaxed text-cream/75 md:text-[1.12rem] rtl:text-[1.2rem]"
          >
            {t.hero.sub}
          </motion.p>

          <motion.div {...intro(1.1)} className="mt-8 flex flex-wrap items-center gap-3 md:mt-10">
            <Button
              size="lg"
              href="/menu"
              icon={<ArrowRight className="size-4" />}
            >
              {t.hero.ctaMenu}
            </Button>
            <Button
              size="lg"
              variant="outlineLight"
              href={location.directionsUrl}
              external
              icon={<MapPin className="size-4" />}
            >
              {t.hero.ctaDirections}
            </Button>
          </motion.div>

          <motion.div
            {...intro(1.3)}
            className="mt-8 flex flex-wrap items-center gap-2.5 md:mt-12"
          >
            <OpenBadge />
            <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-black/25 px-3.5 py-1.5 text-[0.7rem] font-semibold uppercase tracking-[0.16em] text-cream backdrop-blur-md rtl:text-[0.85rem] rtl:tracking-normal">
              <Star className="size-3 fill-amber text-amber" />
              <span className="font-latin-body" dir="ltr">{cafe.googleRating}</span>
              <span className="font-normal normal-case tracking-normal opacity-70">
                {t.hero.rating} · {formatNumber(cafe.googleReviewCount, locale)} {t.hero.reviews}
              </span>
            </span>
            {highlights.slice(0, 2).map((h) => (
              <span
                key={h.id}
                className="hidden items-center rounded-full border border-white/15 bg-black/25 px-3.5 py-1.5 text-[0.7rem] font-semibold uppercase tracking-[0.16em] text-cream/85 backdrop-blur-md sm:inline-flex rtl:text-[0.85rem] rtl:tracking-normal"
              >
                {l(h.label)}
              </span>
            ))}
          </motion.div>
        </div>
      </motion.div>

      {/* Bottom strip: scroll cue and the caption under the photograph. */}
      <motion.div
        className="pointer-events-none absolute inset-x-0 bottom-0 z-[3] hidden items-end justify-between pb-8 lg:flex"
        style={{ opacity: textOpacity }}
      >
        <div className="container-x flex items-end justify-between">
          <button
            type="button"
            onClick={() => scrollToId("statement", 0)}
            className="pointer-events-auto group inline-flex items-center gap-3 text-[0.68rem] font-semibold uppercase tracking-[0.22em] text-cream/60 transition-colors hover:text-amber rtl:tracking-normal rtl:text-[0.85rem]"
            aria-label={t.hero.scroll}
          >
            <span className="relative flex size-9 items-center justify-center rounded-full border border-white/20">
              <motion.span
                animate={{ y: [0, 4, 0] }}
                transition={{ repeat: Infinity, duration: 1.8, ease: "easeInOut" }}
              >
                <ArrowDown className="size-3.5" />
              </motion.span>
            </span>
            {t.hero.scroll}
          </button>
          <p className="max-w-[18rem] text-end text-[0.7rem] leading-relaxed text-cream/55">
            {l(location.addressShort)} · {t.location.daily} {l(hours.displayShort)}
            <br />
            <span className="font-latin-body" dir="ltr">
              {location.lat.toFixed(4)}° N, {location.lng.toFixed(4)}° E
            </span>
          </p>
        </div>
      </motion.div>
    </section>
  );
}
