# dwell3d

An open source editorial real-estate developer template with a scroll-driven procedural Three.js 3D architectural showcase.

**Live demo:** _Coming soon (add deployment URL after deploy)_

## Screenshots

<!-- Add desktop and mobile screenshots here once captured (e.g. docs/screenshot-hero.png) -->
_Screenshots coming soon._

## Features

- **Scroll-Driven 3D Hero** — Procedural Three.js villa massing, pool, low-poly landscaping, directional sun lighting, fog, and smooth scroll-linked camera orbit/dolly with idle motion. Zero external 3D assets or textures required.
- **Single-File Content Config** — Edit [`src/data/site.ts`](src/data/site.ts) to customize brand identity, navigation, hero copy, developments, amenities, stats, and contact details across the entire site.
- **Editorial Architecture Aesthetic** — Off-white canvas (`#f7f5f0`), near-black typography, deep bronze-olive accent, hairline rules, Fraunces display serif paired with Inter sans-serif.
- **Interactive Development Portfolio** — Responsive project grid with an accessible specification modal and enquiry CTA.
- **Front-End Enquiry Form** — Validated contact form with instant confirmation state, ready to wire into any form backend or CRM webhook.
- **Zero External Media Dependencies** — No external image URLs; all visuals are driven by the 3D scene and architectural surface swatches.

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

## Customizing Content

All copy, portfolio developments, amenities, metrics, and contact information live in a single typed file:

```
src/data/site.ts
```

Open `src/data/site.ts` and update the exported `siteConfig` object. Every section and modal on the page reads directly from that configuration.

To swap or extend the 3D villa scene, inspect [`src/three/HeroScene.ts`](src/three/HeroScene.ts).

## Tech Stack

- [Vite](https://vite.dev/) + [React](https://react.dev/) + [TypeScript](https://www.typescriptlang.org/)
- [Tailwind CSS v4](https://tailwindcss.com/) (`@tailwindcss/vite`)
- [Three.js](https://threejs.org/) (vanilla WebGL scene, no wrapper overhead)

## Roadmap

- [ ] Alternate architectural theme presets (charcoal slate, coastal sand, terracotta)
- [ ] Additional procedural 3D massing studies in `src/three/`
- [ ] Multi-language (`i18n`) config & RTL layout support
- [ ] Optional CMS / headless JSON adapter examples for `src/data/site.ts`
- [ ] Pre-wired serverless contact form handlers (Resend / Formspree / Webhook)

## License

MIT — Copyright (c) 2026 Monirul Polash. See [LICENSE](LICENSE).

Created by Monirul Polash — Shade Studio
