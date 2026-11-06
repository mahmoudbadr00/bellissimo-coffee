"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { motion } from "motion/react";
import { X, Phone } from "lucide-react";
import type { MenuItem } from "@/types";
import { useLocale } from "@/lib/i18n/LocaleProvider";
import { getCategory, subcategories } from "@/data/categories";
import { cafe } from "@/data/cafe";
import { telHref, whatsappHref } from "@/lib/utils";
import { Price } from "@/components/ui/Price";
import { Button } from "@/components/ui/Button";
import { TagPill } from "./TagPill";

export function MenuItemModal({ item, onClose }: { item: MenuItem; onClose: () => void }) {
  const { t, l, locale } = useLocale();
  const panel = useRef<HTMLDivElement>(null);
  const category = getCategory(item.category);
  const sub = subcategories.find((s) => s.id === item.subcategory);

  useEffect(() => {
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.__lenis?.stop();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "Tab" && panel.current) {
        const f = panel.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
        );
        if (!f.length) return;
        const first = f[0];
        const last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    window.addEventListener("keydown", onKey);
    panel.current?.querySelector<HTMLElement>("button")?.focus();
    return () => {
      document.body.style.overflow = prev;
      window.__lenis?.start();
      window.removeEventListener("keydown", onKey);
    };
  }, [onClose]);

  const orderText = `${t.menu.whatsappText} ${item.name[locale]} (${item.price}${item.priceLarge ? ` / ${item.priceLarge}` : ""} EGP)`;

  return (
    <motion.div
      className="fixed inset-0 z-[70] flex items-end justify-center p-0 sm:items-center sm:p-6"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.35 }}
    >
      <button
        type="button"
        aria-label={t.menu.close}
        onClick={onClose}
        className="absolute inset-0 bg-night/80 backdrop-blur-sm"
      />
      <motion.div
        ref={panel}
        role="dialog"
        aria-modal="true"
        aria-labelledby="item-title"
        className="relative grid max-h-[92dvh] w-full max-w-4xl overflow-hidden rounded-t-[1.75rem] bg-surface text-ink shadow-2xl sm:max-h-[88vh] sm:rounded-[1.75rem] md:grid-cols-[1.05fr_1fr]"
        initial={{ y: 60, scale: 0.98, opacity: 0 }}
        animate={{ y: 0, scale: 1, opacity: 1 }}
        exit={{ y: 40, scale: 0.98, opacity: 0 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        data-lenis-prevent
      >
        <div className="relative aspect-[4/3] w-full md:aspect-auto md:h-full md:min-h-[520px]">
          {item.image && (
            <Image
              src={item.image}
              alt={item.name.en}
              fill
              sizes="(min-width: 768px) 50vw, 100vw"
              className="object-cover"
              loading="eager"
            />
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-night/60 via-transparent to-transparent md:bg-gradient-to-r md:from-transparent md:to-surface/0" />
          <span className="absolute start-5 top-5 font-latin-body text-[0.65rem] font-semibold uppercase tracking-[0.2em] text-cream/80">
            Nº {String(item.number).padStart(3, "0")}
          </span>
        </div>

        <div className="flex flex-col gap-5 overflow-y-auto p-6 sm:p-8 md:p-10">
          <div className="flex items-start justify-between gap-4">
            <p className="eyebrow">
              {l(category.name)}
              {sub && <span className="text-muted"> · {l(sub.name)}</span>}
            </p>
            <button
              type="button"
              onClick={onClose}
              aria-label={t.menu.close}
              className="inline-flex size-10 shrink-0 items-center justify-center rounded-full border border-line text-ink transition-colors hover:border-amber hover:text-amber"
            >
              <X className="size-4" />
            </button>
          </div>

          <div>
            <h2
              id="item-title"
              className="font-display text-[clamp(1.9rem,3.2vw,2.8rem)] leading-[1.05] text-ink rtl:leading-[1.35]"
            >
              {l(item.name)}
            </h2>
            <p className="mt-1.5 text-[1rem] text-muted" dir={locale === "en" ? "rtl" : "ltr"} lang={locale === "en" ? "ar" : "en"}>
              {locale === "en" ? item.name.ar : item.name.en}
            </p>
          </div>

          {item.tags && item.tags.length > 0 && (
            <div className="flex flex-wrap gap-2">
              {item.tags.map((tag) => (
                <TagPill key={tag} tag={tag} />
              ))}
            </div>
          )}

          {item.description && (
            <p className="text-pretty text-[1rem] leading-relaxed text-ink-2 rtl:text-[1.1rem]">
              {l(item.description)}
            </p>
          )}

          <div className="mt-auto flex flex-col gap-3 border-t border-line pt-5">
            {item.priceLarge ? (
              <div className="grid grid-cols-2 gap-3">
                <div className="rounded-2xl border border-line p-4">
                  <p className="eyebrow mb-1 text-muted">{t.menu.small}</p>
                  <Price value={item.price} className="font-display text-[1.8rem]" />
                </div>
                <div className="rounded-2xl border border-amber/40 bg-amber/5 p-4">
                  <p className="eyebrow mb-1">{t.menu.large}</p>
                  <Price value={item.priceLarge} className="font-display text-[1.8rem]" />
                </div>
              </div>
            ) : (
              <div className="flex items-baseline justify-between rounded-2xl border border-line p-4">
                <p className="eyebrow text-muted">{t.menu.single}</p>
                <Price value={item.price} className="font-display text-[1.8rem]" />
              </div>
            )}

            <div className="flex flex-wrap gap-2.5 pt-1">
              <Button
                href={whatsappHref(cafe.hotlineIntl, orderText)}
                external
                size="sm"
                magnetic={false}
              >
                {t.menu.orderWhatsApp}
              </Button>
              <Button href={telHref(cafe.hotline)} external size="sm" variant="outline" magnetic={false} icon={<Phone className="size-3.5" />}>
                {t.menu.callHotline}
              </Button>
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
