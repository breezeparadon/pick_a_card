# Ticket M2 — about Misa + values band (scenes L4, L5)

**You own:** `src/components/landing/about.tsx` (replace stub, `export function About()`, `id="about"`), `src/components/landing/values.tsx` (replace stub, `export function Values()`), `src/components/landing/about/**`, `src/components/landing/values/**`. Ellis ref: `sections/about.tsx`, `sections/about/about-scene.tsx`, `sections/values.tsx`.
Copy `landing.about`, `landing.values`. Photos are mood shots (crystal ball, candle, moon) — do not caption any of them as Misa. Word reveal: split Thai text by spaces (Thai has few spaces — split on spaces and also keep phrases intact; do not split inside a word/grapheme).

Read `docs/engineering/PLAN.md` (rules), `DESIGN.md`, `docs/engineering/MOTION.md` (Engine, Fallbacks, **Landing v2** — your scene row is the spec), `src/content/site.ts` (`landing`, `services`, `servicesSoon`), `src/content/photos.ts`, `src/app/page.tsx` (lead composition: Hero, Services, Experience, AskTeaser, About, Values, SiamsiFeature, DeckMarquee, Cta). Technique reference (read-only): the matching files in `/home/breezedev/ellisbespoke/src/components/sections/` and `/home/breezedev/ellisbespoke/docs/engineering/MOTION.md` — borrow mechanics only, never its colours, fonts, copy or proportions. Existing landing sections show our conventions (`reading-link.tsx` → `focusRing`, `useScroll`/`useTransform` usage in `landing/*/*-scene.tsx`).

Rules: photos only via `next/image` from `photos[key]` with correct `sizes` (hero: `preload`); every string from `site.ts`; tokens only (no new hex); no new deps; must work at 360px with no horizontal overflow, at 1366×640 (short — no pin) and reduced motion; touch targets ≥ 44px; never write "AI".

## Checks
`npx tsc --noEmit`, `npx eslint <your files>`. Report per PLAN. Do not run any git command that changes state.
