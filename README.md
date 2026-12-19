# AERO-9 — Interactive 3D Showcase

An interactive, quiet-luxury product showcase for the **AERO-9** brushed titanium wireless over-ear headphones, built with **Next.js 16**, **React Three Fiber**, **GSAP**, **Lenis**, and instant **English / Thai** localization.

## Features

- **4-Section 3D Scrollytelling**
  1. **01 // Hero** — Dark Matte Graphite (`#151618`) studio presentation with animated concentric acoustic rings, velocity-reactive kinetic soundwave lines, diffused radial backlight halo, micro-sparkles, and subtle pointer parallax.
  2. **02 // Precision Acoustics** — Interactive **Exploded Anatomy** toggle that separates the headband, earcups, 40mm beryllium drivers, ANC DSP PCB, and cushions along X/Y/Z axes, paired with 5 clickable 3D `<Html>` hotspot callouts.
  3. **03 // Customizer** — Real-time PBR material customization across 4 colorways (*Matte Black*, *Titanium Silver*, *Sage Green*, *Solar Amber*), 2 finishes (*Anodized Metal*, *Matte Polymer*), and 2 cushion materials (*Perforated Leather*, *Mesh Fabric* with procedural woven canvas textures), plus OrbitControls turntable inspection and wishlist/pre-order modals.
  4. **04 // Tech Specs & Footer** — Bento specifications grid (battery gauge, ANC attenuation waveform, frequency response graph, live 3D Hi-Res showcase window), model comparison modal, and matte footer.
- **Instant EN / TH Bilingual Support**
  - Switches all UI copy, pricing (`$299` / `฿10,900`), and 3D `<Html>` hotspot annotations immediately without reloading the WebGL `<Canvas>` or resetting scroll position.
  - Persists locale preference in `localStorage` (`aero9-locale`) with hydration-safe mounting.
  - Pairs `Inter` for Latin/numerals with `IBM Plex Sans Thai` for Thai glyphs, adjusting line-height and letter-spacing automatically when Thai mode is active.
- **Production-Ready SEO & Metadata**
  - Dynamic `1200×630` Open Graph / Twitter preview card generated via `next/og` (`src/app/opengraph-image.tsx`).
  - Static `/robots.txt`, `/sitemap.xml`, `metadataBase`, canonical URL, and `Product` JSON-LD structured data driven by `src/lib/site.ts`.

## Tech Stack

| Layer | Package |
| --- | --- |
| Framework | Next.js `16.5.3` (App Router, Turbopack) |
| UI & Language | React `19.3.1`, TypeScript `5.9.2`, Tailwind CSS `4.3.5`, `tailwind-merge` `3.7.3`, `lucide-react` |
| 3D / WebGL | Three.js `0.187.0`, `@react-three/fiber` `9.8.2`, `@react-three/drei` `10.7.9` |
| Motion & State | GSAP `3.13.0`, Lenis `1.3.11`, Zustand `5.0.8` |

## Project Structure

```text
├── public/
│   └── models/
│       └── aero9-headphones.glb       # Optimized 3D GLB model (~8.17 MB)
├── src/
│   ├── app/
│   │   ├── globals.css                # Matte graphite theme tokens & Thai typography rules
│   │   ├── icon.svg                   # Minimalist SVG favicon
│   │   ├── layout.tsx                 # Fonts (Inter + IBM Plex Sans Thai) & SEO metadata
│   │   ├── opengraph-image.tsx        # Generated 1200×630 Open Graph / Twitter card
│   │   ├── page.tsx                   # Main 4-section page + Product JSON-LD
│   │   ├── robots.ts                  # /robots.txt generator
│   │   └── sitemap.ts                 # /sitemap.xml generator
│   ├── components/
│   │   ├── canvas/
│   │   │   ├── AcousticBackground.tsx # Rings, sine waves, radial halo, sparkles
│   │   │   ├── Aero9Model.tsx         # GLB loader, PBR customizer, exploded view & hotspots
│   │   │   ├── CameraRig.tsx          # Scroll-blended camera & OrbitControls
│   │   │   ├── CanvasLoader.tsx       # Localized Suspense fallback
│   │   │   ├── PedestalStage.tsx      # Turntable stage shown in Customizer
│   │   │   └── SceneCanvas.tsx        # Fixed full-screen R3F Canvas, studio lighting & ErrorBoundary
│   │   └── ui/
│   │       ├── CustomizerSection.tsx
│   │       ├── FeaturesSection.tsx
│   │       ├── HeroSection.tsx
│   │       ├── Modals.tsx
│   │       ├── Navbar.tsx
│   │       ├── SmoothScrollProvider.tsx
│   │       └── SpecsFooterSection.tsx
│   ├── data/
│   │   └── aero9-manifest.json        # Part names & explode offsets matching the GLB
│   ├── lib/
│   │   ├── constants.ts               # Colorways, finishes, cushions, hotspots, compare rows
│   │   ├── scrollState.ts             # Mutable ref for 60fps scroll/pointer sync
│   │   ├── site.ts                    # Shared site constants & Vercel-aware URL resolver
│   │   ├── textures.ts                # Procedural woven Mesh Fabric canvas textures
│   │   ├── translations.ts            # Full EN / TH copy dictionary
│   │   └── utils.ts                   # cn() helper powered by tailwind-merge
│   └── store/
│       └── useShowcaseStore.ts        # Zustand store (locale, customizer, modals, hotspots)
├── next.config.ts                     # Security headers & GLB CDN caching/MIME headers
└── package.json
```

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start local development server (`.next/dev/`) |
| `npm run typecheck` | Run TypeScript check (`tsc --noEmit`) |
| `npm run build` | Build production bundle with Turbopack (`.next/`) |
| `npm run start` | Serve production build |
| `npm run lint` | Declared in `package.json` (`eslint` is not installed in `devDependencies` yet) |

## Deploying to Vercel

This repo is configured for zero-config Vercel deployments:

1. Import the GitHub repository in the Vercel Dashboard (**Add New Project**).
2. Keep the default settings (Framework: **Next.js**, Build Command: `next build`).
3. Click **Deploy**.

- **Environment variables**: None required. `canonical`, `og:image`, `robots.txt`, and `sitemap.xml` automatically resolve via `VERCEL_PROJECT_PRODUCTION_URL` / `VERCEL_URL` inside `src/lib/site.ts`. Set `NEXT_PUBLIC_SITE_URL` if you want to override the canonical origin explicitly (for example, a custom domain).
- **Caching & MIME headers**: `next.config.ts` serves `/models/aero9-headphones.glb` with `Content-Type: model/gltf-binary` and caches `/models/:path*` with `public, max-age=86400, stale-while-revalidate=604800`, alongside `X-Content-Type-Options: nosniff` and `Referrer-Policy: strict-origin-when-cross-origin`.

## Notes

- `<Environment preset="studio" />` in `src/components/canvas/SceneCanvas.tsx` fetches the studio HDR environment from drei's CDN at browser runtime.
- Copy and pricing for English/Thai live in `src/lib/translations.ts`; product options, hotspots, and explode layer Z-offsets live in `src/lib/constants.ts`.
