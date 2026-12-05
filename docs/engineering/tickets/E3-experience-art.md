# Ticket E3 — experience stack with art panels (L3 v3)

**You own:** `src/components/landing/experience.tsx`, `src/components/landing/experience/**`. `experience.items[i].art` is now `"question" | "shuffle" | "reveal" | "answer"`.

Read `docs/engineering/PLAN.md`, `DESIGN.md`, `docs/engineering/MOTION.md` (**Landing v2** for the scene mechanics AND **Landing v3 — no photos**, which overrides every photo), `src/content/site.ts` (`landing`, `services`, `servicesSection`, `servicesSoon`), `src/content/cards.ts` (`getCard`). The current file(s) you own were built for photos: `src/content/photos.ts` and `public/img/photos` **no longer exist** — remove every photo import/usage and rebuild the visuals with art as specified. Keep the existing scroll mechanics, pin media condition, reduced-motion/short-screen fallbacks and accessibility that already work.

Rules: card faces via `next/image` with correct `sizes` and decorative `alt=""` + `aria-hidden` when purely decorative; every string from `site.ts`; tokens only (no new hex); no new deps; 360px no horizontal overflow; 1366×640 and reduced motion must still work; never write "AI". Read-only imports allowed: `@/components/tarot/card-back`, `@/components/siamsi/cylinder-art`, `@/components/reading/ask/chat-bubble`, `@/content/*`.

## Checks
`npx tsc --noEmit`, `npx eslint <your files>`. Report per PLAN. Do not run any git command that changes state.
