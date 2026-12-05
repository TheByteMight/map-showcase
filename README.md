# @the-byte-might/map-showcase

Landing page for the open-source Campus Map project. SvelteKit 5 + Tailwind 4 + daisyUI.

```bash
pnpm install
pnpm dev
pnpm lint
pnpm check
```

Commits follow [Conventional Commits](https://www.conventionalcommits.org/) (enforced via husky + commitlint).

## Analytics (Microsoft Clarity)

The site can optionally use [Microsoft Clarity](https://clarity.microsoft.com/) to collect anonymous usage statistics (heatmaps, session recordings, click and scroll behaviour). We use it **only to improve the user experience**: to see which parts of the page are confusing or ignored and to make the site more convenient. The data is not used for advertising or profiling.

- Disabled by default: the tracker loads only in production builds and only when `PUBLIC_CLARITY_ID` is set (see `.env.example`). It never runs in `pnpm dev` or in forks without the variable.
- Implementation: `src/lib/analytics/clarity.ts`, started from `src/routes/+layout.svelte` via `onMount`.
