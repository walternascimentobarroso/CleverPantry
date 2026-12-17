# CleverPantry

> Plan your shopping, track what's in your fridge, pantry and freezer, and cook with what you already have.

CleverPantry is a small, privacy-first kitchen companion. It runs entirely in the browser: no accounts, no backend, no tracking. Your data never leaves your device.

## Live demo

| Project | What it is | URL |
|---|---|---|
| [`app/`](app/) | The application | https://app-drab-gamma-16.vercel.app/ |
| [`site/`](site/) | Landing page + legal pages | https://site-delta-pearl-91.vercel.app/ |

## Features

- **Shopping lists**: multiple lists, progress tracking, and per-item brand, store, price and quantity with a purchase total.
- **Fridge, pantry and freezer**: move bought items to where they live, with optional expiry dates and a "use first" highlight for what expires soon.
- **Recipe suggestions**: pick a meal type and get recipes matched against the ingredients you have on hand.
- **English and Portuguese** (`pt` is pt-BR), detected from the browser and switchable at any time.
- **Light, dark and system themes.**
- **Local-only storage** in `localStorage`.

### About "smart" recipes

Recipe suggestions are **not** powered by an LLM today. They come from a built-in catalogue and are matched locally against your items (`matchIngredients` in [`app/src/hooks/recipes.ts`](app/src/hooks/recipes.ts)). Real AI generation is on the [roadmap](#roadmap).

## Architecture

A monorepo with two independent projects, each with its own `package.json` and build. They share a visual identity and languages, kept in sync by hand (see [`CLAUDE.md`](CLAUDE.md)).

```
CleverPantry/
├── app/    Vite + React 19 SPA. State lives in localStorage; no backend.
├── site/   Next.js (static export): landing page, privacy policy, terms.
└── CLAUDE.md   Project conventions and sync rules
```

- **No backend.** The app persists lists and preferences in `localStorage` (`shopping-lists`, `shopping-list`, `locale`, `theme`).
- **Shared design tokens.** Colours, radius and font (Geist) are defined in `app/src/index.css` and `site/src/app/globals.css`, with identical `:root` and `.dark` blocks.
- **Shared i18n model.** Same locales and the same `locale` storage key in both projects.
- **Static deploys.** Both projects are deployed on Vercel.

## Tech stack

| | App | Site |
|---|---|---|
| Framework | React 19 + Vite | Next.js 16 (static export) |
| Language | TypeScript | TypeScript |
| Styling | Tailwind CSS 4, shadcn/ui (Base UI) | Tailwind CSS 4, shadcn/ui |
| Animation | n/a | Motion |
| Tests | Vitest | n/a |
| Lint / format | Biome | Biome |
| Hosting | Vercel | Vercel |

## Getting started

Requires Node.js and npm. Each project is installed and run on its own.

```bash
# App
cd app
npm install
npm run dev        # http://localhost:5173

# Site
cd site
npm install
cp .env.example .env.local
npm run dev        # http://localhost:3000
```

Useful scripts, in either project: `npm run build`, `npm run lint`, `npm run check` (lint + autofix). The app also has `npm test`.

Site environment variables (read at build time):

| Variable | Purpose |
|---|---|
| `NEXT_PUBLIC_SITE_URL` | Canonical URL for OG, sitemap and robots |
| `NEXT_PUBLIC_APP_URL` | Link target for "Open the app" |
| `NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY` | Contact form (without it the form shows an error) |

## Project docs

- [`app/README.md`](app/README.md): the application
- [`site/README.md`](site/README.md): the marketing site
- [`CLAUDE.md`](CLAUDE.md): conventions, legal-page and parity rules

## Roadmap

- [ ] Real AI recipe generation from pantry contents and expiry dates
- [ ] Custom domain (currently on `.vercel.app`)
- [ ] Optional sync across devices
- [ ] More languages
- [x] Multiple shopping lists
- [x] Fridge / pantry / freezer with expiry tracking
- [x] Light, dark and system themes
- [x] English and Portuguese

## Contact

hello@cleverpantry.app
