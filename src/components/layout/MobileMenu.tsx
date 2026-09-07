"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect } from "react";
import { motion } from "motion/react";
import { useLocale } from "@/lib/i18n/LocaleProvider";
import { cafe } from "@/data/cafe";
import { hours } from "@/data/hours";
import { location } from "@/data/location";
import { social } from "@/data/social";
import { placeImages } from "@/data/gallery";
import { telHref } from "@/lib/utils";
import { ThemeToggle } from "./ThemeToggle";
import { LangToggle } from "./LangToggle";
import { scrollToId } from "./SmoothScroll";
import type { NavLink } from "./Navbar";

export function MobileMenu({ links, onClose }: { links: NavLink[]; onClose: () => void }) {
  const { t, l } = useLocale();

  useEffect(() => {
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.__lenis?.stop();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.__lenis?.start();
      window.removeEventListener("keydown", onKey);
    };
  }, [onClose]);

  const go = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    if (href.startsWith("#")) {
      e.preventDefault();
      onClose();
      setTimeout(() => scrollToId(href.slice(1)), 350);
    } else {
      onClose();
    }
  };

  return (
    <motion.div
      id="mobile-menu"
      role="dialog"
      aria-modal="true"
      aria-label={t.nav.openMenu}
      className="fixed inset-0 z-40 flex flex-col bg-night text-cream"
      initial={{ clipPath: "inset(0 0 100% 0)" }}
      animate={{ clipPath: "inset(0 0 0 0)" }}
      exit={{ clipPath: "inset(0 0 100% 0)" }}
      transition={{ duration: 0.7, ease: [0.76, 0, 0.24, 1] }}
    >
      <div className="absolute inset-0 -z-10">
        <Image
          src={placeImages.studyBar}
          alt=""
          fill
          sizes="100vw"
          className="object-cover opacity-30"
          priority={false}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-night/40 via-night/80 to-night" />
      </div>

      <div className="container-x flex flex-1 flex-col justify-end pb-10 pt-28">
        <nav aria-label="Mobile" className="flex flex-col gap-1">
          {links.map((link, i) => (
            <motion.div
              key={link.id}
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ delay: 0.25 + i * 0.06, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            >
              <Link
                href={link.href}
                onClick={(e) => go(e, link.href)}
                className="group flex items-baseline gap-4 border-b border-white/10 py-3.5"
              >
                <span className="font-latin-body text-[0.65rem] tracking-[0.2em] text-amber">
                  0{i + 1}
                </span>
                <span className="font-display text-[2.4rem] leading-none text-cream transition-colors group-hover:text-amber rtl:text-[2.2rem] rtl:leading-[1.3]">
                  {link.label}
                </span>
              </Link>
            </motion.div>
          ))}
        </nav>

        <motion.div
          className="mt-8 grid grid-cols-2 gap-6 text-[0.8rem] text-cream/70"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.7, duration: 0.6 }}
        >
          <div>
            <p className="eyebrow mb-2 text-amber">{t.location.hours}</p>
            <p className="text-cream">{t.location.daily}</p>
            <p>{l(hours.display)}</p>
          </div>
          <div>
            <p className="eyebrow mb-2 text-amber">{t.location.hotline}</p>
            <a href={telHref(cafe.hotline)} className="font-latin-body text-cream" dir="ltr">
              {cafe.hotline}
            </a>
            <p className="mt-1 text-pretty">{l(location.addressShort)}</p>
          </div>
        </motion.div>

        <motion.div
          className="mt-8 flex items-center justify-between gap-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8, duration: 0.6 }}
        >
          <div className="flex items-center gap-2">
            <LangToggle tone="light" />
            <ThemeToggle tone="light" />
          </div>
          <div className="flex gap-4 text-[0.68rem] uppercase tracking-[0.16em] text-cream/60">
            {social.slice(0, 3).map((s) => (
              <a key={s.id} href={s.url} target="_blank" rel="noopener noreferrer" className="hover:text-amber">
                {s.label}
              </a>
            ))}
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
}
