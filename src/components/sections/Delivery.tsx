"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import { Phone } from "lucide-react";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";
import { useLocale } from "@/lib/i18n/LocaleProvider";
import { cafe } from "@/data/cafe";
import { placeImages } from "@/data/gallery";
import { Reveal, RevealLines } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";
import { telHref, whatsappHref } from "@/lib/utils";

const CoffeeCup = dynamic(() => import("@/components/3d/CoffeeCup"), {
  ssr: false,
  loading: () => <CupFallback />,
});

function CupFallback() {
  return (
    <div className="relative aspect-square w-full overflow-hidden rounded-[1.5rem]">
      <Image src={placeImages.twoCups} alt="Bellissimo takeaway cups" fill sizes="50vw" className="object-cover" />
    </div>
  );
}

export function Delivery() {
  const { t } = useLocale();
  const reduced = usePrefersReducedMotion();

  return (
    <section id="delivery" className="grain relative z-10 overflow-hidden bg-night text-cream">
      <div
        className="pointer-events-none absolute inset-0 opacity-70"
        style={{
          background:
            "radial-gradient(60% 60% at 70% 45%, rgba(227,168,92,0.22) 0%, rgba(227,168,92,0) 65%)",
        }}
        aria-hidden="true"
      />
      <div className="container-x grid items-center gap-12 py-24 md:py-32 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <Reveal as="span" className="eyebrow mb-6 block" y={12}>
            {t.delivery.eyebrow}
          </Reveal>
          <RevealLines
            text={t.delivery.title}
            className="font-display text-[clamp(2.6rem,6vw,6rem)] leading-[0.98] tracking-[-0.03em] text-cream rtl:leading-[1.25] rtl:tracking-normal"
          />
          <Reveal as="p" delay={0.15} className="mt-7 max-w-md text-pretty text-[1.05rem] leading-relaxed text-cream/70 rtl:text-[1.15rem]">
            {t.delivery.body}
          </Reveal>

          <Reveal delay={0.25} className="mt-10">
            <span className="eyebrow block text-amber-2">{t.delivery.hotline}</span>
            <a
              href={telHref(cafe.hotline)}
              className="link-underline mt-2 inline-block font-latin text-[clamp(2.4rem,5vw,4.4rem)] leading-none tracking-[-0.02em] text-cream transition-colors hover:text-amber"
              dir="ltr"
            >
              {cafe.hotline.replace(/(\d{4})(\d{3})(\d{4})/, "$1 $2 $3")}
            </a>
          </Reveal>

          <Reveal delay={0.35} className="mt-8 flex flex-wrap gap-3">
            <Button href={whatsappHref(cafe.hotlineIntl, t.menu.whatsappText)} external>
              {t.delivery.whatsapp}
            </Button>
            <Button href={telHref(cafe.hotline)} external variant="outlineLight" icon={<Phone className="size-4" />}>
              {t.menu.callHotline}
            </Button>
          </Reveal>
        </div>

        <div className="relative lg:col-span-6">
          <Reveal delay={0.2} className="relative mx-auto w-full max-w-[34rem]">
            {reduced ? (
              <CupFallback />
            ) : (
              <CoffeeCup className="aspect-square w-full" />
            )}
            <p className="pointer-events-none absolute inset-x-0 -bottom-2 text-center text-[0.65rem] uppercase tracking-[0.22em] text-cream/40 rtl:tracking-normal rtl:text-[0.8rem]">
              {t.delivery.hint}
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
