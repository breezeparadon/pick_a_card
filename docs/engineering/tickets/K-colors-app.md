# Ticket K — สีมงคลประจำวัน app (/colors)

Read `docs/engineering/PLAN.md`, `DESIGN.md` (incl. **Anti-generic rules**), `docs/engineering/MOTION.md` (Engine,
Fallbacks), `src/content/site.ts` → `colorsPage`, `src/content/colors.ts` (`PLANET_COLORS`, `PLANET_NAMES`, `ROLE_INFO`,
`ROLE_ORDER`, `WEEKDAY_NAMES`), `src/lib/taksa/taksa.ts` (`taksaFor`, `WEEKDAY_PLANET`, `zonedDate`),
`src/app/colors/page.tsx` (lead: renders `<ColorsApp />`).

**You own:** `src/components/colors/**` (replace stub `colors-app.tsx`, keep `export function ColorsApp()`).

## UI
- Today (Bangkok, `zonedDate(new Date())`) is computed on the client after mount; SSR shows header + day picker with
  `colorsPage.loading`. Default selected day = today.
- Header block (left-aligned): eyebrow, h1 `title`, subtitle, then `planetLabel(PLANET_NAMES[planet])`.
- Day picker: 7 tabs (Sun…Sat, short Thai labels from `WEEKDAY_NAMES`), `role="tablist"`, arrow keys, today marked with
  a small `todayBadge`; sliding underline indicator (Motion `layoutId`).
- Colour board for the selected day: for each role in `ROLE_ORDER` except `kalakini`, a row/tile with big fabric-like
  swatches (each colour in `PLANET_COLORS[taksaFor(planet)[role]]`, rendered as rounded-8px rectangles with a subtle
  woven texture via repeating-linear-gradient overlay and a soft inner shadow; colour name under it), `ROLE_INFO[role].label`
  as the heading, `.name` (ทักษา role) as a small gothic label, `.body` muted. Layout: 2–3 column grid desktop, 1 col mobile;
  the `si` (money) and `det` (work) tiles larger.
- `avoidTitle` block for `kalakini` visually distinct (dashed border, swatches with a diagonal strike line), `ROLE_INFO.kalakini.body`.
- `note` muted at the bottom, link `toDaily` → `/daily`.
- Motion: when switching days, swatches cross-fade/slide with a small stagger (reduced motion: instant).
- Swatch hexes via inline `style` from content data (allowed). Everything else tokens only. No emoji. 360px no overflow.
  Contrast: colour names are text on the night background, not on the swatch.

## Checks
`npx tsc --noEmit`, `npx eslint src/components/colors`. Report per PLAN. Do not run any git command that changes state.
