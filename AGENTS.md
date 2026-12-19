<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

## Project Overview

- **App**: AERO-9 Interactive 3D Showcase (`Next.js 16.5.3` App Router, `React 19.3.1`, `TypeScript 5.9.2`, `Tailwind CSS v4`, `R3F 9.8.2`, `drei 10.7.9`, `three 0.187.0`, `GSAP`, `Lenis`, `Zustand`).
- **Aesthetic**: Quiet-luxury Dark Matte Graphite (`#151618` backdrop, `#F1F5F9` primary headings, `#94A3B8` muted slate copy, glass surfaces `bg-[#1A1C20]/70 backdrop-blur-md border border-white/10`, 1px hairline buttons `border-white/25`).
- **Layout**: 4-section scrollytelling experience (`overview` Hero, `features` Macro Features + Exploded Anatomy toggle + 3D hotspots, `customizer` 3D Customizer with OrbitControls turntable, `specs` Bento Tech Specs & matte footer).
- **Assets**: `public/models/aero9-headphones.glb` (~8.17 MB) paired with `src/data/aero9-manifest.json`.

## Commands & Verification

- `npm run dev` — local dev server (writes to `.next/dev/`).
- `npm run typecheck` — `tsc --noEmit` (primary fast check).
- `npm run build` — production Turbopack build (writes to `.next/`, separate from `.next/dev/`). Note: do not run `rm -rf .next` while `next dev` is active.
- `npm run lint` — declared in `package.json`, though `eslint` is not currently installed in `devDependencies`.

## Critical Invariants & Gotchas

1. **Preserve `BEGIN:nextjs-agent-*` blocks above**: `next dev` regenerates them automatically; keep them committed and intact.
2. **Keep `alpha: true` on `<Canvas gl={{ ... }}>`** in `src/components/canvas/SceneCanvas.tsx`: with `three@0.187.0`, `alpha: false` causes drei `<ContactShadows />` to clear its render target to opaque black, drawing a visible gray square plane under the headphones.
3. **Zero-rerender bilingual 3D Canvas**: Never subscribe to `locale` inside `SceneCanvas.tsx` or the top-level `Aero9Model` component. Subscribe solely inside the leaf `HotspotPin` component inside `<Html>` so toggling `EN / TH` updates 3D labels without reloading or re-rendering the WebGL scene.
4. **Hydration safety**:
   - In `src/store/useShowcaseStore.ts`, always initialize `locale: 'en'` during SSR/initial hydration; restore `localStorage` (`aero9-locale`) strictly inside `hydrateLocale()` called from `SmoothScrollProvider`'s mount `useEffect`.
   - Round computed SVG trig coordinates (e.g., `.toFixed(2)` in `BatteryGaugeSvg` inside `src/components/ui/SpecsFooterSection.tsx`) to prevent Node vs. Blink 1-ULP hydration mismatches.
5. **60fps scroll & pointer loop**: Write high-frequency scroll progress, velocity, and pointer coordinates to the mutable `scrollState` object (`src/lib/scrollState.ts`) — do not put them in React state or Zustand.
6. **Camera framing & OrbitControls**: `CameraRig.tsx` uses `camera.setViewOffset` for horizontal/vertical framing so `OrbitControls` continues pivoting around the true origin without wobble. Never reparent GLB anchor nodes inside `useFrame`; convert coordinates using `localToWorld` → `worldToLocal`.
7. **Thai typography**: Load `Inter` and `IBM_Plex_Sans_Thai` via `next/font/google` in `src/app/layout.tsx`. Maintain the `html[lang="th"]` CSS rules in `src/app/globals.css` (`line-height: 1.65`, relaxed letter-spacing) so Thai vowels and tone marks never clip.
8. **Metadata & Open Graph**:
   - Use `getSiteUrl()` from `src/lib/site.ts` for `metadataBase`, JSON-LD, `robots.ts`, and `sitemap.ts` (never hardcode deployment URLs).
   - `src/app/opengraph-image.tsx` renders with Satori (`ImageResponse`): use inline `style` objects with explicit `display: 'flex'` on multi-child containers; avoid Tailwind classes and unsupported CSS (`backdropFilter`, `filter: blur`). Next.js automatically populates `twitter:image*` from `opengraph-image.tsx`.
9. **Deployment config**: `next.config.ts` holds `poweredByHeader: false`, `/models/:path*` CDN caching headers, `Content-Type: model/gltf-binary`, and basic security headers (`nosniff`, `Referrer-Policy`). Do not add an unnecessary `vercel.json`.
10. **Runtime HDR note**: `<Environment preset="studio" />` fetches its HDR from drei's CDN at browser runtime; keep that in mind if adding a strict Content-Security-Policy later.

## Conventions

- Keep code clean and strictly typed (no `any`).
- Use `cn()` from `src/lib/utils.ts` (`tailwind-merge`) for conditional or merged Tailwind classes.
- Keep `src/lib/translations.ts` updated in both `en` and `th` whenever changing UI copy, pricing, or hotspot labels.
- Keep `AGENTS.md` and `README.md` aligned when adding routes, scripts, or changing architecture.
