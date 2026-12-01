# Ace Senior Living — Website

Static marketing site built from the Figma file (Oldwise → Ace Senior Living pages).

**Stack:** Astro 7 (static output) + React 19 components + Tailwind CSS 4. Fonts (Libre Baskerville, Source Sans 3) are self-hosted via Fontsource.

Pages: `/` · `/about/` · `/services/` · `/life-at-ace/` · `/contact/` · `/thank-you/`

## Getting started

```bash
npm install
npm run fetch-assets   # downloads the real photos + icons from Figma (see below)
npm run dev            # http://localhost:4321
npm run build          # outputs static site to dist/
```

## 1. Images (do this first)

`public/images/` ships with grey placeholders using the final filenames. `npm run fetch-assets` replaces them with the real Figma images.

The Figma download links expire **7 days after Nov 30, 2026**. After that, export the images from Figma manually using the filenames listed in `scripts/fetch-figma-assets.sh`.

## 2. Where things live

| What | File |
|---|---|
| Phone, email, address, social links | `src/data/site.js` → `business` |
| Nav links | `src/data/site.js` → `nav` |
| Service cards (all 6) | `src/data/site.js` → `services` |
| FAQs (Life at Ace shows all 10; Home/Services show 4) | `src/data/site.js` → `faqs`, `shortFaqs` |
| Colors, fonts, type scale, buttons | `src/styles/global.css` |
| Shared sections (About intro, Why Choose Us, Values, Pricing, FAQ, CTA…) | `src/components/sections.jsx` |
| Header (mobile menu) / Footer | `src/components/Header.jsx`, `Footer.jsx` |
| SEO title, description, schema | each page's `<BaseLayout title description>` + `src/layouts/BaseLayout.astro` |

## 3. Before launch — confirm with client

- [x] Phone: 705-555-0100 (confirmed)
- [x] Email: info@aceseniorliving.com
- [ ] Domain → set `SITE_URL` in `astro.config.mjs` (used for sitemap, canonical URLs, schema)
- [ ] Instagram / Facebook / YouTube URLs
- [ ] Pricing (currently "TBD" per design)
- [ ] Logo file (design uses a text logo; swap in `Header.jsx` + `Footer.jsx` once final)
- [ ] Replace the illustrated map on Contact with a Google Maps embed (optional)

## 4. Forms

Tour, contact and newsletter forms use Netlify Forms markup (`data-netlify="true"`) and redirect to `/thank-you/`. Deploy on Netlify and submissions show up in the dashboard with zero backend. On another host, point each form's `action` at Formspree or similar.

## 5. Deploy

Netlify or Vercel: build command `npm run build`, publish directory `dist`.

## Notes on deviations from Figma

- Hero eyebrow text lightened (#a9c2ab) — the Figma sage-on-dark failed contrast.
- Life at Ace breadcrumb says "Life At Ace" (Figma had "About Us", looked like a copy-paste slip).
- "About Us ⌄" / "Care ⌄" dropdown arrows dropped: there are no sub-pages yet.
- FAQ items are real accordions (first one open), so Life at Ace is shorter than the all-expanded Figma frame.
- Footer "Subscribe" button got a light outline so it's visible on the green background.
