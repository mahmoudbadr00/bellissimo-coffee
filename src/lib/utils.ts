import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import type { Locale } from "@/types";

// twMerge lets a className prop override a component's base classes
// (e.g. "hidden sm:inline-flex" must beat a built-in "inline-flex").
export const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

const ARABIC_DIGITS = ["٠", "١", "٢", "٣", "٤", "٥", "٦", "٧", "٨", "٩"];

export const toArabicDigits = (value: string | number) =>
  String(value).replace(/\d/g, (d) => ARABIC_DIGITS[Number(d)]);

export const formatNumber = (value: number, locale: Locale) =>
  locale === "ar" ? toArabicDigits(value) : String(value);

export const clamp = (v: number, min: number, max: number) =>
  Math.min(max, Math.max(min, v));

export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

export const telHref = (phone: string) => `tel:${phone.replace(/\s+/g, "")}`;

export const whatsappHref = (number: string, text?: string) =>
  `https://wa.me/${number.replace(/\D/g, "")}${text ? `?text=${encodeURIComponent(text)}` : ""}`;
