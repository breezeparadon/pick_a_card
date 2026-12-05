# Ticket G — liquid-glass header

Spec: `docs/engineering/MOTION.md` → **Header G — liquid glass**. Also read `docs/engineering/PLAN.md`, `DESIGN.md`
(incl. "Anti-generic rules"), `src/content/site.ts` → `brand`, `nav`, `services` (live only), current
`src/components/shared/site-header.tsx` (keep: live-services links, `aria-current`, mobile menu behaviour —
Escape/outside/route-change close, hide-on-scroll-down, `focus-within` shows it, `nav.start` CTA).

**You own:** `src/components/shared/site-header.tsx`, `src/components/shared/site-header/**` (new helpers/CSS module).

Make sure the glass reads well over every backdrop it floats on: the landing card-sphere hero, plain night sections,
the bone-coloured เซียมซี slip on `/siamsi`, the reading pages. Text contrast ≥ 4.5:1 in all cases (raise the tint if
needed). The header must not cover page headings at the top of `/reading` and `/siamsi` (they have `pt-28`; keep total
header height ≤ 72px). Wordmark stays `font-gothic`. No emoji. Tokens only; inline SVG filter ids must be unique
(`useId`). No new deps. 360px: wordmark + menu button + CTA fit.

## Checks
`npx tsc --noEmit`, `npx eslint src/components/shared`. Report per PLAN. Do not run any git command that changes state.
