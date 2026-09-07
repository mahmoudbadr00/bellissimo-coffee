"use client";

import type { ReactNode } from "react";
import { ThemeProvider } from "next-themes";
import { LocaleProvider } from "@/lib/i18n/LocaleProvider";
import { SmoothScroll } from "./SmoothScroll";
import { MenuModalProvider } from "@/components/menu/MenuModalProvider";

export function Providers({ children }: { children: ReactNode }) {
  return (
    <ThemeProvider
      attribute="class"
      defaultTheme="dark"
      enableSystem={false}
      storageKey="bellissimo-theme"
      disableTransitionOnChange={false}
    >
      <LocaleProvider>
        <SmoothScroll>
          <MenuModalProvider>{children}</MenuModalProvider>
        </SmoothScroll>
      </LocaleProvider>
    </ThemeProvider>
  );
}
