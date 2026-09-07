import type { MenuCategory, MenuSubcategory } from "@/types";

export const categories: MenuCategory[] = [
  {
    id: "hot",
    name: { en: "Hot Drinks", ar: "المشروبات الساخنة" },
    tagline: {
      en: "Espresso, pour over, French press and the classics.",
      ar: "إسبريسو، بور أوفر، فرنش برس والكلاسيكيات.",
    },
    cover: "/images/menu/cappuccino.jpg",
    accent: "#E3A85C",
  },
  {
    id: "cold",
    name: { en: "Cold Drinks", ar: "المشروبات الباردة" },
    tagline: {
      en: "Iced coffee, frappés, yogurt cups, smoothies and iced tea.",
      ar: "قهوة مثلجة، فرابيه، زبادي، سموزي وشاي مثلج.",
    },
    cover: "/images/menu/iced-caramel.jpg",
    accent: "#B8623F",
  },
  {
    id: "bakery",
    name: { en: "Sandwiches & Bakery", ar: "ساندوتشات ومخبوزات" },
    tagline: {
      en: "Smoked turkey, pepperoni, bagels, croissants and muffins.",
      ar: "تركي مدخن، ببروني، بيجل، كرواسون ومافن.",
    },
    cover: "/images/menu/croissant.jpg",
    accent: "#C98B3E",
  },
  {
    id: "waffles",
    name: { en: "Waffles, Pancakes & Cookies", ar: "وافل وبان كيك وكوكيز" },
    tagline: {
      en: "Chocolate waffles, mini pancakes and fresh cookies.",
      ar: "وافل شوكلت، ميني بان كيك وكوكيز طازجة.",
    },
    cover: "/images/menu/waffle-c.jpg",
    accent: "#A6532F",
  },
  {
    id: "tarts",
    name: { en: "Tarts & Cinnamon Rolls", ar: "تارت وسينامون رول" },
    tagline: {
      en: "Lemon, apple, Snickers, and cinnamon rolls four ways.",
      ar: "ليمون، تفاح، سنيكرز، وسينامون رول بأربع طرق.",
    },
    cover: "/images/random/coffe-with-dessert.jpg",
    accent: "#D9A066",
  },
  {
    id: "cakes",
    name: { en: "Cakes & Cheesecakes", ar: "كيك وتشيز كيك" },
    tagline: {
      en: "Lazy cake, red velvet, molten, Lotus cheesecake and more.",
      ar: "ليزي كيك، رد فلفت، مولتن، شيز كيك لوتس وأكثر.",
    },
    cover: "/images/menu/lazy-b.jpg",
    accent: "#8C4A2F",
  },
];

export const subcategories: MenuSubcategory[] = [
  {
    id: "iced-coffee",
    category: "cold",
    name: { en: "Iced Coffee & Frappé", ar: "قهوة وفرابيه باردة" },
  },
  {
    id: "yogurt",
    category: "cold",
    name: { en: "Yogurt & Digestive", ar: "زبادي وديجستف" },
  },
  {
    id: "smoothies",
    category: "cold",
    name: { en: "Smoothies, Iced Tea & Juices", ar: "سموزي وآيس تي وعصائر" },
  },
];

export const getCategory = (id: MenuCategory["id"]) =>
  categories.find((c) => c.id === id)!;
