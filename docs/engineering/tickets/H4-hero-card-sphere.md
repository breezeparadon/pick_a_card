# Ticket H4 — hero card sphere (scene L1 v4)

User (2026-12-05): make the hero like the reference — many cards moving in 3D behind the headline — **but the cards
must not be clickable**. Spec: `docs/engineering/MOTION.md` → **L1 v4**. Also read `docs/engineering/PLAN.md`,
`DESIGN.md`, `src/content/site.ts` → `landing.hero`, `src/content/cards.ts` (`CARDS`), `@/components/tarot/card-back`
(read-only), and the current `src/components/landing/hero.tsx` + `hero/**` (keep its pin wrapper, CTA components
`ReadingLink`/`focusRing`, scroll-hint, title line-rise and reduced-motion handling; replace the moon visual).

**You own:** `src/components/landing/hero.tsx` (keep `export function Hero()`, the page's only `<h1>`),
`src/components/landing/hero/**` (delete `moon-art.tsx` if unused).

Chrome 3D gotchas (PLAN): never put `filter` or `opacity` on an ancestor of the preserve-3d sphere; no nested 3D
components (render `CardBack` and faces as flat children of each card element); clip-path on ancestors breaks it too.
Markup must not branch on `useReducedMotion()`; deterministic card layout (SSR = client).

Rules: tokens only, strings from `site.ts`, no new deps, 360px no horizontal overflow, 1366×640 + reduced motion work,
never write "AI".

## Checks
`npx tsc --noEmit`, `npx eslint src/components/landing/hero.tsx src/components/landing/hero`. Report per PLAN.
Do not run any git command that changes state.
