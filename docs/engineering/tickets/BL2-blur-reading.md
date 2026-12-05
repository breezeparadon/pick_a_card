# Ticket BL2 — blur-in on every fade-in-up reveal (reading)

User (2026-12-05): "the elements that fade in and rise up should also blur in". Spec: `docs/engineering/MOTION.md` →
**Reveal rule — blur-in** (read the 3D exclusions carefully). Also `docs/engineering/PLAN.md`.

**You own (edit only these):** `src/components/reading/**`.

- Find every reveal that animates opacity + upward movement (Motion `initial/whileInView/animate`, `variants`,
  `useTransform` scrubbed opacity/y, CSS keyframes like title line-rise) and add the blur per the rule.
  Prefer one shared helper per folder (e.g. `landing/reveal.ts` exporting variants/transition and a CSS
  `@keyframes blur-rise`) instead of duplicating numbers.
- Scroll-scrubbed reveals: map the same progress to `filter: blur(Xpx)` (motion value → `blur(${v}px)` string) and make
  it `none` at the end of the range.
- Exclusions: `TarotCard` and every 3D flip/fan (pick fan, reveal flips, shuffle stack) and their ancestors — blur only text blocks, step headers, chat bubbles, meaning articles' text columns, buttons rows. Share image node: no blur.
- Performance: blur ≤ 10px, only on elements entering; no permanent `will-change: filter`.
- Reduced motion: no blur.

## Checks
`npx tsc --noEmit`, `npx eslint src/components/reading`. Report per PLAN.
Do not run any git command that changes state.
