import type { GalleryImage } from "@/types";

/** Real photographs of the Benha branch and Bellissimo products. */
export const placeImages = {
  facade: "/images/place/place1.jpg",
  lounge: "/images/place/place2.jpg",
  banquette: "/images/place/place3.jpg",
  butFirstCoffee: "/images/place/place4.jpg",
  studyBar: "/images/place/place5.jpg",
  terrazzo: "/images/place/place6.jpg",
  longTable: "/images/place/place7.jpg",
  bar: "/images/place/place8.jpg",
  twoCups: "/images/random/2cups.jpg",
  cinnamonRoll: "/images/random/coffe-with-dessert.jpg",
  icedCup: "/images/random/cup.jpg",
} as const;

export const gallery: GalleryImage[] = [
  {
    src: placeImages.facade,
    alt: { en: "The brick facade of Bellissimo Coffee Benha lit up at night", ar: "واجهة بليسيمو كوفي بنها بالطوب مضاءة ليلًا" },
    width: 960,
    height: 1280,
    kind: "exterior",
  },
  {
    src: placeImages.bar,
    alt: { en: "The speciality coffee bar with espresso machines and pour-over station", ar: "بار القهوة المتخصصة بماكينات الإسبريسو ومحطة البور أوفر" },
    width: 1186,
    height: 1280,
    kind: "interior",
  },
  {
    src: placeImages.studyBar,
    alt: { en: "Long wooden counter along the exposed brick wall with chalkboard art", ar: "كاونتر خشبي طويل على حائط الطوب مع لوحات الطباشير" },
    width: 960,
    height: 1280,
    kind: "interior",
  },
  {
    src: placeImages.cinnamonRoll,
    alt: { en: "Lotus cinnamon roll and a cappuccino in a Bellissimo cup", ar: "سينامون رول لوتس وكابتشينو في كوب بليسيمو" },
    width: 1024,
    height: 1280,
    kind: "product",
  },
  {
    src: placeImages.butFirstCoffee,
    alt: { en: "'But first coffee' painted on the brick wall above the high tables", ar: "عبارة 'But first coffee' على حائط الطوب فوق الطاولات العالية" },
    width: 960,
    height: 1280,
    kind: "interior",
  },
  {
    src: placeImages.twoCups,
    alt: { en: "Two Bellissimo takeaway cups in a carrier", ar: "كوبان تيك أواي من بليسيمو في حامل" },
    width: 1056,
    height: 610,
    kind: "product",
  },
  {
    src: placeImages.lounge,
    alt: { en: "Green velvet armchairs and a plant by the window", ar: "كراسي مخملية خضراء ونبتة بجانب النافذة" },
    width: 960,
    height: 1280,
    kind: "interior",
  },
  {
    src: placeImages.terrazzo,
    alt: { en: "Terrazzo floor, brick pillar and a wooden screen", ar: "أرضية تيرازو، عمود طوب، وبارتيشن خشبي" },
    width: 960,
    height: 1280,
    kind: "interior",
  },
  {
    src: placeImages.icedCup,
    alt: { en: "An iced latte in a Bellissimo cup next to a laptop", ar: "أيس لاتيه في كوب بليسيمو بجانب لابتوب" },
    width: 1367,
    height: 2048,
    kind: "product",
  },
  {
    src: placeImages.banquette,
    alt: { en: "Orange leather banquette and the merchandise shelf", ar: "كنبة جلد برتقالية ورف المنتجات" },
    width: 960,
    height: 1280,
    kind: "interior",
  },
  {
    src: placeImages.longTable,
    alt: { en: "The communal wooden table and green velvet chairs", ar: "الطاولة الخشبية المشتركة والكراسي المخملية الخضراء" },
    width: 960,
    height: 1280,
    kind: "interior",
  },
];
