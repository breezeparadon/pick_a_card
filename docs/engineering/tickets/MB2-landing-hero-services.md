# Ticket MB2 — landing hero + services on mobile

Read `MB-common.md` first.
**You own:** `src/components/landing/hero.tsx`, `src/components/landing/hero/**`, `src/components/landing/services.tsx`,
`src/components/landing/services/**`.

## Hero (< md)
- The card sphere must be **visible behind the title** on mobile: a smaller sphere (radius fitted to ~viewport width),
  centred slightly above the title so cards orbit around/behind it; fewer cards is fine (current code hides odd columns
  via `desktopCard`). Keep cards non-interactive. Keep the slow auto-rotation; add scroll-linked tilt/zoom-out as the
  user scrolls the hero away (scrubbed, like desktop).
- Lay out: eyebrow, title, subtitle, CTAs vertically centred in `100svh` (no big empty top half). Title uses `<Phrase>`
  and fits at 360px. CTAs: full-width-ish stacked pair on < sm (primary candy, secondary outline) with press states.
- "ลูกเล่น": touch-drag on the hero background nudges the sphere rotation (pointer events on a non-focusable layer,
  inertia that decays back to auto-rotate; `touch-action: pan-y` so vertical scroll still works). No click handlers on
  cards. Reduced motion: static sphere, no drag.

## Services (< md)
- Replace the native-scrollbar rail on mobile with a **snap carousel**: `scroll-snap-type: x mandatory`, hidden
  scrollbar, each tile ~82vw with the next one peeking, `scroll-padding` aligned to page gutter.
- Centre tile emphasis: tiles scale 0.92→1 and their art lifts/tilts slightly as they reach centre (scroll-driven from
  the carousel's own `scrollX`, transforms only).
- Position indicator under the carousel: 4 dots/pills, active one stretches (candy-400), tappable to scroll to a tile.
  Live-count line stays.
- Headline/eyebrow use `<Phrase>`. Desktop pinned rail unchanged.
