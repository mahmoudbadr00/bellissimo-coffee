import type { Metadata, Viewport } from "next";
import "./globals.css";
import { fontVariables } from "@/lib/fonts";
import { Providers } from "@/components/layout/Providers";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { WhatsAppButton } from "@/components/layout/WhatsAppButton";
import { cafe } from "@/data/cafe";
import { location } from "@/data/location";
import { hours } from "@/data/hours";
import { social } from "@/data/social";

const title = `${cafe.name.en} Benha · ${cafe.slogan.en}`;
const description =
  "Bellissimo Coffee Benha: a speciality coffee house and bakery at El-Villas, Street 45, next to the Children's Park. Open daily 8 AM to midnight. No loud music, study friendly, delivery hotline 01203333827.";

export const metadata: Metadata = {
  metadataBase: new URL(cafe.siteUrl),
  title: {
    default: title,
    template: `%s · ${cafe.name.en} Benha`,
  },
  description,
  keywords: [
    "Bellissimo Coffee",
    "بليسيمو كوفي",
    "كافيه بنها",
    "coffee shop Benha",
    "كوفي شوب بنها",
    "مكان مذاكرة بنها",
    "حلويات بنها",
    "شارع 45 بنها",
  ],
  openGraph: {
    type: "website",
    locale: "en_US",
    alternateLocale: "ar_EG",
    siteName: `${cafe.name.en} Benha`,
    title,
    description,
    images: [{ url: "/images/place/place1.jpg", width: 960, height: 1280, alt: "Bellissimo Coffee Benha at night" }],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["/images/place/place1.jpg"],
    site: "@EgyptBellissimo",
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#0f0c0a" },
    { media: "(prefers-color-scheme: light)", color: "#f3ebe0" },
  ],
  width: "device-width",
  initialScale: 1,
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "CafeOrCoffeeShop",
  name: cafe.name.en,
  alternateName: cafe.name.ar,
  slogan: cafe.slogan.en,
  telephone: [cafe.hotlineIntl, cafe.secondaryPhone],
  address: {
    "@type": "PostalAddress",
    streetAddress: "El-Villas, Street 45, next to the Children's Park",
    addressLocality: "Benha",
    addressRegion: "Qalyubia",
    addressCountry: "EG",
  },
  geo: { "@type": "GeoCoordinates", latitude: location.lat, longitude: location.lng },
  openingHours: hours.schemaOrg,
  priceRange: `EGP ${cafe.priceRange.min} – ${cafe.priceRange.max}`,
  servesCuisine: ["Coffee", "Desserts", "Bakery", "Sandwiches"],
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: cafe.googleRating,
    reviewCount: cafe.googleReviewCount,
  },
  sameAs: social.map((s) => s.url),
  image: `${cafe.siteUrl}/images/place/place1.jpg`,
  hasMap: location.businessProfileUrl,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" dir="ltr" className={`${fontVariables} dark`} suppressHydrationWarning>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="min-h-dvh antialiased">
        <Providers>
          <a
            href="#main"
            className="sr-only focus:not-sr-only focus:fixed focus:start-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-amber focus:px-4 focus:py-2 focus:text-night"
          >
            Skip to content
          </a>
          <Navbar />
          <main id="main">{children}</main>
          <Footer />
          <WhatsAppButton />
        </Providers>
      </body>
    </html>
  );
}
