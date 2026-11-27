# AGENT.md — map-showcase

Landing page ("візитівка") for the open-source Campus Map project (ByteMight). Keep it light: no dependencies beyond what is listed here.

## Stack

- SvelteKit 5 (runes), Vite, `adapter-auto`
- Tailwind CSS 4 (`@tailwindcss/vite`) + daisyUI 5 — styles in `src/routes/layout.css`
- Biome (lint/format; `.svelte` files excluded, covered by `svelte-check`), husky + commitlint (Conventional Commits)

## Workflow

- `pnpm dev | build | check | lint | lint:fix | format`
- Commit small (≤ ~10 files / modest size), Conventional Commits. Hooks: `pre-commit` = `biome check --staged`, `commit-msg` = commitlint.
- Update this file whenever implementation or visuals change.

## Typography (strict)

Fonts load from Google Fonts (Cyrillic subset) in `src/app.html`. Tokens are defined in `@theme` in `layout.css`:

| Token            | Family                 | Use                                                                                                                                          |
| ---------------- | ---------------------- | -------------------------------------------------------------------------------------------------------------------------------------------- |
| `--font-sans`    | Inter 400/500/600      | body, descriptions, nav, buttons; `leading-relaxed` for descriptions                                                                         |
| `--font-display` | Montserrat 700/800     | `h1`–`h3`, card titles, accent numbers (`font-display`); `tracking-tight` on H1/H2                                                           |
| `--font-mono`    | JetBrains Mono 400/500 | status/license badges (`Open Source`, `MIT License`, `v1.0.0`), terminal/code (`mockup-code`), team nicknames, tech-stack tags (`font-mono`) |

Base layer already applies `font-sans` to body and `font-display font-bold` (+ `tracking-tight` for h1/h2) to headings. Add `font-mono` explicitly to any technical element.

## Current page (`src/routes/+page.svelte`)

Centered daisyUI hero on `bg-base-200`: mono badges row, H1 "Campus Map" (ExtraBold), description, `mockup-code` with install/dev commands, GitHub button.
