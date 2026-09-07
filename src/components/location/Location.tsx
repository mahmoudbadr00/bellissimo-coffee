"use client";

import Image from "next/image";
import { MapPin, Clock, Phone, Navigation, ExternalLink } from "lucide-react";
import { useLocale } from "@/lib/i18n/LocaleProvider";
import { cafe } from "@/data/cafe";
import { location, branches } from "@/data/location";
import { hours } from "@/data/hours";
import { placeImages } from "@/data/gallery";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal, RevealImage } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";
import { OpenBadge } from "@/components/ui/OpenBadge";
import { telHref } from "@/lib/utils";

export function Location() {
  const { t, l } = useLocale();

  return (
    <section id="location" className="relative z-10 bg-bg text-ink">
      <div className="container-x py-24 md:py-32">
        <SectionHeading eyebrow={t.location.eyebrow} title={t.location.title} />

        <div className="mt-14 grid gap-10 lg:grid-cols-12">
          <div className="flex flex-col gap-8 lg:col-span-5">
            <Reveal className="flex flex-col divide-y divide-line border-y border-line">
              <InfoRow icon={<MapPin className="size-4" />} label={t.location.address}>
                <p className="text-[1.05rem] leading-relaxed text-ink">{l(location.address)}</p>
                <p className="mt-1 text-[0.9rem] text-muted">{l(location.landmark)}</p>
              </InfoRow>
              <InfoRow icon={<Clock className="size-4" />} label={t.location.hours}>
                <p className="text-[1.05rem] text-ink">
                  {t.location.daily} · {l(hours.display)}
                </p>
                <OpenBadge tone="auto" className="mt-3" />
              </InfoRow>
              <InfoRow icon={<Phone className="size-4" />} label={t.location.hotline}>
                <a href={telHref(cafe.hotline)} className="font-latin-body text-[1.35rem] text-ink hover:text-amber" dir="ltr">
                  {cafe.hotline}
                </a>
                <a href={telHref(cafe.secondaryPhone)} className="mt-1 block font-latin-body text-[0.95rem] text-muted hover:text-amber rtl:text-right" dir="ltr">
                  {cafe.secondaryPhoneDisplay}
                </a>
              </InfoRow>
            </Reveal>

            <Reveal delay={0.15} className="flex flex-wrap gap-3">
              <Button href={location.directionsUrl} external icon={<Navigation className="size-4" />}>
                {t.location.directions}
              </Button>
              <Button href={location.businessProfileUrl} external variant="outline" icon={<ExternalLink className="size-4" />}>
                {t.location.openMaps}
              </Button>
            </Reveal>
          </div>

          <div className="relative lg:col-span-7">
            <Reveal className="map-frame relative aspect-[4/3] overflow-hidden rounded-[1.5rem] border border-line bg-surface-2 md:aspect-[16/10]">
              <MapFallback />
              <iframe
                title={t.location.mapTitle}
                src={location.mapEmbedUrl}
                className="absolute inset-0 h-full w-full"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
              <div className="pointer-events-none absolute inset-0 rounded-[1.5rem] ring-1 ring-inset ring-line" />
            </Reveal>
            <RevealImage
              delay={0.3}
              className="absolute -bottom-8 start-6 hidden w-[32%] max-w-[15rem] rounded-[1rem] shadow-2xl md:block"
              direction="up"
            >
              <div className="relative aspect-[3/4]">
                <Image src={placeImages.facade} alt="The facade at Street 45" fill sizes="20vw" className="object-cover" />
              </div>
            </RevealImage>
            <p className="pointer-events-none absolute -bottom-7 end-2 hidden font-latin-body text-[0.68rem] tracking-[0.18em] text-muted md:block">
              <span dir="ltr">{location.lat.toFixed(5)}, {location.lng.toFixed(5)}</span>
            </p>
          </div>
        </div>

        {/* Branches */}
        <div className="mt-28 border-t border-line pt-12">
          <div className="grid gap-8 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <Reveal as="span" className="eyebrow" y={10}>{t.location.branches}</Reveal>
              <Reveal as="p" delay={0.1} className="mt-4 max-w-sm text-pretty text-[1rem] leading-relaxed text-muted rtl:text-[1.1rem]">
                {t.location.branchesBody}
              </Reveal>
              <Reveal delay={0.2} className="mt-6">
                <span className="eyebrow block text-muted">{t.location.unifiedNumber}</span>
                <a href={telHref(cafe.hotline)} className="font-latin-body text-[1.3rem] text-ink hover:text-amber" dir="ltr">
                  {cafe.hotline}
                </a>
              </Reveal>
            </div>
            <ul className="grid gap-x-8 sm:grid-cols-2 lg:col-span-8">
              {branches.map((b, i) => (
                <Reveal as="li" key={b.id} delay={i * 0.05} className="flex gap-4 border-b border-line py-4">
                  <span className="font-latin-body pt-1 text-[0.65rem] tracking-[0.2em] text-amber">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <p className="font-display text-[1.25rem] leading-tight text-ink">
                      {l(b.city)}
                      {b.isMain && (
                        <span className="ms-2 rounded-full bg-amber/15 px-2 py-0.5 align-middle text-[0.6rem] font-semibold uppercase tracking-[0.14em] text-amber rtl:tracking-normal">
                          Nº 10
                        </span>
                      )}
                    </p>
                    <p className="mt-1 text-[0.82rem] text-muted">
                      {l(b.governorate)}
                      {b.address ? ` · ${l(b.address)}` : ""}
                    </p>
                  </div>
                </Reveal>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

/** Designed ground beneath the embed: a quiet plan with the pin on Street 45. */
function MapFallback() {
  return (
    <div className="absolute inset-0" aria-hidden="true">
      <div
        className="absolute inset-0 opacity-[0.35]"
        style={{
          backgroundImage:
            "linear-gradient(var(--line) 1px, transparent 1px), linear-gradient(90deg, var(--line) 1px, transparent 1px)",
          backgroundSize: "56px 56px",
        }}
      />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,var(--glow)_0%,transparent_55%)] opacity-70" />
      <div className="absolute start-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rtl:translate-x-1/2">
        <span className="pulse-dot relative block size-4 rounded-full bg-amber text-amber shadow-[0_0_0_6px_var(--glow)]" />
      </div>
      <span className="absolute bottom-4 start-5 font-latin-body text-[0.6rem] uppercase tracking-[0.2em] text-muted">
        Street 45 · El-Villas · Benha
      </span>
    </div>
  );
}

function InfoRow({ icon, label, children }: { icon: React.ReactNode; label: string; children: React.ReactNode }) {
  return (
    <div className="grid grid-cols-[2.5rem_1fr] gap-4 py-6">
      <span className="mt-1 inline-flex size-9 items-center justify-center rounded-full border border-line text-amber">
        {icon}
      </span>
      <div>
        <p className="eyebrow mb-2">{label}</p>
        {children}
      </div>
    </div>
  );
}
