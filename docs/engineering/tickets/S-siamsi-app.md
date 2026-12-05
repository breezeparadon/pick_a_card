# Ticket S — เซียมซี app: cylinder, shake, stick fall, slip (W3, scenes X1–X6)

Read `docs/engineering/PLAN.md` (rules), `DESIGN.md`, `docs/engineering/MOTION.md` (Engine, Fallbacks, **เซียมซี scenes X1–X6**),
`src/content/site.ts` → `siamsi`, `src/content/types.ts` (Siamsi types), `src/content/siamsi/sticks.ts`
(**currently an empty array — ticket R5 fills it in parallel**; your code must work with the real 28 entries and must not
crash on the empty stub: fall back gracefully, e.g. render the result skeleton only when `getStick(n)` exists),
`src/app/siamsi/page.tsx` (lead: renders `<SiamsiApp />` inside `main`, after `Starfield`), and for patterns
`src/components/reading/reading-app.tsx`, `reveal-step.tsx`, `src/lib/tarot/draw.ts` (`cryptoRandom`).

**You own:** `src/components/siamsi/**` (replace stub `siamsi-app.tsx`, keep `export function SiamsiApp()`; replace stub
`cylinder-art.tsx`, keep `SiamsiCylinderArt` + `SiamsiCylinderArtProps` exactly), `src/lib/siamsi/**`.

## Lib
- `src/lib/siamsi/draw.ts`: `drawStickNumber(random = cryptoRandom): number` → uniform integer 1…`SIAMSI_COUNT`.
  Test `draw.test.ts` (vitest): range, injected random 0 → 1, 0.9999 → 28, rough uniformity over 28k draws.
- `src/lib/siamsi/shake.ts` (pure, tested): energy accumulator — `addEnergy(state, dtMs, intensity)` / threshold
  helpers, so the component logic stays thin. Threshold ≈ 1600 ms of hold at intensity 1.

## Art (our own SVG, tokens only via `var(--color-*)`)
- `SiamsiCylinderArt`: tall slightly tapered lacquer cylinder (night-800 → night-900 gradient, violet-300 rim lines,
  a candy crescent moon + tiny bow emblem, 2 thin bands), `sticks` bone-coloured stick tips with candy-pink painted ends
  peeking above the rim. Static, presentational, looks good from 80px to 320px tall.
- The interactive cylinder in the app may compose the art differently (separate body / individual stick elements so
  each stick can jitter) — keep visuals consistent with `SiamsiCylinderArt`.
- A single stick: long rounded bone-50 rect, candy tip, Thai-digit-free number in `font-gothic` along it.
- Paper slip: bone-50 paper via CSS gradients (subtle fibres/vignette), thin violet-300 double border, small candy
  seal; text in night-950/night-800 colours on the paper.

## Flow (one client component tree, state machine `idle → shaking → fallen → open`)
1. **X1 intro**: eyebrow / the page's only `<h1>` (`siamsi.intro.title`) / subtitle, cylinder idling.
2. **X2/X3 shake**: cylinder is a `button`-role element (`aria-label={siamsi.shake.cylinderLabel}`), press-and-hold
   (pointer down/up/cancel/leave, `setPointerCapture`), Space/Enter held when focused (ignore key repeat for start;
   keyup ends), drag adds energy, DeviceMotion on touch devices (permission button `siamsi.shake.enableMotion` only
   when `typeof DeviceMotionEvent.requestPermission === "function"`; otherwise listen directly after first interaction).
   Hint texts: `hold`, `keyboardHint` (fine pointer only via CSS `[@media(pointer:fine)]`), `phone` (coarse only).
   A progress ring/arc around the cylinder base fills with energy (candy). Status `shaking` in an `aria-live` region.
   Drive per-frame motion with motion values + `useAnimationFrame` (no setState per frame). `touch-action: none`
   only on the cylinder.
3. **X4 fall**: number decided by `drawStickNumber()` at the moment the threshold is reached; stick rises then falls
   (springs), announce `siamsi.shake.fell(n)`; show button/hint `siamsi.shake.open`; the fallen stick is itself a button.
4. **X5/X6 slip**: unroll, level stamp (`siamsi.levels[level].label`, colour per MOTION), `result.number(n)`, title
   (font-display), `verseLabel` + 4 verse lines, `topicsLabel` + 7 topic rows (`siamsi.topics[key]` label + text) in a
   responsive grid (1 col mobile, 2 cols md), `adviceLabel` panel, buttons `again` (back to idle, re-shake) and
   `toTarot` (link → `/reading`). Move focus to the slip heading on open (`tabIndex=-1`, `outline-none`).
5. Quick path: a secondary text button `siamsi.shake.quick` always present under the cylinder → goes straight to
   `fallen` with a drawn number (also the reduced-motion path; under reduced motion skip all long animations, fade 0.2s).

## Constraints
- Markup must not branch on `useReducedMotion()` (hydration) — vary durations/values only.
- Must work at 360px wide with no horizontal overflow; slip readable on mobile (text-base, leading ≥ 1.6).
- Tokens only (no new hex in components), Lucide icons only if needed, no new dependencies, every string from `siamsi`.
- Persona: never say AI. Chrome 3D gotchas (PLAN): avoid `filter`/`opacity` on ancestors of preserve-3d — you probably
  don't need 3D here; prefer 2D transforms.

## Checks
`npx tsc --noEmit`, `npx vitest run src/lib/siamsi`, `npx eslint src/components/siamsi src/lib/siamsi`. Report per PLAN.
Do not run any git command that changes state.
