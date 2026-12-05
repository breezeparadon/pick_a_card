# Ticket MB3 — landing story sections on mobile

Read `MB-common.md` first.
**You own:** `src/components/landing/experience.tsx`, `src/components/landing/experience/**`,
`src/components/landing/ask-teaser.tsx`, `src/components/landing/ask/**`, `src/components/landing/about.tsx`,
`src/components/landing/about/**`, `src/components/landing/values.tsx`, `src/components/landing/values/**`,
`src/components/landing/siamsi-feature.tsx`, `src/components/landing/siamsi-feature/**`,
`src/components/landing/deck-marquee.tsx`, `src/components/landing/deck/**`, `src/components/landing/cta.tsx`,
`src/components/landing/cta/**`.

## Experience "สี่ขั้น" (< md)
Today: four tall boxes, mostly empty. Make it a **sticky stacking deck**: each step is a compact card (art area max
~42svh, copy below) that sticks near the top (`top: calc(header + 12px)`) and the next one slides over it; the covered
card scales down slightly (0.94) and dims, with a small step counter "01/04" chip. Art inside must fill its box (scale
the existing art up, no empty voids). Total section height ≈ 4 × 85svh max. Reduced motion: plain stacked list.

## Ask teaser, About, Values, Siamsi feature, Deck, CTA (< md)
- All headings via `<Phrase>`, sized to fit 360px.
- Values: turn the plain list into a swipeable row of small glass cards (snap, peek, icon badge in a soft glow circle),
  or a 2-col grid of compact tiles if it reads better — pick one, keep it tight.
- About: the "MISA" outline word and the three cards — make the cards fan out slightly on scroll (scrubbed rotate/
  translate) instead of sitting static.
- Ask teaser: the chat bubbles should type in sequence when in view (dots → bubble), once.
- Deck marquee: rows already move; add press-and-hold to pause on touch.
- CTA: the moon/sparkle art gets a gentle float; button press state.
- Siamsi feature: keep current clip reveal; check heading wrap and the button not overlapped.
- Keep blur-in reveals. Desktop unchanged.
