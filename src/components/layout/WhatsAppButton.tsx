"use client";

import { motion, useScroll, useMotionValueEvent } from "motion/react";
import { useState } from "react";
import { useLocale } from "@/lib/i18n/LocaleProvider";
import { cafe } from "@/data/cafe";
import { whatsappHref } from "@/lib/utils";

function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
      <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2 22l5.25-1.38c1.45.79 3.08 1.21 4.79 1.21 5.46 0 9.91-4.45 9.91-9.91S17.5 2 12.04 2m0 1.67c4.54 0 8.24 3.7 8.24 8.24 0 4.54-3.7 8.24-8.24 8.24-1.52 0-3.01-.42-4.3-1.2l-.31-.18-3.12.82.83-3.04-.2-.32a8.2 8.2 0 0 1-1.26-4.38c0-4.54 3.7-8.24 8.24-8.24M8.53 7.33c-.16 0-.43.06-.66.31-.22.25-.87.86-.87 2.07 0 1.22.89 2.39 1 2.56.14.17 1.76 2.67 4.25 3.73.59.27 1.05.42 1.41.53.59.19 1.13.16 1.56.1.48-.07 1.46-.6 1.67-1.18.21-.58.21-1.07.15-1.18-.07-.1-.23-.16-.48-.27-.25-.14-1.47-.74-1.69-.82-.23-.08-.37-.12-.56.12-.16.25-.64.81-.78.97-.15.17-.29.19-.53.07-.26-.13-1.06-.39-2-1.23-.74-.66-1.23-1.47-1.38-1.72-.12-.24-.01-.39.11-.5.11-.11.27-.29.37-.44.13-.14.17-.25.25-.41.08-.17.04-.31-.02-.43-.06-.11-.56-1.35-.77-1.84-.2-.48-.4-.42-.56-.43-.14 0-.3-.01-.47-.01" />
    </svg>
  );
}

export function WhatsAppButton() {
  const { t } = useLocale();
  const { scrollY } = useScroll();
  const [visible, setVisible] = useState(false);
  useMotionValueEvent(scrollY, "change", (y) => setVisible(y > 500));

  return (
    <motion.a
      href={whatsappHref(cafe.hotlineIntl, t.menu.whatsappText)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={t.whatsapp}
      className="group fixed bottom-5 end-5 z-40 flex h-12 items-center gap-3 rounded-full bg-[#25D366] pe-5 ps-3 text-[0.72rem] font-semibold uppercase tracking-[0.14em] text-night shadow-[0_16px_40px_-12px_rgba(37,211,102,0.6)] md:bottom-7 md:end-7 rtl:text-[0.88rem] rtl:tracking-normal"
      initial={{ opacity: 0, y: 30, scale: 0.9 }}
      animate={visible ? { opacity: 1, y: 0, scale: 1 } : { opacity: 0, y: 30, scale: 0.9 }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      whileHover={{ scale: 1.04 }}
      whileTap={{ scale: 0.96 }}
      style={{ pointerEvents: visible ? "auto" : "none" }}
    >
      <WhatsAppIcon className="size-6" />
      <span className="hidden sm:inline">{t.whatsapp}</span>
    </motion.a>
  );
}
