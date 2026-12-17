# CleverPantry: app

The CleverPantry application: shopping lists, fridge/pantry/freezer tracking and recipe suggestions. Vite + React 19 + TypeScript. All data stays in `localStorage`; there is no backend.

Live: https://app-drab-gamma-16.vercel.app/ · Overview: [root README](../README.md)

## Scripts

```bash
npm install
npm run dev       # dev server
npm run build     # tsc -b && vite build
npm run lint      # biome check
npm run check     # biome check --write
npm test          # vitest run
npm run preview   # serve the production build
```

## Structure

```
src/
├── components/   Feature components (ShoppingList, Recipes, SettingsPage, …)
│   └── ui/       shadcn/ui primitives (kept equivalent to site/)
├── hooks/        shoppingList, useLists, recipes (logic + tests)
├── i18n/         I18nProvider, locale.ts, en.json, pt.json
├── theme/        ThemeProvider (light / dark / system)
└── index.css     Design tokens (identical to site/src/app/globals.css)
```

## Stored data

| Key | Content |
|---|---|
| `shopping-lists` | List metadata |
| `shopping-list` | Items |
| `locale` | `en` or `pt` |
| `theme` | `light`, `dark` or `system` |

## Recipes

Suggestions come from a built-in catalogue matched locally against items on hand (`src/hooks/recipes.ts`). No external service is called.

## Conventions

See the root [`CLAUDE.md`](../CLAUDE.md). Changes to storage, services or shared design tokens may require updating the legal pages and the site.
