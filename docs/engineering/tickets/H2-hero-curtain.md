# Ticket H2 — hero photo curtain (scene L1)

**You own:** `src/components/landing/hero.tsx` (keep `export function Hero()`), `src/components/landing/hero/**` (replace the card-fan scene entirely; delete files you no longer use). Ellis ref: `sections/hero.tsx`, `sections/hero/*`.
Copy: `landing.hero` (`eyebrow`, `title`, `subtitle`, `ctaTarot`, `ctaSiamsi`, `scrollHint`; ignore deprecated `cta`). The two CTAs must look obviously like buttons (primary candy pill with arrow, secondary outline pill) — the user complaint is that people thought the old hero cards were clickable. Header is transparent over the hero (already handled by SiteHeader on `/`): keep top scrim dark enough for the wordmark.

Read `docs/engineering/PLAN.md` (rules), `DESIGN.md`, `docs/engineering/MOTION.md` (Engine, Fallbacks, **Landing v2** — your scene row is the spec), `src/content/site.ts` (`landing`, `services`, `servicesSoon`), `src/content/photos.ts`, `src/app/page.tsx` (lead composition: Hero, Services, Experience, AskTeaser, About, Values, SiamsiFeature, DeckMarquee, Cta). Technique reference (read-only): the matching files in `/home/breezedev/ellisbespoke/src/components/sections/` and `/home/breezedev/ellisbespoke/docs/engineering/MOTION.md` — borrow mechanics only, never its colours, fonts, copy or proportions. Existing landing sections show our conventions (`reading-link.tsx` → `focusRing`, `useScroll`/`useTransform` usage in `landing/*/*-scene.tsx`).

Rules: photos only via `next/image` from `photos[key]` with correct `sizes` (hero: `preload`); every string from `site.ts`; tokens only (no new hex); no new deps; must work at 360px with no horizontal overflow, at 1366×640 (short — no pin) and reduced motion; touch targets ≥ 44px; never write "AI".

## Checks
`npx tsc --noEmit`, `npx eslint <your files>`. Report per PLAN. Do not run any git command that changes state.
