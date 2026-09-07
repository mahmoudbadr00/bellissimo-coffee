import type { Review } from "@/types";

/**
 * Excerpts paraphrased from public Google reviews of the Benha branch,
 * as compiled in bellissimo-benha.md. Rating and count are the real Google figures.
 */
export const reviews: Review[] = [
  {
    id: "orchid",
    author: "Orchid",
    rating: 5,
    quote: {
      en: "A great experience. The coffee was perfectly made and the cherry chocolate was a fresh little masterpiece.",
      ar: "التجربة كانت رائعة، القهوة مظبوطة جدًا، والشيري تشوكليت تحفة وفريش.",
    },
    meta: { en: "Local Guide · Food 5 · Service 5 · Atmosphere 5", ar: "مرشد محلي · الطعام ٥ · الخدمة ٥ · الأجواء ٥" },
  },
  {
    id: "ahmed-asem",
    author: "Ahmed Asem",
    rating: 5,
    quote: {
      en: "Lovely drinks and juices, a comfortable place to sit, and fair prices. Popular with the university crowd, especially at night.",
      ar: "مشروبات وعصائر جميلة، جلسة مريحة، وأسعار متوسطة مش مبالغ فيها. مشهور بين طلبة الجامعة خصوصًا بالليل.",
    },
    meta: { en: "Local Guide · Quiet enough to talk easily", ar: "مرشد محلي · هادئ ويمكن التحدث بسهولة" },
  },
  {
    id: "amr",
    author: "Amr El Sebaey",
    rating: 5,
    quote: {
      en: "A good place to study. They don't play loud music, which is rare.",
      ar: "مكان جيد للمذاكرة لأنه لا يشغّل أغاني بصوت عالٍ.",
    },
    meta: { en: "Local Guide", ar: "مرشد محلي" },
  },
  {
    id: "esraa",
    author: "إسراء رجب",
    rating: 5,
    quote: {
      en: "Tidy, calm and beautiful. No music playing, and I hope it stays that way.",
      ar: "مرتب وهادي وجميل، ومفيش موسيقى، وأتمنى يفضل كده.",
    },
    meta: { en: "Dine-in", ar: "داخل المكان" },
  },
  {
    id: "youssef",
    author: "Youssef Rashad",
    rating: 5,
    quote: {
      en: "Great drinks, especially the red berries digestive. The staff have real taste.",
      ar: "المشروبات حلوة جدًا وخصوصًا الريد بيري دايجستيف، وذوق طاقم العمل عالي.",
    },
    meta: { en: "", ar: "" },
  },
  {
    id: "hosain",
    author: "7osain",
    rating: 5,
    quote: {
      en: "Excellent place, wonderful coffee. The French coffee especially, and the desserts are a big plus.",
      ar: "مكان ممتاز وقهوة رائعة، القهوة الفرنساوي بالذات، والحلويات إضافة كبيرة.",
    },
    meta: { en: "Food 5 · Service 5 · Atmosphere 5", ar: "الطعام ٥ · الخدمة ٥ · الأجواء ٥" },
  },
];

export const reviewTags = [
  { label: { en: "comfortable place", ar: "مكان مريح" }, count: 11 },
  { label: { en: "flat white", ar: "فلات وايت" }, count: 3 },
  { label: { en: "good place to study", ar: "مناسب للمذاكرة" }, count: 3 },
  { label: { en: "no loud music", ar: "بدون موسيقى صاخبة" }, count: 2 },
];
