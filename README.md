# Savia Secrets (SS) — Luxury Beauty Salon & Lash Atelier

A luxury editorial React + Tailwind CSS website for **Savia Secrets** (`SS`), featuring the exact official brand logo artwork, a bespoke **SS** monogram, dual **Silk Ivory / Velvet Burgundy (`#380E0F`)** theme switching with a radial velvet wipe, and effortless **WhatsApp & Instagram** booking.

## Quick Start

```bash
npm install
npm run dev
```

To build for production:

```bash
npm run build
npm run preview
```

## Updating Contact Details, Pricing & Photos

Everything editable lives in one file: **`src/data/studio.js`**.

- **WhatsApp Number**: Update `STUDIO.whatsappNumber` (international format, digits only, no `+`) and `STUDIO.whatsappDisplay`.
- **Instagram Handle**: Update `STUDIO.instagramHandle` and `STUDIO.instagramUrl`.
- **Studio Location & Hours**: Update `STUDIO.city`, `STUDIO.address`, `STUDIO.hours`.
- **Lash Styles & Prices**: Edit the `LASH_STYLES` array (Classic, Hybrid, Wispy Cat-Eye, Russian Volume, Mega Volume, Lash Care & Refresh).
- **Photos**: Replace the `image` URLs inside `src/data/studio.js` (or put real photos in `public/images/` and reference them like `/images/hybrid.jpg`).

## Brand Assets
The exact transparent logo PNGs extracted from the official logo image live in `public/images/`:
- `savia-wordmark.png` / `savia-wordmark-burgundy.png`
- `savia-full-logo.png` / `savia-full-logo-burgundy.png`
