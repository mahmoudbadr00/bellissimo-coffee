"use client";

import Image from "next/image";
import { useCallback, useEffect } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import type { GalleryImage } from "@/types";
import { useLocale } from "@/lib/i18n/LocaleProvider";

export function Lightbox({
  images,
  index,
  onClose,
  onIndex,
}: {
  images: GalleryImage[];
  index: number;
  onClose: () => void;
  onIndex: (i: number) => void;
}) {
  const { t, l, isRtl } = useLocale();
  const img = images[index];

  const prev = useCallback(() => onIndex((index - 1 + images.length) % images.length), [index, images.length, onIndex]);
  const next = useCallback(() => onIndex((index + 1) % images.length), [index, images.length, onIndex]);

  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.__lenis?.stop();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") (isRtl ? prev : next)();
      if (e.key === "ArrowLeft") (isRtl ? next : prev)();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.__lenis?.start();
      window.removeEventListener("keydown", onKey);
    };
  }, [onClose, next, prev, isRtl]);

  return (
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-label={l(img.alt)}
      className="fixed inset-0 z-[80] flex items-center justify-center bg-night/95 text-cream backdrop-blur-sm"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.35 }}
    >
      <button type="button" aria-label={t.gallery.close} onClick={onClose} className="absolute inset-0 cursor-zoom-out" />

      <div className="absolute inset-x-0 top-0 z-10 flex items-center justify-between p-5 md:p-7">
        <span className="font-latin-body text-[0.68rem] uppercase tracking-[0.2em] text-cream/60">
          {String(index + 1).padStart(2, "0")} / {String(images.length).padStart(2, "0")}
        </span>
        <button
          type="button"
          onClick={onClose}
          aria-label={t.gallery.close}
          className="inline-flex size-11 items-center justify-center rounded-full border border-white/20 transition-colors hover:border-amber hover:text-amber"
        >
          <X className="size-4" />
        </button>
      </div>

      <div className="relative z-[5] h-[78vh] w-[92vw] max-w-6xl">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={img.src}
            className="absolute inset-0"
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.02 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            drag="x"
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.2}
            onDragEnd={(_, info) => {
              if (info.offset.x < -80) next();
              if (info.offset.x > 80) prev();
            }}
          >
            <Image
              src={img.src}
              alt={l(img.alt)}
              fill
              sizes="92vw"
              className="pointer-events-none select-none object-contain"
              loading="eager"
            />
          </motion.div>
        </AnimatePresence>
      </div>

      <p className="absolute inset-x-0 bottom-6 z-10 px-6 text-center text-[0.8rem] text-cream/70">{l(img.alt)}</p>

      <button
        type="button"
        onClick={prev}
        aria-label={t.gallery.prev}
        className="absolute start-4 top-1/2 z-10 hidden size-12 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 transition-colors hover:border-amber hover:text-amber md:inline-flex"
      >
        <ChevronLeft className="size-5 rtl:-scale-x-100" />
      </button>
      <button
        type="button"
        onClick={next}
        aria-label={t.gallery.next}
        className="absolute end-4 top-1/2 z-10 hidden size-12 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 transition-colors hover:border-amber hover:text-amber md:inline-flex"
      >
        <ChevronRight className="size-5 rtl:-scale-x-100" />
      </button>
    </motion.div>
  );
}
