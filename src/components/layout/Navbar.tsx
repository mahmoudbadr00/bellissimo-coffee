"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { motion, AnimatePresence, useScroll, useMotionValueEvent } from "motion/react";
import { Phone } from "lucide-react";
import { useLocale } from "@/lib/i18n/LocaleProvider";
import { cafe } from "@/data/cafe";
import { cn, telHref } from "@/lib/utils";
import { Logo } from "./Logo";
import { ThemeToggle } from "./ThemeToggle";
import { LangToggle } from "./LangToggle";
import { MobileMenu } from "./MobileMenu";
import { scrollToId } from "./SmoothScroll";

export type NavLink = { id: string; label: string; href: string };

export function useNavLinks(): NavLink[] {
  const { t } = useLocale();
  const pathname = usePathname();
  const isHome = pathname === "/";
  const anchor = (id: string) => (isHome ? `#${id}` : `/#${id}`);
  return [
    { id: "menu", label: t.nav.menu, href: "/menu" },
    { id: "story", label: t.nav.story, href: anchor("story") },
    { id: "place", label: t.nav.place, href: anchor("place") },
    { id: "gallery", label: t.nav.gallery, href: anchor("gallery") },
    { id: "location", label: t.nav.location, href: anchor("location") },
    { id: "contact", label: t.nav.contact, href: anchor("contact") },
  ];
}

export function Navbar() {
  const { t } = useLocale();
  const pathname = usePathname();
  const isHome = pathname === "/";
  const links = useNavLinks();
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState(false);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (y) => {
    const prev = scrollY.getPrevious() ?? 0;
    setScrolled(y > 40);
    setHidden(y > 600 && y > prev && !open);
  });

  // Close the mobile menu whenever the route changes (derived during render).
  const [lastPath, setLastPath] = useState(pathname);
  if (lastPath !== pathname) {
    setLastPath(pathname);
    setOpen(false);
  }

  const overHero = isHome && !scrolled;
  const tone: "light" | "auto" = overHero || open ? "light" : "auto";

  const handleAnchor = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    if (href.startsWith("#")) {
      e.preventDefault();
      scrollToId(href.slice(1));
    }
  };

  return (
    <>
      <motion.header
        className="fixed inset-x-0 top-0 z-50"
        animate={{ y: hidden ? -120 : 0 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      >
        <div className="container-x">
          <div
            className={cn(
              "mt-3 flex items-center justify-between gap-4 rounded-full border px-4 py-2.5 transition-[background-color,border-color,backdrop-filter,box-shadow] duration-700 md:mt-4 md:px-5",
              scrolled && !open
                ? "border-line bg-surface/75 shadow-[0_10px_40px_-20px_rgba(0,0,0,0.5)] backdrop-blur-xl"
                : "border-transparent bg-transparent",
            )}
          >
            <Link href="/" aria-label={t.nav.home} className="shrink-0">
              <Logo compact tone={tone} />
            </Link>

            <nav aria-label="Primary" className="hidden items-center gap-1 lg:flex">
              {links.map((l) => (
                <Link
                  key={l.id}
                  href={l.href}
                  onClick={(e) => handleAnchor(e, l.href)}
                  className={cn(
                    "link-underline px-3 py-2 text-[0.74rem] font-semibold uppercase tracking-[0.16em] transition-colors duration-300 rtl:text-[0.92rem] rtl:tracking-normal",
                    tone === "light" ? "text-cream/85 hover:text-cream" : "text-ink/80 hover:text-ink",
                    pathname === l.href && "text-amber",
                  )}
                >
                  {l.label}
                </Link>
              ))}
            </nav>

            <div className="flex items-center gap-2">
              <LangToggle tone={tone} className="hidden sm:inline-flex" />
              <ThemeToggle tone={tone} className="hidden sm:inline-flex" />
              <a
                href={telHref(cafe.hotline)}
                className="hidden h-10 items-center gap-2 rounded-full bg-amber px-4 text-[0.7rem] font-semibold uppercase tracking-[0.16em] text-night transition-colors hover:bg-amber-2 md:inline-flex rtl:text-[0.88rem] rtl:tracking-normal"
              >
                <Phone className="size-3.5" />
                {t.nav.order}
              </a>
              <button
                type="button"
                onClick={() => setOpen((v) => !v)}
                aria-expanded={open}
                aria-controls="mobile-menu"
                aria-label={open ? t.nav.closeMenu : t.nav.openMenu}
                className={cn(
                  "relative inline-flex size-10 items-center justify-center rounded-full border transition-colors lg:hidden",
                  tone === "light" ? "border-white/15 text-cream" : "border-line text-ink",
                )}
              >
                <span className="relative block h-3 w-5">
                  <motion.span
                    className="absolute inset-x-0 top-0 h-px bg-current"
                    animate={open ? { y: 6, rotate: 45 } : { y: 0, rotate: 0 }}
                  />
                  <motion.span
                    className="absolute inset-x-0 top-1.5 h-px bg-current"
                    animate={open ? { opacity: 0 } : { opacity: 1 }}
                  />
                  <motion.span
                    className="absolute inset-x-0 bottom-0 h-px bg-current"
                    animate={open ? { y: -6, rotate: -45 } : { y: 0, rotate: 0 }}
                  />
                </span>
              </button>
            </div>
          </div>
        </div>
      </motion.header>

      <AnimatePresence>
        {open && <MobileMenu links={links} onClose={() => setOpen(false)} />}
      </AnimatePresence>
    </>
  );
}
