# Insights-UI Leaf Component System (Tailwind only in the leaf layer)

This is the source-of-truth for how styling is organized in `insights-ui`. Read
it before adding a component or touching `className`.

## The goal

> A small set (~20–30) of **leaf** (and one-level-above-leaf) **styled components**
> own **all** Tailwind CSS. Every **high-level** component — admin pages, stock
> page components, ETF page components, scenario pages — contains **zero**
> Tailwind and is built purely by composing leaves.

Why:

- **Design consistency** — spacing, color, typography, and surface chrome live
  in one place, so a change propagates everywhere instead of drifting per page.
- **Readable feature code** — high-level components read as structure
  (`<Stack><MetricGrid>…</MetricGrid></Stack>`), not a wall of utility classes.
- **Enforceable** — "no Tailwind above the leaf layer" is a lint rule, not a
  code-review hope.

## Where things live

- **Leaf layer (the ONLY place `className` / Tailwind is allowed):**
  `insights-ui/src/components/ui/**`. Organized into:
  - `ui/containers/**` — page/section **layout** primitives (`Stack`,
    `MetricGrid`, `SplitColumns`).
  - `ui/sections/**` — **surfaces & report-section chrome** (`CardSection`,
    `InlineCard`, `RelatedSectionsNav`, `ReportArticleShell`,
    `ReportSectionHeader`, `SectionHeading`, `ReportSection`, `ReportFooter`,
    `Prose`, `MarkdownContent`).
  - `ui/tables/**` — **data-table chrome** (`DataTable` and its row/cell
    primitives) for reference tables that web-core's fixed-column `Table`
    can't express.
  - `ui/*` (flat) — typography (`Heading`, `Text`), data/badges/feedback
    (`MetricCell`, `StatusBadge`, …), and wrapped controls (`Breadcrumbs`,
    `SearchField`, `ToggleChip`, …).
  - The ESLint `src/components/ui/**` globs cover these subfolders (the `**`
    recurses), so nested leaves stay in the "Tailwind-allowed" zone with no
    config change.
- **Shared design-system primitives (reuse first):**
  `shared/web-core/src/components/core/**` (`Button`, `Input`, `StyledSelect`,
  modals, `Grid2–5Cols`, `Table`, loaders, `Breadcrumbs`, `EllipsisDropdown`,
  `PageWrapper`, error/warning panels). **Do not edit web-core for insights-ui
  styling work** — wrap it from the insights-ui leaf layer instead. Note: the
  centered page gutter already lives in web-core `PageWrapper` /
  `MainContainer` (`mx-auto max-w-7xl …`) — **do not recreate a `PageContainer`**
  that duplicates it.
- **High-level components (must be style-free):** everything else under
  `src/app/**` and `src/components/**`.

## Color system (tiny, tokenized)

All color is externalized into a small semantic token set backed by CSS
variables in `src/util/theme-colors.ts` and surfaced as Tailwind tokens in
`tailwind.config.ts`. **Outside chips/badges and buttons, only the structural
tokens below may appear — never raw `bg-gray-*` / `text-gray-*` / hex.**

**Structural tokens (the only colors in 99% of the UI)**

| Token (utility) | Role | Var |
|---|---|---|
| `bg-bg` | page background (darkest) | `--bg-color` |
| `bg-surface` | cards / report sections | `--surface` |
| `bg-surface-2` | inset / inline boxes / hovers | `--surface-2` |
| `text-heading` | headings (white) | `--heading-color` |
| `text-body` | body text | `--text-color` |
| `text-muted` | secondary / muted text | `--text-muted` |
| `border-border` | borders / dividers | `--border-color` |
| `text-primary` / `bg-primary` / `text-primary-text` | brand / primary actions | `--primary-color` |
| `text-link` | links | `--link-color` |

The surfaces form a deliberate 3-tier dark ramp: `bg` < `surface` < `surface-2`.
Legacy aliases (`bg-block`, `bg-background`, `border-block-border`) and bridged
shadcn names (`text-muted-foreground`→muted, `bg-card`→surface, `text-foreground`,
`border-input`, `ring`) all resolve to the same vars so older call-sites stay
consistent during migration.

**Chips / badges — the ONE place color variety lives**

Every badge routes color through the single 6-tone vocabulary in
`src/components/ui/badges/badgeTone.ts` (`success`/`danger`/`warning`/`info`/
`accent`/`neutral`, one translucent `…/15 + border …/40` recipe each). Map the
domain meaning onto a tone — do **not** invent new color pairs per component.
`PassFailBadge`, `StatusBadge`, `ReportFooter` tags, and the header exchange pill
already use it. Buttons route through `var(--primary-color)` (web-core `Button`
or `bg-primary`).

When adding a leaf: use the structural tokens for surfaces/text/border, and
`badgeTone` for any chip. Adding a raw gray or a new hue is a review red flag.

**Light-mode contrast for tinted text.** The badge recipes' `-300` text is tuned
for dark surfaces and is unreadable on the light theme's white cards. Because
`<body>` always carries `.dark`, Tailwind `dark:` variants can't fix this;
instead every tinted recipe also carries a style-free hook class
(`badge-tone-success` / `-danger` / `-warning` / `-info` / `-accent` /
`-neutral`, plus `-fuchsia` / `-yellow` / `-rose` for extra hues), and
`src/app/styles/page-theme-light.scss` darkens the text to the matching `-700`
shade under `.page-theme-light` (which the global `ThemeProvider` adds only in
light mode). When you author a new tinted chip or colored accent, add the
matching `badge-tone-*` hook alongside the Tailwind classes so it stays
readable in light mode.

## Authoring a leaf component

Use [`class-variance-authority`](https://cva.style) (`cva`) for variants plus the
existing `cn()` helper (`src/lib/utils.ts` → `twMerge(clsx(...))`). Do **not** add
`tailwind-variants` — `cva` is already the standard here.

Canonical shape:

```tsx
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/lib/utils';

const badge = cva('text-xs', {
  variants: {
    variant: { success: 'bg-green-900 text-green-200', neutral: 'bg-gray-700 text-gray-300' },
    size: { xs: 'px-2 py-1 rounded-full', sm: 'px-2 py-0.5 rounded' },
  },
  defaultVariants: { variant: 'neutral', size: 'xs' },
});

type Props = VariantProps<typeof badge> & { label: React.ReactNode; className?: string };

export default function StatusBadge({ variant, size, label, className }: Props) {
  return <span className={cn(badge({ variant, size }), className)}>{label}</span>;
}
```

Rules for leaves:

1. **Full literal class strings only.** Build variant maps from complete class
   strings (`'grid-cols-2 sm:grid-cols-4 lg:grid-cols-7'`), never interpolate
   (`` `grid-cols-${n}` ``) — Tailwind's content scanner can't see interpolated
   classes and will purge them.
2. **Expose a constrained, semantic vocabulary**, not raw Tailwind. Spacing is a
   scale (`gap="sm" | "md" | …`), color is a `tone`/`sentiment`/`variant`, etc.
   Extend the variant maps here rather than letting callers pass arbitrary
   Tailwind.
3. **Accept `className?`** and merge it last with `cn()` so a sibling leaf can
   compose. (Feature code still must not pass Tailwind into it — see enforcement.)
4. **Prefer semantic color tokens** (`bg-block`, `text-body`, `text-primary`, …)
   over ad-hoc `bg-gray-*`. Tokens are wired in `tailwind.config.ts` and backed
   by the CSS variables in `src/util/theme-colors.ts`.

## Current leaf inventory

**Containers (`ui/containers/`) — layout**

| Component | Responsibility |
|---|---|
| `Stack` | Flex container; owns `gap` + optional block margins (`mt`/`mb`); `as` for `ul`/`section`/etc. `align="end-from-sm"` is left on phones, right from `sm` up. |
| `MetricGrid` | Responsive grid for metric cells; `columns` presets + `gap`. |
| `StatCardGrid` | Row of headline stat cards (`MetricCell size="lg"`): two per row below desktop, all in one row on desktop; an odd last card spans the row. |
| `ChartFrame` | Full-width, fixed-height (`height` sm/md/lg) box for a chart.js canvas, with an accessible label; the square radar charts use `RadarChartFrame`. |
| `SplitColumns` | Two-column responsive split (`lg:w-1/2` halves) with a `gap` variant. |
| `ShowAt` | Renders children only on one side of a breakpoint (`lg-up` / `below-lg`, or `md-up` / `below-md` to split phones from tablets and up), for a different phone layout. |

**Sections (`ui/sections/`) — surfaces & report chrome**

| Component | Responsibility |
|---|---|
| `CardSection` | Dark report-section surface (`bg-gray-900 rounded-lg shadow-sm`) with padding presets. |
| `InlineCard` | Lightweight filled box (`bg-gray-800 rounded-md`); `padding` presets incl. `factor`; `as` for `li`. |
| `RelatedSectionsNav` | Top-bordered "more analyses" nav: heading + responsive grid of pill links. An item with `active` is the current page: shown in place, highlighted, not linked. |
| `IndexListGroup` / `IndexList` / `IndexListRow` | Numbered one-column index for a long catalogue, shaped like the HTS code browser: a group heading (e.g. "Section I Live Animals"), then a bordered list of rows — number, title linked over the whole row, right-aligned meta (date), two-line summary and small sub-page links, optionally in named groups (`linkGroups`, e.g. "U.S. imports" / "U.S. exports"). Used by `/tariff-reports`. |
| `LinkTile` | Navigational tile with eyebrow, title, highlighted meta value, body and footer. |
| `RuleList` | List separated by top rules instead of boxes, for sources and citations; optional `columns`. |
| `TimelineRow` | One ruled list entry: a left column (date + status, or code + name) beside the entry body; stacks on phones. |
| `DisclosureList` / `DisclosureItem` | Collapsible question/answer list on native `<details>` (no client JS; collapsed answers stay in the HTML). Used for FAQs; `look="inline"` is the small "show details" toggle inside a card. |
| `DetailModal` | Modal for the detail behind a selected item (wraps web-core `FullPageModal`: left-aligned title, padded scrolling body). |
| `ReportArticleShell` | Outer `<article>` card chrome + schema.org microdata + optional `datePublished`; `padding` variant. |
| `ReportSectionHeader` | Bordered report header: title (+ `symbol`), exchange/score/date meta row, metadata slot, action link. |
| `SectionHeading` | In-article H2/H3 (`text-xl font-semibold text-color`); `size`/`weight`/`bordered`. |
| `ReportSection` | `<section>` with standardized vertical rhythm (`spacing`) + optional `itemProp`. |
| `ReportFooter` | "Last updated by KoalaGains" + category tag pills (`tone` vocabulary). |
| `Prose` | `prose prose-invert max-w-none` long-form body wrapper. |
| `MarkdownContent` | Renders sanitized markdown HTML with `summary`/`body`/`plain` style variants. |

**Typography (flat `ui/`)**

| Component | Responsibility |
|---|---|
| `Heading` | Semantic heading; `as` (h1–h6) decoupled from visual `size`/`weight`/`tone` (incl. `inherit`). |
| `Text` | Body/inline text; `size`/`weight`/`tone`/`leading` (+ `itemProp`). |

**Data / badges / feedback**

| Component | Responsibility |
|---|---|
| `MetricCell` | Label + value box; `sentiment` colors the value; `size`/`loading`. |
| `StatusBadge` | Status pill (`success`/`danger`/`warning`/`info`/`accent`/`neutral`/`archived`); `nowrap` keeps it on one line beside text that wraps. |
| `PassFailBadge` | Green/red pass-fail pill. |
| `NoticeCallout` | Boxed short notice in a badge tone (`warning`/`info`/`neutral`), e.g. the tariff calculator's "extra-duty data last updated" warning. |
| `ScenarioOutlookBadge` | Probability / Direction / Timeframe scenario pills. |
| `AppliedFilterChip` | Removable filter chip. |
| `ToggleChip` | On/off filter chip (`aria-pressed`) with an optional count. |
| `FloatingReportCta` | Pill pinned to the bottom centre of the viewport (portaled to `<body>`, tablet and up only, `z-[9]` under modals). A button (`onClick`) or a link (`href`, the tariff chapter's import ↔ export switch); `icon` is `sparkles` / `forward` / `back`. Give phones an inline control instead. |
| `StickyReportBar` | Report-freshness bar pinned to the top of the viewport (portaled to `<body>` with `usePortalTheme`; `z-10` placed before Headless UI's portal root, so it covers the page's own `z-10` elements while modals still cover it), sliding in/out on `visible`. Message + `RegenerateButton` + optional dismiss, with short phone variants. Used by `ReportGenerationControl` once the site navbar (`SITE_TOP_NAV_ID`) has scrolled away (`useScrolledPast`). |
| `LinkMenu` | Labelled button (e.g. "Tools") that opens a short list of real links; Headless UI `Menu`, portaled. Keep an inline copy in the HTML where the links must be crawlable. |
| `TextButton` | A `<button>` styled like `TextLink` for a small in-page action that isn't navigation (e.g. "Expand all" / "Collapse all"); dims when `disabled`. |
| `ToggleSwitch` | Track-and-knob on/off switch with its label, for one setting that changes a whole table (e.g. "USMCA claimed"). The label wraps on narrow screens. |
| `ActiveTabScroller` | Horizontally scrolling tab row that scrolls the current tab (`aria-current="page"`) into view on load, and fades whichever edge still has tabs hidden past it. |
| `ShareBar` | Inline bar + label for a share column in a table, scaled to the column's largest value. Below `lg` only the percentage shows; give the column header `width="wideFromLg"`/`"quarterFromLg"`. |
| `SearchField` | Filter-a-listing search box: magnifier, clear button, result count. |
| `DefinitionList` | Compact term → definition grid for code legends/glossaries. |
| `Term` | Inline jargon term with a dotted underline that opens a plain-English definition on tap / click / Enter (button + popover portalled to `<body>`, clamped to the viewport; closes on Escape, outside tap or scroll). Works on phones, unlike `title=`. Tariff pages use it through `GlossaryTerm id="…"`, which reads `src/tariff-data/glossary.ts`. |
| `EmptyStateCard` | "No data" placeholder (`card` / `inline`). |

**Tables (`ui/tables/`)**

| Component | Responsibility |
|---|---|
| `DataTable` + `TableScroll`/`TableHead`/`TableHeaderCell`/`TableRow`/`TableCell` | Reference-table chrome: scroll container, sticky header, row emphasis, cell variants (`code`/`rate`/`rateWrap`, and `rateFluid` for a rate in a fixed-width column: one line when it fits, wrapped when it doesn't). `DataTable layout="fixed"` takes its column widths from the header cells (`TableHeaderCell width="fixedXs"/"fixedSm"/"fixedMd"/"fixedLg"`, with one `fill` column taking the rest), so no cell can widen the table past its container. |
| `IndentedLabel` | Description cell indented to its place in a hierarchy (literal `pl-*` per depth, 0–6). |
| `InheritedValue` / `EmptyCellValue` | Muted "inherited from <parent>" value, and the em-dash empty cell. |
| `MatrixCellButton` | Selectable matrix cell (primary value + muted second line, `selected`/`dim`) that opens a detail view. |
| `SelectableMatrix` | Row × group matrix of `MatrixCellButton`s: a table on desktop, a group picker + a divided list of tappable rows (`MatrixCellButton layout="row"`, with a chevron) on phones; the selected cell's detail opens in a `DetailModal`. |
| `StackedRowList` + `StackedRowListHeader`/`StackedRow` | Phone layout for a wide reference table: one list item per row (code + key value on top, full label below, indented as a tree), tap to open the other columns. A long value (e.g. a compound rate) wraps at 60% of the row; a short one stays on one line. Rows can instead be picked (`onSelect`, e.g. search results in a line picker), and `selected` on the list marks the picked one. A row with only a few short values shows them all in an always-visible `meta` line instead of behind a tap (the export overview's buyers and products). `collapseAfter` folds a long list's tail behind a native `<details>` "Show all" toggle (no JS; every row stays in the HTML). Pair with `ShowAt` so the table shows from `lg` up. The list clips sideways overflow (`overflow-x: clip`, which keeps sticky headers working) so it never widens the page. `StackedRowListHeader placement="group"` is the smaller column header at the top of an open `StackedRowGroup`. The list is also the container for desktop row groups (below). |
| `TableRowGroup` / `StackedRowGroup` + `RowGroupToggle` + `RowGroupListHeader` | Collapsible row groups for a long reference table (the chapter rate table grouped by 4-digit heading, issues #1819/#1827). Groups are list items in a `StackedRowList` whose `header` is a `RowGroupListHeader` (e.g. Heading / Product group / Base rates / Lines); it shares the toggle's grid, so each label sits over its column (phones keep only the code and aside labels). The toggle is a full-width button (`aria-expanded`/`aria-controls`, visible focus ring) with code, title, optional official description, optional body paragraph, key value with an optional note under it, and aside (e.g. line or match count); it stacks on phones and lines up in columns from `md`, and every text area wraps. An open group shows its rows under their own column header: `TableRowGroup` (desktop) wraps a `DataTable` with its own sticky `TableHead`, and `StackedRowGroup` (phones) takes a `header` (a `StackedRowListHeader placement="group"`) above its `StackedRow`s; either header stays pinned only while that group scrolls past. Collapsed rows keep rendering with `hidden`, so every row stays in the server HTML. |

Plus the shadcn-style `Card`, `Input`, `Label`, `Tabs` already in
`components/ui/`. **Always grep the leaf layer + web-core before creating a new
leaf** (see "Reuse Before Creating" in the root `CLAUDE.md`).

## Enforcement

A `no-restricted-syntax` rule bans the `className` JSX attribute outside the
leaf layer:

- `src/app/**` + `src/components/**`: **currently `off` in `.eslintrc.json`**
  (the config `next lint` uses), `warn` in `eslint.config.mjs`
- `off` for `src/components/ui/**` (later block wins)

> **The guardrail is currently OFF — `next lint` does not report `className`
> violations.** It was switched from `warn` to `off` in PR #1624 because the
> migration is far from done: turning it on reports **5,726 violations across
> 409 files** (measured 2026-10-06), which buries every other lint warning.
> Leaving it at `error` would fail CI. Until enough directories are migrated,
> the rule is enforced only by review and the `koalagains-ui-code-verify`
> skill. To check a file by hand, temporarily set the rule to `"error"` in
> `.eslintrc.json` and run `pnpm lint`. Re-enable it per directory (an
> `error`-level override for each fully migrated glob) rather than globally.

It is configured in **both** ESLint configs on purpose: `.eslintrc.json` (the
config `next lint` actually consumes under the pinned ESLint 8, where flat config
is opt-in) and `eslint.config.mjs` (the flat config, ready for when ESLint/Next
default to flat). Keep them in sync until the configs are consolidated.

The plan is a **per-directory ratchet to `error`**: as a directory is fully
migrated to leaves, add an `error`-level override for its glob (CI does not run
`--max-warnings`, and `next build` does not fail on warnings, so a `warn` level
would never block a merge either).

Planned follow-ups (see [next-ui-cleanups.md](next-ui-cleanups.md)): consolidate
to a single ESLint config, bump `eslint-config-next` to match Next 15, and
optionally restrict the leaf layer to semantic tokens only.

## Process for future updates

**Adding a new styled pattern**
1. Grep `components/ui/**` and `shared/web-core/src/components/core/**` for an
   existing leaf. Reuse or extend (add a variant) before creating.
2. If genuinely new, add a leaf in `components/ui/` using the `cva` + `cn`
   pattern above, with literal class strings and a semantic prop API.
3. Update the inventory table in this doc.

**Migrating a high-level component to zero-Tailwind**
1. Read the component; list each `className` and which leaf concern it maps to
   (layout → `Stack`/`MetricGrid`; surface → `CardSection`/`InlineCard`;
   text → `Heading`/`Text`; badge → the badge leaves; etc.).
2. Replace inline Tailwind with leaf composition. Preserve exact spacing/colors
   (match the scale value to the original class — e.g. `mt-3` → `gap="md"`).
3. If a needed leaf or variant is missing, add it to the leaf layer first.
4. Confirm the file has **no `className`** left (with the guardrail off,
   enable it temporarily as described above and check `next lint`).
5. Once a whole directory is clean, ratchet its glob to `error` in both
   `.eslintrc.json` and `eslint.config.mjs`.

**Verification (important in CI-only environments)**
Run `yarn lint`, `yarn prettier-check`, and `yarn compile` before pushing. If
dependencies can't be installed locally, rely on CI (GitHub Actions / Vercel)
for the authoritative type-check and lint, and review diffs manually.

## History / reference

This system grew out of the UI-consolidation work that first extracted the
badge / `EmptyStateCard` leaves (PR #1560) and then the layout/typography leaves
+ the enforcement rule. The supporting audits identified ~28 candidate leaves
spanning layout, typography, surfaces, tables, badges, controls, and feedback.
