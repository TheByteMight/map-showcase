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

Favicon: `static/favicon.png` (circular white-background "M" mark icon).

Tech logos: `src/lib/assets/tech/*.webp` (converted via ffmpeg, 256px; `logo.webp` is the ByteMight logo, `camap-logo.webp` is the Campus Map app logo used in Hero). Monogram fallback if `logo` is absent.

Fonts load from Google Fonts (Cyrillic subset) in `src/app.html`. Tokens are defined in `@theme` in `layout.css`:

| Token            | Family                 | Use                                                                                                                                          |
| ---------------- | ---------------------- | -------------------------------------------------------------------------------------------------------------------------------------------- |
| `--font-sans`    | Inter 400/500/600      | body, descriptions, nav, buttons; `leading-relaxed` for descriptions                                                                         |
| `--font-display` | Montserrat 700/800     | `h1`–`h3`, card titles, accent numbers (`font-display`); `tracking-tight` on H1/H2                                                           |
| `--font-mono`    | JetBrains Mono 400/500 | status/license badges (`Open Source`, `MIT License`, `v1.0.0`), terminal/code (`mockup-code`), team nicknames, tech-stack tags (`font-mono`) |

Base layer already applies `font-sans` to body and `font-display font-bold` (+ `tracking-tight` for h1/h2) to headings. Add `font-mono` explicitly to any technical element.

## Current page (`src/routes/+page.svelte`)

Centered daisyUI hero on `bg-base-200`: mono badges row, H1 "Campus Map" (ExtraBold), description, `mockup-code` with install/dev commands, GitHub button.

## Visual style
Technical minimalism, derived from the monochrome ByteMight logo (`src/lib/assets/logo.webp`, cropped via `object-cover` in a fixed aspect box; `mix-blend-multiply` on grid backgrounds). Custom daisyUI theme `bytemight` in `layout.css`: base-100 `#FFFFFF`, base-200 `#F4F4F5`, base-300 `#E4E4E7` (thin borders), text `#09090B`, single accent `primary #2563EB` for interactive elements only. Border radius scale: `rounded-2xl` (16px, `--radius-box: 1rem`) for large containers/cards (Hero logo backdrop, problem cards, diff, feature cards, team cards, dark CTA banner); `rounded-xl` (12px, `--radius-field: 0.75rem`) for interactive elements (buttons, tech stack cards, architecture nodes, dropdowns, modals) and `rounded-lg` (8px) for inner icon tiles; `rounded-md` (6px, `--radius-selector: 0.375rem`) for tags & status badges. `bg-grid` utility = blueprint grid backdrop (hero logo, architecture). Mobile-first; sections use `max-w-6xl px-4`, `py-16 sm:py-24` (`py-12 sm:py-16` for ProblemSolution), `scroll-mt-16` for the sticky header.

## Structure (Page → Sections → Blocks)
```
src/pages/HomePage/HomePage.svelte      # composes sections; mounted in src/routes/+page.svelte
src/pages/HomePage/HomePage.css
src/pages/HomePage/sections/<Name>Section/<Name>Section.svelte
src/pages/HomePage/sections/<Name>Section/<Name>Section.css
src/pages/HomePage/sections/<Name>Section/blocks/<Name>Block.svelte
src/pages/HomePage/sections/<Name>Section/blocks/<Name>Block.css
```
Sections: Header (NavMenuBlock desktop/mobile dropdown), Hero (HeroContentBlock, HeroLogoBlock), ProblemSolution (ProblemCardsBlock — 3-card grid: cause, consequence, and solution; MapDiffBlock — full-width daisyUI `diff`), HowItWorks (FeaturesGridBlock, AnalogLinkBlock (plain right-aligned link under the cards, no card)), TechStack (TechHorizontalListBlock (2/4-col centered card grid with ↗ hint), TechDetailModalBlock — `<dialog>` modal, state `selected` lives in the section), Team (MemberCardBlock; grid 1/2/4 cols), Architecture (interactive topological graph: `CloudflareDiagramBlock`, `ArchNodeCardBlock`, `ArchNodeIconBlock`, `ArchDetailModalBlock` (`modal-bottom sm:modal-middle`); 5 clickable nodes — Frontend & Routing Engine (Pages) → Core Data API (Workers, backend) + AI Assistant Worker (Workers AI), with Core Data API → Cloudflare D1 & R2 storage infra sub-node ← isolated Data Sync Worker (Workers, connected only to DB) ← dashed University Data Source external adapter; pulsing dots on connectors; heading has Cloudflare icon `assets/cloudflare.svg`), Contact, Footer.
Import aliases: `#lib/*` → `src/lib/*` (use `.js` extension for TS modules, e.g. `#lib/content.js`), `#pages/*` → `src/pages/*`.

## Стилізація та архітектура CSS (суворе правило)

- **Розмежування розмітки та стилів**: Заборонено описувати Tailwind utility-класи безпосередньо в шаблоні/розмітці (`class="..."`). У розмітці вказуються виключно семантичні імена класів (наприклад, `.hero-title`, `.member-card`, `.cf-pulse-dot`).
- **Окремі файли стилів за рівнями**: Кожен рівень має свій призначений `.css` файл поруч із відповідним `.svelte` компонентом:
  - Рівень сторінки: `src/pages/<Page>/<Page>.css` (наприклад, `HomePage.css`)
  - Рівень секції: `src/pages/<Page>/sections/<Name>Section/<Name>Section.css`
  - Рівень блоку: `src/pages/<Page>/sections/<Name>Section/blocks/<Name>Block.css`
  - Спільні компоненти: `src/lib/components/<Name>.css` (наприклад, `CircuitAccent.css`, `GithubIcon.css`)
- **Підключення через @reference**: Файли стилів імпортуються в компонент (`import './<Name>.css'`) та посилаються на центральну тему через директиву Tailwind CSS v4 `@reference "<шлях>/layout.css";`, компонуючи стилі за допомогою `@apply` або стандартних CSS властивостей.
- **Перевикористання стилів (DRY)**: Повторювані візуальні елементи (бейджі, кнопки, анімаційні маркери, картки, сітки, кутові мітки) виносяться в багаторазові класи з модифікаторами, уникаючи дублювання опису стилів у розмітці.
- **Незмінність візуального вигляду**: Візуальні параметри, адаптивна сітка, кольори, розміри шрифтів та інтерактивні стани залишаються на 100% ідентичними.

## Editable content
- `.env.example` — template of `PUBLIC_*` deploy variables (`PUBLIC_REPO_URL`, `PUBLIC_ANALOG_URL`, `PUBLIC_TEAMLEAD_EMAIL`, `PUBLIC_TEAM_MEMBERS` as comma-separated `github_handle:Role` pairs, optional `PUBLIC_PROJECT_NAME`, `PUBLIC_TEAM_NAME`, `PUBLIC_SITE_URL`), exposed via `vite.config.ts` (`envPrefix: ["VITE_", "PUBLIC_"]`) and read in `src/lib/config.ts` with local fallbacks.
- Analytics: `src/lib/analytics/clarity.ts` (`initClarity`, called in `+layout.svelte` `onMount`) injects the Microsoft Clarity tag; no-op in dev or without `PUBLIC_CLARITY_ID` (`CLARITY_ID` in `config.ts`, listed in `.env.example`). Documented in README.
- `src/lib/content.ts` — nav links, features, tech stack (+ modal texts), architecture nodes. All Ukrainian placeholder copy.
- `src/lib/assets/plan-paper.webp` (real paper floor plan) and `src/lib/assets/plan-digital.svg` (digital counterpart with route, same 1104×448 layout) — used by `MapDiffBlock`; replace with real screenshots later.
- Icons: all inline SVG icons live in `src/lib/icons/*Icon.svelte` (Svelte components on top of the base `Icon.svelte`: 24×24 viewBox, `stroke`/`filled` modes, `class` prop, default `size-5`). Never inline `<svg>` icons in blocks — add a new `<Name>Icon.svelte` and import via `#lib/icons/...`. Large illustrations/diagrams (`CloudflareDiagramBlock`, `MapDiffBlock`, `CircuitDecorationBlock`, `CircuitAccent`) are not icons and stay in place. Static brand logos stay as files in `assets/`.
- Shared: `src/lib/components/CircuitAccent.svelte` (subtle logo-inspired corner circuit SVG used across light sections).

## Animations & Motion
- Universal scroll-reveal: `src/lib/actions/reveal.ts` (`use:reveal={{ delay }}`) + `.reveal-on-scroll` in `layout.css` (`IntersectionObserver`, `threshold: 0.15`, `once: true`, `opacity-0 translate-y-4` → `opacity-100 translate-y-0`, `500ms ease-out`). Never applied to `HeaderSection` or `HeroSection`.
- Applied with staggered delays to: `ProblemSolutionSection` (0/150ms), `HowItWorksSection` (cards 100/200/300ms + analog link 300ms), `TechStackSection` (list reveal + `hover:-translate-y-1 active:scale-[0.98]` micro-interaction + smooth modal), `TeamSection` (cards 75/150/225/300ms + subtle `hover:border-base-content/30`), `ArchitectureSection` (sequential node reveal + `animate-pulse` flow dots + smooth modal), `ContactSection` (CTA banner reveal).
- Accessibility: respects `prefers-reduced-motion` both in CSS (`@media` + `motion-reduce:*`) and in `reveal.ts`.

## Section heights
Hero: `min-h-[calc(100svh-4rem)]` (viewport minus sticky header). Large sections (ProblemSolution, Architecture): `min-h-svh`. Compact sections (HowItWorks, TechStack, Team): `min-h-[50svh]`. All use `flex flex-col justify-center` with a `w-full` container; `min-h` (not fixed) so content never clips on mobile.
Team cards: borderless `bg-base-200`, round avatars loaded from `https://github.com/<handle>.png` (`<img>` in `MemberCardBlock`); on load error falls back to the person silhouette.

## Contact
`ContactSection` (before Footer, no min-height): dark centered CTA banner (`rounded-2xl bg-[#09090B]`, white text). `CircuitDecorationBlock` (side left/right: circuit/graph SVG, white + `#2563EB` strokes, low opacity, mask-fade towards center, near-invisible on mobile) + `CtaContentBlock` (2-line title, subtitle, white `rounded-xl` `mailto:` button, mono e-mail with copy icon → "Скопійовано" for 2s). No form/backend. E-mail: `TEAMLEAD_EMAIL` in `config.ts`.
