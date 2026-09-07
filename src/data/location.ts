import type { Branch, Localized } from "@/types";

export const location = {
  address: {
    en: "El-Villas, Street 45, next to the Children's Park, Benha, Qalyubia",
    ar: "الفلل، شارع ٤٥، بجوار حديقة الطفل، بنها، القليوبية",
  } satisfies Localized,
  addressShort: {
    en: "Street 45, El-Villas, Benha",
    ar: "شارع ٤٥، الفلل، بنها",
  } satisfies Localized,
  landmark: {
    en: "At the end of the villas, just before the Arab African Bank.",
    ar: "آخر الفلل، قبل البنك العربي الأفريقي.",
  } satisfies Localized,
  lat: 30.47765450187682,
  lng: 31.180039971182126,
  directionsUrl:
    "https://www.google.com/maps?saddr=My+Location&daddr=30.47765450187682,31.180039971182126",
  businessProfileUrl:
    "https://www.google.com/maps/place/%D8%A8%D9%84%D9%8A%D8%B3%D9%8A%D9%85%D9%88+%D8%A8%D9%86%D9%87%D8%A7/data=!4m2!3m1!1s0x14f7df9782fc7e79:0x6c2de1ae4e14672b",
  mapEmbedUrl:
    "https://maps.google.com/maps?q=30.47765450187682,31.180039971182126&z=16&output=embed",
  timeZone: "Africa/Cairo",
} as const;

export const branches: Branch[] = [
  {
    id: "benha",
    city: { en: "Benha", ar: "بنها" },
    governorate: { en: "Qalyubia", ar: "القليوبية" },
    address: {
      en: "El-Villas, Street 45, next to the Children's Park",
      ar: "الفلل، شارع ٤٥، بجوار حديقة الطفل",
    },
    isMain: true,
  },
  {
    id: "tanta-1",
    city: { en: "Tanta", ar: "طنطا" },
    governorate: { en: "Gharbia", ar: "الغربية" },
    address: {
      en: "Hassan Ibn Thabet St., off Hassan Hassib St., opposite Mohamed Said El-Erian Prep School for Boys",
      ar: "ش حسان بن ثابت، متفرع من ش حسن حسيب، أمام مدرسة محمد سعيد العريان الإعدادية بنين",
    },
  },
  {
    id: "tanta-2",
    city: { en: "Tanta (branch 2)", ar: "طنطا (فرع ٢)" },
    governorate: { en: "Gharbia", ar: "الغربية" },
    address: {
      en: "Said Street, opposite Kheir Zaman supermarket",
      ar: "شارع سعيد، أمام سوبر ماركت خير زمان",
    },
  },
  {
    id: "kafr-el-sheikh",
    city: { en: "Kafr El-Sheikh", ar: "كفر الشيخ" },
    governorate: { en: "Kafr El-Sheikh", ar: "كفر الشيخ" },
    address: {
      en: "66 El-Masnaa Street extension, downtown",
      ar: "٦٦ امتداد شارع المصنع، وسط البلد",
    },
  },
  {
    id: "zagazig",
    city: { en: "Zagazig", ar: "الزقازيق" },
    governorate: { en: "Sharqia", ar: "الشرقية" },
  },
  {
    id: "shebin-el-kom",
    city: { en: "Shebin El-Kom", ar: "شبين الكوم" },
    governorate: { en: "Monufia", ar: "المنوفية" },
  },
  {
    id: "el-mahalla",
    city: { en: "El-Mahalla", ar: "المحلة" },
    governorate: { en: "Gharbia", ar: "الغربية" },
  },
];

export const tantaLandline = "0403318188";
