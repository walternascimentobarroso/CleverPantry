# CleverPantry: site

Landing page and legal pages (privacy, terms) for CleverPantry. Next.js with static export, TypeScript, Tailwind CSS 4, Motion.

Live: https://site-delta-pearl-91.vercel.app/ · Overview: [root README](../README.md)

> This Next.js version has breaking changes. Read [`AGENTS.md`](AGENTS.md) before changing framework-level code.

## Scripts

```bash
npm install
cp .env.example .env.local
npm run dev       # dev server
npm run build     # static export to out/
npm run lint      # biome check
npm run check     # biome check --write
```

## Environment variables

Read at **build time** (static export). On Vercel, set them for Production and Preview and redeploy after changes.

| Variable | Purpose |
|---|---|
| `NEXT_PUBLIC_SITE_URL` | Canonical URL for OG images, sitemap, robots (`src/lib/site.ts`) |
| `NEXT_PUBLIC_APP_URL` | Link to the app |
| `NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY` | Contact form; without it the form shows an error |

## Structure

```
src/
├── app/          Routes: home, /privacy, /terms, sitemap, robots, OG/Twitter images
├── components/
│   ├── sections/ Hero, Features, HowItWorks, Benefits, Faq, FinalCta, Footer, …
│   ├── legal/    Shared legal page layout
│   ├── contact/  Contact dialog + form (Web3Forms)
│   ├── motion/   Reveal, Parallax
│   └── ui/       shadcn/ui primitives (kept equivalent to app/)
├── i18n/         Locale provider (en, pt)
├── theme/        Theme provider (light / dark / system)
└── lib/          Site constants (URLs, contact email)
```

## Keeping in sync with the app

Design tokens, font, locales, themes and brand copy are shared with `app/`. See the parity table in the root [`CLAUDE.md`](../CLAUDE.md). Privacy and terms pages must be updated (EN and PT, plus their `updated` date) whenever the app or site changes what data is handled.
