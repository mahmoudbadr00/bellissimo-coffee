"use client";

import Image from "next/image";
import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { ArrowRight, Navigation } from "lucide-react";
import { useLocale } from "@/lib/i18n/LocaleProvider";
import { location } from "@/data/location";
import { placeImages } from "@/data/gallery";
import { Reveal, RevealLines } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";
import { OpenBadge } from "@/components/ui/OpenBadge";

export function FinalCTA() {
  const { t } = useLocale();
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["-12%", "12%"]);

  return (
    <section ref={ref} className="relative z-10 min-h-[80vh] overflow-hidden bg-night text-cream">
      <motion.div className="absolute inset-0 h-[124%] -top-[12%]" style={{ y }}>
        <Image
          src={placeImages.lounge}
          alt="Green velvet chairs inside Bellissimo Benha"
          fill
          sizes="100vw"
          className="object-cover"
        />
      </motion.div>
      <div className="absolute inset-0 bg-night/60" />
      <div className="absolute inset-0 bg-gradient-to-t from-night via-night/40 to-night/30" />

      <div className="container-x relative flex min-h-[80vh] flex-col items-center justify-center py-28 text-center">
        <Reveal y={10}>
          <OpenBadge className="mb-8" />
        </Reveal>
        <RevealLines
          text={t.cta.title}
          className="font-display text-balance text-[clamp(3rem,9vw,8.5rem)] leading-[0.95] tracking-[-0.03em] text-cream rtl:leading-[1.25] rtl:tracking-normal"
        />
        <Reveal as="p" delay={0.2} className="mt-6 max-w-md text-pretty text-[1.05rem] text-cream/70 rtl:text-[1.15rem]">
          {t.cta.body}
        </Reveal>
        <Reveal delay={0.3} className="mt-10 flex flex-wrap justify-center gap-3">
          <Button size="lg" href={location.directionsUrl} external icon={<Navigation className="size-4" />}>
            {t.cta.directions}
          </Button>
          <Button size="lg" href="/menu" variant="outlineLight" icon={<ArrowRight className="size-4" />}>
            {t.cta.menu}
          </Button>
        </Reveal>
      </div>
    </section>
  );
}
