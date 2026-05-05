# AGENTS.md

## Developer Commands

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start dev server at `localhost:4321` |
| `npm run build` | Production build → `dist/` |
| `npm run preview` | Preview production build locally |
| `npm run astro <cmd>` | Run Astro CLI (e.g. `astro check`) |

Node version: `22` (see `.nvmrc`).

## Architecture

- **Framework**: Astro 5.x, static site (SSG only)
- **Styling**: Tailwind CSS v3
- **Interactive components**: React 19 via `@astrojs/react` (JSX components live alongside `.astro` files in `src/components/`)
- **Analytics**: Google Tag Manager via `@astrojs/partytown` (forwards `dataLayer.push`). Env var: `PUBLIC_GTM_ID`
- **Single page**: Only `src/pages/index.astro` exists. Additional routes (`/es/capitulo-1`, `/buscar-trabajo`, etc.) are not yet implemented as page files — the `dist/` folder may contain stale builds
- **Content**: Bilingual chapter markdown lives in `src/content/chapters/{en,es}/` but is **not wired** into a collection or pages yet
- **No tests, no linter, no typecheck** configured

## Deployment

Two GitHub Actions trigger on push to `main`:
1. **Firebase Hosting** (primary) — `firebase.json` uses `source: "."` for framework-aware build. Requires `FIREBASE_TOKEN` and `PUBLIC_GTM_ID` secrets
2. **GitHub Pages** (secondary) — deploys `dist/` to `gh-pages` branch

## Conventions

- All components are `.astro` files; `.tsx` not used yet despite React integration
- Dark theme default (`bg-[#020617]`)
- Public assets in `public/` (favicon, images, whitepaper.pdf)
