"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { useLocale } from "@/lib/i18n/LocaleProvider";
import { placeImages } from "@/data/gallery";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { cn } from "@/lib/utils";

const roomImages = [
  { src: placeImages.studyBar, alt: "Long timber counter along the brick wall" },
  { src: placeImages.lounge, alt: "Green velvet chairs by the window" },
  { src: placeImages.longTable, alt: "The communal wooden table" },
  { src: placeImages.banquette, alt: "The orange leather banquette and merchandise shelf" },
  { src: placeImages.terrazzo, alt: "Terrazzo floor and brick pillar with wall sconce" },
];

export function ThePlace() {
  const { t } = useLocale();
  const [active, setActive] = useState(0);
  const blocks = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const observers = blocks.current.map((el, i) => {
      if (!el) return null;
      const io = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) setActive(i);
        },
        { rootMargin: "-45% 0px -45% 0px", threshold: 0 },
      );
      io.observe(el);
      return io;
    });
    return () => observers.forEach((o) => o?.disconnect());
  }, []);

  return (
    <section id="place" className="relative z-10 bg-bg text-ink">
      <div className="container-x pt-24 md:pt-32">
        <SectionHeading eyebrow={t.place.eyebrow} title={t.place.title} body={t.place.body} />
      </div>

      {/* Desktop: sticky image, scrolling copy. Mobile: stacked pairs. */}
      <div className="container-x mt-14 hidden gap-12 lg:grid lg:grid-cols-12">
        <div className="lg:col-span-7">
          <div className="sticky top-24 aspect-[4/5] max-h-[calc(100vh-7rem)] w-full overflow-hidden rounded-[1.5rem] bg-surface-2">
            <AnimatePresence initial={false}>
              <motion.div
                key={active}
                className="absolute inset-0"
                initial={{ opacity: 0, scale: 1.06 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
              >
                <Image
                  src={roomImages[active].src}
                  alt={roomImages[active].alt}
                  fill
                  sizes="55vw"
                  className="object-cover"
                />
              </motion.div>
            </AnimatePresence>
            <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-center justify-between bg-gradient-to-t from-night/70 to-transparent p-6 text-cream">
              <span className="font-latin-body text-[0.65rem] uppercase tracking-[0.2em] text-cream/80">
                0{active + 1} / 0{roomImages.length}
              </span>
              <div className="flex gap-1.5">
                {roomImages.map((_, i) => (
                  <span
                    key={i}
                    className={cn(
                      "h-1 rounded-full transition-all duration-500",
                      i === active ? "w-8 bg-amber" : "w-3 bg-cream/40",
                    )}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="flex flex-col lg:col-span-5">
          {t.place.rooms.map((room, i) => (
            <div
              key={room.title}
              ref={(el) => {
                blocks.current[i] = el;
              }}
              className="flex min-h-[70vh] flex-col justify-center border-b border-line py-16 last:border-b-0"
            >
              <span className="font-latin-body text-[0.68rem] font-semibold tracking-[0.2em] text-amber">
                0{i + 1}
              </span>
              <h3
                className={cn(
                  "mt-4 font-display text-[clamp(2rem,3.4vw,3.4rem)] leading-[1.02] transition-colors duration-500 rtl:leading-[1.3]",
                  i === active ? "text-ink" : "text-muted/60",
                )}
              >
                {room.title}
              </h3>
              <p
                className={cn(
                  "mt-5 max-w-md text-pretty text-[1.05rem] leading-relaxed transition-colors duration-500 rtl:text-[1.15rem]",
                  i === active ? "text-ink-2" : "text-muted/70",
                )}
              >
                {room.body}
              </p>
            </div>
          ))}
        </div>
      </div>

      <div className="container-x mt-12 flex flex-col gap-12 lg:hidden">
        {t.place.rooms.map((room, i) => (
          <motion.div
            key={room.title}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="relative aspect-[4/5] overflow-hidden rounded-[1.25rem] bg-surface-2">
              <Image src={roomImages[i].src} alt={roomImages[i].alt} fill sizes="100vw" className="object-cover" />
            </div>
            <span className="mt-5 block font-latin-body text-[0.68rem] font-semibold tracking-[0.2em] text-amber">0{i + 1}</span>
            <h3 className="mt-2 font-display text-[2rem] leading-[1.05] text-ink rtl:leading-[1.3]">{room.title}</h3>
            <p className="mt-3 text-pretty text-[1rem] leading-relaxed text-muted rtl:text-[1.1rem]">{room.body}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
