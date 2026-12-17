# Plano: landing page em `site/`

Referência: https://www.smartpantry.ai/ (página estática: hero, demo, funcionalidades, como funciona, FAQ, CTA final).

## Decisões
- Next.js (App Router) + TypeScript, `output: "export"` (HTML estático, sem servidor).
- Tailwind 4 + shadcn/ui + Biome (mesma config do `app/`, copiada — sem monorepo nem pacote partilhado).
- Fonte Geist e tokens de cor copiados de `app/src/index.css` para o mesmo visual.
- i18n en/pt (mesmo conceito do `app/`), sem biblioteca: dicionário simples.
- CTA principal: link para a web app (`app/`). Lista de espera com email fica fora (YAGNI).

## Estrutura alvo
```
site/
  package.json  biome.json  components.json  next.config.ts  tsconfig.json
  src/app/{layout.tsx,page.tsx,globals.css}
  src/components/ui/        # shadcn: button, card, accordion
  src/components/sections/  # Hero, Demo, Features, HowItWorks, Faq, FinalCta, Header, Footer
  src/i18n/                 # en.ts, pt.ts, provider
```

## Subtarefas
Ordem: 1 → (2, 3 em paralelo) → (4–9 em paralelo, ficheiros distintos) → 10.

1. **Scaffold** — `create-next-app` em `site/` (TS, App Router, Tailwind, src dir, sem ESLint); `output: "export"` no `next.config.ts`; `npm run build` passa.
2. **Biome** — copiar `app/biome.json`, scripts `check`/`lint`, remover config ESLint se existir; `npm run lint` limpo.
3. **shadcn** — `npx shadcn init` (mesmo estilo de `app/components.json`); adicionar `button`, `card`, `accordion`. Copiar tokens e fonte Geist do `app/`.
4. **Header + Footer** — navegação por âncoras (funcionalidades, como funciona, FAQ), seletor de idioma, link de contacto.
5. **Hero** — título, subtítulo, CTA primária (abrir a app) e secundária (ver demo).
6. **Demo** — widget "A minha cozinha" com dados fixos, abas Frigorífico/Despensa/Congelador, botão "adicionar item de exemplo" (estado local; marcado como exemplo). Inspirar-se em `StatCard`/`ProgressBar` do `app/`.
7. **Features + HowItWorks** — 3 blocos alternados (listas de compras, validade/% usada, receitas) e 3 passos numerados. Só funcionalidades que o `app/` realmente tem.
8. **FAQ** — 5–6 perguntas com `accordion`.
9. **FinalCta** — repete a CTA para a app.
10. **SEO + deploy** — `metadata` (title, description, Open Graph), `sitemap`/`robots`, favicon; decidir hospedagem (GitHub Pages ou Cloudflare Pages) e subdomínio (`app.` para a app, domínio raiz para o site); revisão final com `npm run lint && npm run build`.

## Fora do âmbito
Blog, privacy policy, lista de espera, analytics, monorepo/pacote UI partilhado.

## Perguntas em aberto
- Domínio e hospedagem?
- Textos e copy: escrevo eu a partir da referência ou fornecerás?
- A CTA aponta para a web app já publicada? Qual o URL?

## Definição de pronto
`site/` faz `npm run lint` e `npm run build` sem erros; página exportada em `site/out/` com todas as secções, en/pt e modo escuro coerente com a app.
