# Ticket BL — blur-in on every fade-in-up reveal (landing + siamsi)

User (2026-12-05): "the elements that fade in and rise up should also blur in". Spec: `docs/engineering/MOTION.md` →
**Reveal rule — blur-in** (read the 3D exclusions carefully). Also `docs/engineering/PLAN.md`.

**You own (edit only these):** `src/components/landing/**` and `src/components/siamsi/**`.

- Find every reveal that animates opacity + upward movement (Motion `initial/whileInView/animate`, `variants`,
  `useTransform` scrubbed opacity/y, CSS keyframes like title line-rise) and add the blur per the rule.
  Prefer one shared helper per folder (e.g. `landing/reveal.ts` exporting variants/transition and a CSS
  `@keyframes blur-rise`) instead of duplicating numbers.
- Scroll-scrubbed reveals: map the same progress to `filter: blur(Xpx)` (motion value → `blur(${v}px)` string) and make
  it `none` at the end of the range.
- Exclusions: the hero card sphere (`landing/hero/card-sphere*`, its ancestors), any `TarotCard`/3D flip, the
  services rail track when it contains 3D (it doesn't — check), the siamsi slip `clip-path` unroll (blur the slip's
  text children instead, not the clipped ancestor), DeckMarquee cards (no blur — perf).
- Performance: blur ≤ 10px, only on elements entering; no permanent `will-change: filter`.
- Reduced motion: no blur.

## Checks
`npx tsc --noEmit`, `npx eslint src/components/landing src/components/siamsi`. Report per PLAN.
Do not run any git command that changes state.
