# EverGreen Studio — Architecture & Real Estate

A bold, editorial, light-theme studio site: heavy grotesque type, giant wordmarks,
staggered project cards, numbered services, an awards table, star testimonials,
an image marquee, journal cards, and a blackout footer with a wall-height wordmark.

## Run

```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm run start   # production
```

## Stack

- **Next.js 14** (App Router), `next/image`, `next/font`
- **Tailwind CSS** with a custom light token system (`tailwind.config.ts`)
- **Framer Motion** — line-mask reveals, image clip-reveals, magnetic buttons,
  carousels, animated counters (gated by `prefers-reduced-motion` via `MotionConfig`)
- **Lenis** — smooth scroll (off under reduced-motion; paused with the mobile menu)
- **lucide-react** icons

### Type
- **Archivo** — heavy display grotesque (giant uppercase headings, wordmarks)
- **Inter** — body / UI

### Palette (warm light)
`paper #F2EFE7` canvas · `ink #15130E` near-black · `pine #1F4D38` restrained accent.

## Media (royalty-free)

- **Video** (`/public/videos`): `hero-estate`, `cta-aerial`, `loft-living` — 1080p
  H.264, audio stripped, `+faststart`, poster-first via `VideoBackground`. From Pexels.
- **Photography** (`/public/images`): architectural exteriors, interiors, portraits. From Unsplash.

Drop your own MP4s into `/public/videos` with the same names to swap the footage.

## Routes

| Route | Description |
| --- | --- |
| `/` | Hero · Studio + stats · Portfolio · Services · Awards · Testimonials · marquee band · Journal · FAQ · CTA |
| `/properties` | Filterable collection (type, city, price, beds, sort) — reads URL query |
| `/properties/[slug]` | Detail: gallery, specs, features, advisor, related (SSG, 10 residences) |

## Structure

```
app/                  layout (fonts, smooth scroll), pages, globals
components/layout/     Navbar, Footer
components/sections/   Hero, Studio, Portfolio, Services, Awards, Testimonials, StripBand, Journal, FAQ, CTABanner, PropertiesExplorer
components/ui/         Button, Magnetic, MaskText, RevealImage, Marquee, VideoBackground, PropertyCard, AccordionItem, …
lib/SmoothScroll.tsx   Lenis provider + MotionConfig
lib/data/              properties (10) + site content (services, awards, journal, FAQ)
lib/utils/             animation variants, cn()
```

All listing/content data lives in `lib/data/` — swap for a CMS/API without touching the UI.
