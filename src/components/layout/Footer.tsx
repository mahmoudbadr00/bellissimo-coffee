"use client";

import Link from "next/link";
import { ArrowUp } from "lucide-react";
import { useLocale } from "@/lib/i18n/LocaleProvider";
import { cafe } from "@/data/cafe";
import { categories } from "@/data/categories";
import { hours } from "@/data/hours";
import { location } from "@/data/location";
import { social } from "@/data/social";
import { telHref } from "@/lib/utils";
import { Logo } from "./Logo";
import { ThemeToggle } from "./ThemeToggle";
import { LangToggle } from "./LangToggle";
import { useNavLinks } from "./Navbar";
import { scrollToId } from "./SmoothScroll";

export function Footer() {
  const { t, l } = useLocale();
  const links = useNavLinks();
  const year = new Date().getFullYear();

  return (
    <footer className="relative border-t border-line bg-bg-2 text-ink">
      <div className="container-x py-16 md:py-20">
        <div className="grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-[1.4fr_1fr_1fr_1fr_1fr]">
          <div className="flex flex-col gap-6 sm:col-span-2 lg:col-span-4 xl:col-span-1">
            <Logo />
            <p className="max-w-xs text-pretty text-[0.95rem] leading-relaxed text-muted">
              {t.footer.tagline}
            </p>
            <p className="font-latin text-[1.05rem] italic text-ink/80">
              “{cafe.slogan.en}”
            </p>
            <div className="flex items-center gap-2 pt-2">
              <LangToggle />
              <ThemeToggle />
            </div>
          </div>

          <FooterCol title={t.footer.explore}>
            {links.map((lnk) => (
              <li key={lnk.id}>
                <Link
                  href={lnk.href}
                  onClick={(e) => {
                    if (lnk.href.startsWith("#")) {
                      e.preventDefault();
                      scrollToId(lnk.href.slice(1));
                    }
                  }}
                  className="link-underline text-ink/85 hover:text-amber"
                >
                  {lnk.label}
                </Link>
              </li>
            ))}
          </FooterCol>

          <FooterCol title={t.footer.menuSections}>
            {categories.map((c) => (
              <li key={c.id}>
                <Link href={`/menu#${c.id}`} className="link-underline text-ink/85 hover:text-amber">
                  {l(c.name)}
                </Link>
              </li>
            ))}
          </FooterCol>

          <FooterCol title={t.footer.visit}>
            <li className="text-pretty text-ink/85">{l(location.address)}</li>
            <li>
              <a href={telHref(cafe.hotline)} className="font-latin-body text-ink/85 hover:text-amber" dir="ltr">
                {cafe.hotline}
              </a>
            </li>
            <li>
              <a href={telHref(cafe.secondaryPhone)} className="font-latin-body text-ink/85 hover:text-amber" dir="ltr">
                {cafe.secondaryPhoneDisplay}
              </a>
            </li>
            <li className="pt-2">
              <span className="eyebrow block">{t.footer.hours}</span>
              <span className="text-ink/85">
                {t.location.daily} · {l(hours.display)}
              </span>
            </li>
          </FooterCol>

          <FooterCol title={t.footer.follow}>
            {social.map((s) => (
              <li key={s.id}>
                <a
                  href={s.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex flex-wrap items-baseline gap-x-2 gap-y-0.5 text-ink/85 hover:text-amber"
                >
                  <span className="link-underline">{s.label}</span>
                  <span className="font-latin-body text-[0.75rem] text-muted" dir="ltr">
                    {s.handle}
                  </span>
                </a>
              </li>
            ))}
          </FooterCol>
        </div>

        <div className="mt-16 flex flex-col gap-4 border-t border-line pt-6 text-[0.75rem] text-muted md:flex-row md:items-center md:justify-between">
          <p>
            © {year} {l(cafe.name)} · {t.footer.rights}
          </p>
          <p>{t.footer.credit}</p>
          <button
            type="button"
            onClick={() => window.__lenis ? window.__lenis.scrollTo(0) : window.scrollTo({ top: 0, behavior: "smooth" })}
            className="inline-flex items-center gap-2 self-start uppercase tracking-[0.16em] hover:text-amber md:self-auto rtl:tracking-normal"
          >
            {t.footer.backToTop}
            <ArrowUp className="size-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <h3 className="eyebrow mb-5">{title}</h3>
      <ul className="flex flex-col gap-3 text-[0.92rem]">{children}</ul>
    </div>
  );
}
