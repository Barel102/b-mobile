# B-Mobile — Landing Page

Premium RTL Hebrew landing page for a phone repair business. Built with React, Tailwind CSS, Framer Motion, and Lucide React.

## Quick start

```bash
cd b-mobile
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173).

## Project structure

```
src/
  components/
    layout/Header.jsx
    sections/     # Hero, Features, Services, Stats, About, Store, Contact, Footer
    ui/           # Button, SectionHeading, ServiceCard, FeatureItem, IconBox
  data/content.js # All Hebrew copy — edit here
public/assets/    # Replace placeholder images with real photos
```

## Replace assets

Swap files under `public/assets/` (same filenames as in `src/data/content.js`) or update paths in `content.js`. Current images are SVG placeholders for development.

## SEO — robots.txt ו-sitemap

קבצים ב-`public/` (מועתקים אוטומטית לשורש האתר ב-build):

| קובץ | כתובת |
|------|--------|
| `robots.txt` | `/robots.txt` |
| `sitemap.xml` | `/sitemap.xml` |

לפני העלאה לאוויר, עדכן את הדומיין `https://b-mobile.co.il` בשני הקבצים לכתובת האמיתית שלך.

בדיקה מקומית אחרי `npm run dev`: [http://localhost:5173/robots.txt](http://localhost:5173/robots.txt)

## Build & performance

Lighthouse on `npm run dev` is misleading (unminified JS, HMR). Always measure production:

```bash
npm run build
npm run preview
```

Then run Lighthouse against `http://localhost:4173`.

**Image optimization** — before build, raster assets under `public/assets/` are compressed and paired with `.webp` files:

```bash
npm run optimize:images   # optional; also runs automatically on build
```

Use JPG/WebP or compressed PNG for photos; keep hero under ~200–400 KiB for strong LCP.
