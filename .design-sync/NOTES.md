# design-sync notes — Holly Money

Repo-specific setup for syncing `components/ui` to the "Holly Money" Design System artifact
(`.design-sync/artifact.json`). Read before every re-sync.

## How the build is wired (no library build exists)

- The app is a private Next.js app, not a published package: there is no `dist/` and no `.d.ts`.
  `.design-sync/pkg/` is a **descriptor package** the converter treats as the DS:
  - `pkg/package.json` — name `iglesia-contable`, `types: types/index.d.ts`. The converter finds the
    package root by walking up from `cfg.entry` to the first named `package.json`, so every
    package-relative config path (`cssEntry`, `srcDir`, `tsconfig`, `componentSrcMap`) is relative to
    `.design-sync/pkg/` (hence the `../../` prefixes). `cfg.entry` itself is relative to the repo root.
  - `pkg/entry.ts` — what goes into `window.HollyMoney`: `export *` from each `components/ui` file,
    plus `toast` (sonner) and `Recharts` (recharts namespace) so previews and designs share the
    bundle's single copy of each library.
  - `pkg/tsconfig.types.json` — emits `.d.ts` for the kit with the repo's `tsc` (prop extraction
    reads only `.d.ts`).
- `cfg.buildCmd` = `node .design-sync/build.mjs` — **run it before every converter/driver run**. It
  (1) compiles `.design-sync/app.css` (Manrope from Google Fonts + `app/globals.css` + `@source
  ./previews`) with the repo's `@tailwindcss/postcss` into `pkg/dist/app.css` (= `cfg.cssEntry`),
  (2) runs `tsc` into `pkg/types/`, (3) writes `pkg/types/index.d.ts` exporting only the component
  roots listed in `cfg.componentSrcMap`. `pkg/dist/` and `pkg/types/` are gitignored.
- Component list = `cfg.componentSrcMap` (38 family roots, one card each). Sub-parts (`CardHeader`,
  `DialogContent`, `SidebarMenuButton`, …) are in the bundle (181 exports) but get no card or
  `.d.ts` of their own; previews show how they compose. A new `components/ui` file needs: a line in
  `pkg/entry.ts` and an entry in `componentSrcMap`.
- Excluded on purpose: `attachment-input` (bound to the upload hook / backend) and `theme-toggle`
  (calls a server action).
- `guidelinesGlob: []` — the default globs picked up the app's internal `docs/*.md` (architecture,
  roles, email setup…); those are not design guidance and must not be published.
- Tailwind only emits classes it sees: `@source "./previews"` in `app.css` covers the authored
  previews, but **`preview-rebuild.mjs` does not recompile the CSS** — a preview using a utility the
  app doesn't use renders unstyled until `build.mjs` runs again.

## Toolchain quirks (this machine)

- System `npm` is broken in the fnm Node 22.17.0 install (MODULE_NOT_FOUND inside npm). Converter
  deps in `.ds-sync/` were installed with `pnpm add --ignore-workspace --config.node-linker=hoisted
  esbuild ts-morph @types/react playwright@1.62.1` (esbuild's postinstall is skipped by pnpm; it works).
- No Playwright Chromium in the cache; the render check and captures run in the installed Google
  Chrome: `export DS_CHROMIUM_PATH="/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"`.

## Previews

- All 38 components have authored previews in `.design-sync/previews/` (Spanish, treasury content).
- Overlays render open inside a single card: `cfg.overrides` sets `cardMode: "single"` + `viewport`
  for Dialog, Sheet, Popover, DropdownMenu, Tooltip, Autocomplete, DatePicker, DateRangePicker,
  Toaster, Sidebar. Every other component uses `cardMode: "column"` (the multi-column grid cells are
  narrower than the app's form-width stories).
- `.design-sync/**`, `.ds-sync/**` and `ds-bundle/**` are in `eslint.config.mjs` ignores: previews
  import `"iglesia-contable"`, which only exists as the bundle global. TypeScript already skips the
  dot-folder (`tsconfig` `**` globs don't match dot directories).

## Re-sync command sequence

```sh
export DS_CHROMIUM_PATH="/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"
node .design-sync/build.mjs          # cfg.buildCmd: CSS + .d.ts
node .ds-sync/resync.mjs --config .design-sync/config.json --node-modules ./node_modules \
  --out ./ds-bundle --remote .design-sync/.cache/remote-sync.json
```
(`.ds-sync/` is re-staged from the skill each run; `--entry` comes from `cfg.entry`.)

## Preview authoring gotchas (from the first sync)

- Tailwind arbitrary values only exist if something uses them: before a new `w-[NNNpx]` etc., check
  with `grep -cF '.w-\[420px\]' .design-sync/pkg/dist/app.css` (a regex grep gives false negatives).
  A full `build.mjs` run picks up classes used in previews (`@source "./previews"`); scoped
  `preview-rebuild.mjs` runs don't.
- Capture freezes the clock at 2024-05-15: DatePicker/DateRangePicker clamp `endMonth` to
  currentYear+1, so picker previews use 2025 dates. Calendar previews localize via `formatters`
  (`toLocaleDateString("es-CL")`) + `weekStartsOn={1}` instead of importing date-fns locales.
- DatePicker/DateRangePicker have no `open` prop: the Open stories click the trigger in a
  `useEffect`, then blur the active element.
- Overlays open with `defaultOpen` on the Base UI root. Sheets with only nav/close buttons pass
  `initialFocus={false}` to `SheetContent` to avoid a stray focus ring. Tooltip triggers need top
  padding for `side="top"`.
- cmdk ignores `defaultValue` on `CommandInput`: use `value="…" readOnly`.
- Recharts in previews: `Recharts` from the bundle, `isAnimationActive={false}`, static tooltip via
  `<ChartTooltip defaultIndex={2} active />`, CLP `formatter` on `ChartTooltipContent`.
- Toaster: `.ds-single` has a transform, so sonner's fixed toaster is positioned against it — wrap
  `<Toaster/>` in a sized div and fire `toast(..., { duration: Infinity })` in a `useEffect`.
- Sidebar: its container is `fixed h-svh`; the preview pins `style={{ height: 560 }}` on
  `SidebarProvider` and `Sidebar` so the footer isn't clipped in the 960x600 card.
- CurrencyInput is controlled: stories hold the value in `useState`.
- AvatarGroup at the default size clips two-letter initials: the group story uses `size="lg"`.
  `Empty` draws no border unless given `border border-dashed border-border`.

## Component findings (app code, not fixed by the sync)

- **Toaster** (`components/ui/sonner.tsx`): sonner's unlayered CSS beats the Tailwind v4 classes in
  `toastOptions.classNames`, so toasts render in the system font (not Manrope) and lose the 30px
  tinted icon tile — in the real app too. Fix in the component, e.g. `style={{ fontFamily:
  "var(--font-sans)" }}` on `SonnerToaster`. Its preview shows the component as it really renders.
  First sync (2026-11-28): the user chose to publish Toaster as-is (preview grade left needs-work) and fix the component later; once
  `sonner.tsx` is fixed, re-capture and re-grade Toaster on the next sync.
- **TabsTrigger** has no disabled styling of its own (the preview adds `opacity-50`). Tabs are not
  used anywhere in the app yet; those stories are invented, not ported.

## Known render warns

- `[RENDER_THIN]` on Dialog and Sheet: their content is portaled/fixed, so the measured root is 0px;
  the captures show the open overlay and were graded good. Benign.
- `[GRID_OVERFLOW]` was resolved with `cardMode: "column"` for every form-width component; a new
  one on a re-sync means a preview grew wider than its card.

## Re-sync risks

- `pkg/entry.ts` and `componentSrcMap` are hand-kept lists: a component added to `components/ui`
  silently stays out of the design system until both are updated.
- `pkg/package.json` `version` is hand-set (0.1.0, mirrors the app's package.json); bump it with the app.
- The Manrope `@import` in `app.css` mirrors `app/layout.tsx` (next/font); if the app changes font,
  change both.
- `app.css` depends on `app/globals.css` importing `shadcn/tailwind.css` and `tw-animate-css` from
  node_modules: run the repo install first on a fresh clone.
