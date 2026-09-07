# Bellissimo Coffee · Benha — website proposal

A production-quality website for the Benha branch of Bellissimo Coffee (branch nº 10), built from the café's real menu, address, hours, reviews and photography in `bellissimo-benha.md`.

## Run it

```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm start
```

## What's inside

| Area | Notes |
|---|---|
| **Stack** | Next.js 16 (App Router), TypeScript, Tailwind CSS v4, Motion (Framer Motion), Lenis smooth scroll, React Three Fiber + drei, next-themes, lucide-react |
| **Pages** | `/` — the story (hero → statement → signature trio → menu → story → the place → day-to-night → gallery → reviews → delivery → location → contact → social → CTA). `/menu` — the complete 108-item menu with sticky section nav, search and item details. |
| **3D** | `src/components/3d/HeroParticles.tsx` — warm light-dust over the facade, pointer parallax. `src/components/3d/CoffeeCup.tsx` — a procedurally built Bellissimo kraft cup with the brand stamp painted to a canvas texture; drag to spin. Both are lazy-loaded, pause off-screen and fall back to photography under `prefers-reduced-motion`. |
| **Languages** | English (LTR) and Arabic (RTL). Dictionary in `src/lib/i18n/dictionary.ts`; selection persists in `localStorage`. Menu item names use the café's own Arabic wording. |
| **Themes** | Night (default, cinematic) and Morning (cream editorial). Persisted via next-themes. |
| **Data** | All business facts live in `src/data/` (`cafe`, `menu`, `categories`, `hours`, `location`, `social`, `reviews`, `gallery`). Nothing about the business is hard-coded in components. |
| **Live status** | `useOpenNow` derives "Open now / Closed now" from the 8 AM – 12 AM daily hours in the Africa/Cairo time zone. |
| **Contact** | Front-end validated form with a success state; WhatsApp and hotline links go to the real delivery number. |
| **SEO** | Metadata, Open Graph, Twitter card and `CafeOrCoffeeShop` JSON-LD from the real data. |

## Imagery

- `public/images/place/` and `public/images/random/` are the café's own photographs (unchanged copies of `assets/`).
- `public/images/menu/` holds supporting product photography sourced from Unsplash for menu items the café has not photographed yet. Swap any file for the café's own shot and update the path in `src/data/menu.ts`.

## Before going live

Items flagged in the source file as needing confirmation from the café:

- Street addresses for the Zagazig, Shebin El-Kom and El-Mahalla branches (currently listed by city only).
- Whether the two hot-drink prices are Small / Large (assumed here) or Single / Double.
- Current menu prices and any seasonal items.
- The official logo files and brand guidelines (the wordmark here is typeset, not the café's script logo).
- `siteUrl` in `src/data/cafe.ts` for the final domain.
