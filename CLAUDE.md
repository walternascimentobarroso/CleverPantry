# CleverPantry

Monorepo com duas apps independentes que partilham identidade visual e idiomas:

- `app/` — Vite + React, a aplicação (dados só em `localStorage`, sem backend).
- `site/` — Next.js (export estático), página de apresentação + páginas legais. Ler `site/AGENTS.md` antes de mexer no Next.

## Regra 1 — Páginas legais

`site/src/app/privacy/page.tsx` (Política de Privacidade) e `site/src/app/terms/page.tsx` (Termos de Uso) descrevem o que a app e o site realmente fazem. Ao mexer em `app/` ou `site/`, rever se a mudança as afeta e, se sim, atualizá-las **em EN e PT** e mudar o campo `updated` (data) nos dois idiomas.

Atualizar a privacidade quando a mudança:
- guardar, ler ou enviar dados novos (novas chaves de `localStorage`, cookies, IndexedDB);
- introduzir backend, contas/login, sincronização, upload de ficheiros ou fotos;
- adicionar serviços de terceiros (analytics, anúncios, erros, IA, fontes/CDN externas, APIs);
- mudar o contacto, o responsável ou a forma de apagar dados.

Atualizar os termos quando a mudança:
- adicionar funcionalidades com sugestões/aconselhamento (receitas, validade, IA);
- adicionar contas, conteúdo partilhado, pagamentos, subscrições ou limites de uso;
- mudar licença, propriedade, jurisdição ou entidade legal.

Se nada disto se aplica, dizê-lo numa linha no fim da tarefa ("legais: sem alterações").

## Regra 2 — Paridade app ↔ site

Tudo o que for partilhado deve ficar igual nos dois. Ao mudar um lado, aplicar no outro na mesma tarefa (ou dizer explicitamente porque não).

| O quê | App | Site |
|---|---|---|
| Cores e raio (tokens `--lime`, `--forest`, `--peach`, `--lilac`, `--mint`, `--ink`, `--background`, `--primary`, `--radius`, …) | `app/src/index.css` | `site/src/app/globals.css` |
| Fonte (Geist Variable via `@fontsource-variable/geist`) | `app/src/index.css` | `site/src/app/globals.css` |
| Idiomas (`en`, `pt`; `pt` é pt-BR no seletor 🇧🇷) | `app/src/i18n/locale.ts` (`LOCALES`) + `en.json`/`pt.json` | `site/src/i18n/locale.tsx` (`Locale`) + `Messages` por componente |
| Temas (`light`/`dark`/`system`, chave `theme`) | `app/src/theme/` | `site/src/theme/theme.tsx` |
| Chave de idioma `locale` + `detectLocale` (guardado → idioma do navegador) | `app/src/i18n/locale.ts` | `site/src/i18n/locale.tsx` |
| Nome, tagline e textos de marca/funcionalidades | `app/src/i18n/*.json` | `site/src/components/sections/*` |
| Contacto `hello@cleverpantry.app` | — | Footer, páginas legais |

Notas:
- Adicionar um idioma = adicionar nos dois (tipo `Locale`/`LOCALES`, JSON do app, `Messages` do site) **e** nas páginas legais.
- Os blocos `:root` e `.dark` de `index.css` (app) e `globals.css` (site) são idênticos; manter assim (copiar o bloco inteiro).
- Componentes UI (`components/ui/`) vêm do shadcn nos dois projetos: manter variantes e aparência equivalentes.

## Regra 3 — READMEs vivos

Três READMEs: `README.md` (raiz, completo, em inglês, serve de portfólio), `app/README.md` e `site/README.md`. Ao mexer em `app/` ou `site/`, rever se a mudança os afeta e, se sim, atualizá-los na mesma tarefa.

Atualizar quando a mudança:
- adicionar, remover ou alterar uma funcionalidade (README da raiz e do projeto);
- mudar stack, dependências principais, scripts ou variáveis de ambiente;
- mudar a estrutura de pastas, as chaves de `localStorage` ou os URLs de deploy;
- concluir ou criar um item do roadmap (marcar `[x]` / acrescentar em `README.md`);
- introduzir IA real: mudar a secção "About smart recipes" da raiz e de `app/README.md`.

Se nada disto se aplica, dizê-lo numa linha no fim da tarefa ("READMEs: sem alterações").

## Convenções
- Seguir `~/.claude/CLAUDE.md` (KISS, YAGNI, early return, sem comentários óbvios).
- Biome em cada projeto (`npm run check`/`lint` dentro de `app/` ou `site/`).
- Verificação: `npm run build` no projeto alterado.

## Deploy

Ambos na Vercel. Domínio próprio ainda não comprado (previsto para o futuro); até lá usam-se os URLs `.vercel.app`.

| Projeto | URL | Painel |
|---|---|---|
| `site/` | https://site-delta-pearl-91.vercel.app/ | https://vercel.com/walternascimentobarrosos-projects/site |
| `app/` | https://app-drab-gamma-16.vercel.app/ | https://vercel.com/walternascimentobarrosos-projects/app |

Ao comprar o domínio: atualizar `APP_URL` (`site/src/lib`), sitemap/robots/metadata do site e o contacto `hello@cleverpantry.app`. O URL do site (OG, canonical, sitemap, robots) vem de `SITE_URL` em `site/src/lib/site.ts`: mudar o fallback e a variável `NEXT_PUBLIC_SITE_URL` na Vercel.

Variáveis do `site/` (ver `site/.env.example`): `NEXT_PUBLIC_SITE_URL`, `NEXT_PUBLIC_APP_URL`, `NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY`. Com export estático são lidas no build: definir na Vercel (Production e Preview) e fazer redeploy ao alterar. Sem a chave Web3Forms o formulário de contacto mostra erro.
