import type { Localized } from "@/types";

/** Source of truth: bellissimo-benha.md */
export const cafe = {
  name: { en: "Bellissimo Coffee", ar: "بليسيمو كوفي" } satisfies Localized,
  shortName: "Bellissimo",
  branch: { en: "Benha", ar: "بنها" } satisfies Localized,
  slogan: {
    en: "Where the taste of coffee can make your day",
    ar: "Where the taste of coffee can make your day",
  } satisfies Localized,
  type: {
    en: "Speciality coffee house · Bakery & desserts",
    ar: "كوفي هاوس متخصص · مخبوزات وحلويات",
  } satisfies Localized,
  branchNumber: 10,
  googleRating: 4.4,
  googleReviewCount: 205,
  hotline: "01203333827",
  hotlineIntl: "+201203333827",
  secondaryPhone: "+201211470279",
  secondaryPhoneDisplay: "+20 121 147 0279",
  whatsapp: "https://wa.me/201203333827",
  menuItemCount: 108,
  priceRange: { min: 35, max: 130 },
  currency: { en: "EGP", ar: "ج.م" } satisfies Localized,
  siteUrl: "https://bellissimo-benha.example",
} as const;

export const highlights: { id: string; label: Localized }[] = [
  { id: "no-music", label: { en: "No loud music", ar: "بدون موسيقى صاخبة" } },
  { id: "study", label: { en: "Study friendly", ar: "مناسب للمذاكرة" } },
  { id: "clean", label: { en: "Smoke-free, always clean", ar: "بدون تدخين · نظافة دائمة" } },
  { id: "delivery", label: { en: "Delivery available", ar: "خدمة دليفري" } },
];
