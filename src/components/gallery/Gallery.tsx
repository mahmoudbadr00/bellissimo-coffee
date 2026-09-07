"use client";

import Image from "next/image";
import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Plus } from "lucide-react";
import { useLocale } from "@/lib/i18n/LocaleProvider";
import { gallery } from "@/data/gallery";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Lightbox } from "./Lightbox";
import { cn } from "@/lib/utils";

/** Editorial masonry: spans chosen per image so the facade and bar lead. */
const spans = [
  "md:col-span-3 md:row-span-2",
  "md:col-span-3",
  "md:col-span-2",
  "md:col-span-2 md:row-span-2",
  "md:col-span-2",
  "md:col-span-3",
  "md:col-span-2",
  "md:col-span-2",
  "md:col-span-2 md:row-span-2",
  "md:col-span-2",
  "md:col-span-2",
];

export function Gallery() {
  const { t, l } = useLocale();
  const [index, setIndex] = useState<number | null>(null);

  return (
    <section id="gallery" className="relative z-10 bg-bg text-ink">
      <div className="container-x py-24 md:py-32">
        <SectionHeading eyebrow={t.gallery.eyebrow} title={t.gallery.title} body={t.gallery.body} />

        <div className="mt-14 grid grid-cols-2 gap-3 md:auto-rows-[15rem] md:grid-cols-6 lg:auto-rows-[17rem] xl:auto-rows-[19rem]">
          {gallery.map((img, i) => (
            <motion.button
              key={img.src}
              type="button"
              onClick={() => setIndex(i)}
              aria-label={`${t.gallery.open}: ${l(img.alt)}`}
              className={cn(
                "group relative overflow-hidden rounded-[1rem] bg-surface-2 aspect-[4/5] md:aspect-auto",
                spans[i],
              )}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.9, delay: (i % 4) * 0.06, ease: [0.16, 1, 0.3, 1] }}
            >
              <Image
                src={img.src}
                alt={l(img.alt)}
                fill
                sizes="(min-width: 768px) 33vw, 50vw"
                className="object-cover transition-transform duration-[1400ms] ease-out-expo group-hover:scale-[1.06]"
              />
              <div className="absolute inset-0 bg-night/0 transition-colors duration-500 group-hover:bg-night/30" />
              <span className="absolute end-3 top-3 inline-flex size-9 items-center justify-center rounded-full bg-cream/90 text-night opacity-0 transition-all duration-500 group-hover:opacity-100 group-focus-visible:opacity-100">
                <Plus className="size-4" />
              </span>
              <span className="absolute bottom-3 start-3 max-w-[85%] translate-y-2 text-start text-[0.72rem] leading-snug text-cream opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
                {l(img.alt)}
              </span>
            </motion.button>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {index !== null && (
          <Lightbox
            images={gallery}
            index={index}
            onClose={() => setIndex(null)}
            onIndex={setIndex}
          />
        )}
      </AnimatePresence>
    </section>
  );
}
