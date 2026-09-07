/** Open daily, no weekly closure. Times are local to Africa/Cairo. */
export const hours = {
  open: { hour: 8, minute: 0 },
  close: { hour: 24, minute: 0 }, // midnight
  daily: true,
  display: { en: "8:00 AM – 12:00 AM", ar: "٨:٠٠ ص – ١٢:٠٠ ص" },
  displayShort: { en: "8 AM – 12 AM", ar: "٨ ص – ١٢ ص" },
  schemaOrg: "Mo-Su 08:00-24:00",
} as const;

export const bestTime = {
  en: "Quietest before noon. Afternoons and evenings fill up with Benha University students.",
  ar: "أهدأ وقت قبل الظهر. بعد الظهر وبالليل المكان بيتملي بطلاب جامعة بنها.",
} as const;
