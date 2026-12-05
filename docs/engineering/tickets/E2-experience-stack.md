# Ticket E2 — experience sticky photo stack (scene L3)

**You own:** `src/components/landing/experience.tsx` (replace stub, keep `export function Experience()`, `id="how"`), `src/components/landing/experience/**`. Ellis ref: `sections/experience.tsx`, `sections/experience/experience-stack.tsx`.
Copy `landing.experience` (`items[i].photo` is a `PhotoKey`). This replaces the old Steps section (lead removes it). Active-step changes announced politely only via visible text (no aria-live spam).

Read `docs/engineering/PLAN.md` (rules), `DESIGN.md`, `docs/engineering/MOTION.md` (Engine, Fallbacks, **Landing v2** — your scene row is the spec), `src/content/site.ts` (`landing`, `services`, `servicesSoon`), `src/content/photos.ts`, `src/app/page.tsx` (lead composition: Hero, Services, Experience, AskTeaser, About, Values, SiamsiFeature, DeckMarquee, Cta). Technique reference (read-only): the matching files in `/home/breezedev/ellisbespoke/src/components/sections/` and `/home/breezedev/ellisbespoke/docs/engineering/MOTION.md` — borrow mechanics only, never its colours, fonts, copy or proportions. Existing landing sections show our conventions (`reading-link.tsx` → `focusRing`, `useScroll`/`useTransform` usage in `landing/*/*-scene.tsx`).

Rules: photos only via `next/image` from `photos[key]` with correct `sizes` (hero: `preload`); every string from `site.ts`; tokens only (no new hex); no new deps; must work at 360px with no horizontal overflow, at 1366×640 (short — no pin) and reduced motion; touch targets ≥ 44px; never write "AI".

## Checks
`npx tsc --noEmit`, `npx eslint <your files>`. Report per PLAN. Do not run any git command that changes state.
