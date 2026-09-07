export type Locale = "en" | "ar";

export type Localized = Record<Locale, string>;

export type CategoryId =
  | "hot"
  | "cold"
  | "bakery"
  | "waffles"
  | "tarts"
  | "cakes";

export type SubcategoryId = "iced-coffee" | "yogurt" | "smoothies";

export type ItemTag = "recommended" | "signature" | "seasonal";

export interface MenuItem {
  id: string;
  number: number;
  name: Localized;
  description?: Localized;
  category: CategoryId;
  subcategory?: SubcategoryId;
  /** Base price in EGP (small size or single size). */
  price: number;
  /** Large size price in EGP when two sizes exist. */
  priceLarge?: number;
  image?: string;
  featured?: boolean;
  tags?: ItemTag[];
}

export interface MenuCategory {
  id: CategoryId;
  name: Localized;
  tagline: Localized;
  cover: string;
  accent: string;
}

export interface MenuSubcategory {
  id: SubcategoryId;
  category: CategoryId;
  name: Localized;
}

export interface Branch {
  id: string;
  city: Localized;
  governorate: Localized;
  address?: Localized;
  isMain?: boolean;
}

export interface SocialLink {
  id: string;
  label: string;
  handle: string;
  url: string;
}

export interface Review {
  id: string;
  author: string;
  rating: number;
  quote: Localized;
  meta: Localized;
}

export interface GalleryImage {
  src: string;
  alt: Localized;
  width: number;
  height: number;
  kind: "exterior" | "interior" | "product" | "detail";
}
