# Contributing to dwell3d

Thank you for considering contributing to **dwell3d**. Whether you are fixing an accessibility detail, refining the 3D scene, adding documentation, or proposing a new section or theme, contributions are warmly welcome.

## Running Locally

Prerequisites: Node.js 20+ and npm.

```bash
npm install
npm run dev
```

Useful scripts:

- `npm run dev` — Start the Vite development server
- `npm run typecheck` — Run TypeScript type checking (`tsc -b`)
- `npm run build` — Type-check and build the production bundle into `dist/`
- `npm run preview` — Serve the production build locally for verification

## Project Structure Tour

```text
.
├── index.html                  # Document shell, fonts, Open Graph / Twitter meta, favicon
├── public/
│   └── favicon.svg             # Geometric bronze-on-off-white SVG favicon
├── src/
│   ├── App.tsx                 # Top-level layout, skip link, scroll tracking, modal state
│   ├── index.css               # Tailwind CSS v4 @theme tokens, base styles, reduced-motion rules
│   ├── main.tsx                # React entry point
│   ├── components/
│   │   ├── Nav.tsx             # Sticky editorial header & responsive mobile menu
│   │   ├── Hero.tsx            # Lazy-loaded Three.js host, fallback plate, editorial hero overlay
│   │   ├── Projects.tsx        # Development portfolio grid
│   │   ├── ProjectModal.tsx    # Accessible specification modal with focus trap
│   │   ├── Amenities.tsx       # Numbered amenities & ethos grid
│   │   ├── Stats.tsx           # Key practice metrics strip
│   │   ├── Contact.tsx         # Advisory details & validated client-side enquiry form
│   │   └── Footer.tsx          # Editorial footer
│   ├── data/
│   │   └── site.ts             # Single-file typed site configuration (`siteConfig`)
│   └── three/
│       └── HeroScene.ts        # Procedural Three.js villa scene, lighting, scroll camera, cleanup
└── vite.config.ts              # Vite + React + Tailwind v4 + Three.js chunk splitting config
```

## Customising Content (`src/data/site.ts`)

Almost all copy, branding, portfolio listings, amenities, metrics, and contact information live in [`src/data/site.ts`](src/data/site.ts):

- Update `siteConfig.brand`, `siteConfig.nav`, and `siteConfig.hero` to match your brand and hero narrative.
- Add or edit developments inside `siteConfig.projectsSection.items`.
- Adjust `amenitiesSection`, `statsSection`, `contactSection`, and `footer` as needed.

All UI components read directly from `siteConfig`, keeping content changes isolated from layout code.

## Contribution Ideas

- **New Sections** — Floor plan selector, neighbourhood map, press/editorial strip, or construction timeline.
- **Themes & Palettes** — Alternate architectural material palettes (e.g., charcoal slate, coastal limestone, terracotta) defined via CSS custom properties in `src/index.css`.
- **Internationalisation (i18n)** — Multi-language `siteConfig` helpers and RTL layout support.
- **Accessibility** — Screen reader enhancements, keyboard navigation refinements, high-contrast checks, and reduced-motion improvements.
- **3D Scene Variants** — Optional procedural massing studies (e.g., hillside pavilion or timber tower) in `src/three/`.

## Pull Request Guidelines

1. Fork the repository and create a descriptive branch from `main` (e.g. `feat/floorplan-section` or `fix/modal-focus-trap`).
2. Keep pull requests focused on a single concern and avoid unrelated formatting or copy changes.
3. Verify locally before opening your PR:
   - `npm run typecheck` passes with zero errors.
   - `npm run build` succeeds cleanly with no chunk-size warnings.
   - Interactive flows work via keyboard navigation (`Tab`, `Shift+Tab`, `Escape`) and respect `prefers-reduced-motion`.
4. Use the pull request template to describe what changed, why, and how it was tested.

## Code Style Notes

- **TypeScript**: Strict mode is enabled (`"strict": true`, `noUnusedLocals`, `noUnusedParameters`, `verbatimModuleSyntax`). Prefer explicit interfaces and type-only imports (`import type { ... }`).
- **Styling**: Use Tailwind CSS v4 utilities and the `@theme` tokens in `src/index.css` (`bg-canvas`, `text-ink`, `text-accent`, `border-rule`) rather than hardcoding off-palette colours.
- **Three.js**: Keep `src/three/HeroScene.ts` dynamically imported so `three` stays out of the initial JS bundle. Track geometries/materials for disposal in `dispose()` and honour `prefers-reduced-motion`.
- **Zero Required External Assets**: Keep the template self-contained with procedural geometry and CSS tonal surfaces so it runs out of the box without third-party media dependencies.
