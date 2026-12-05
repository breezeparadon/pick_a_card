# Ticket MB4 — service pages on mobile (/colors, /daily, /siamsi, /reading headings)

Read `MB-common.md` first.
**You own:** `src/components/colors/**`, `src/components/daily/**`, `src/components/siamsi/siamsi-app.tsx`,
`src/components/siamsi/fortune-slip.tsx`, `src/components/siamsi/siamsi.module.css`,
`src/components/reading/reading-app.tsx`, `src/components/reading/ask-more.tsx` (headings only, no logic changes).

## /colors
- Weekday selector: horizontally scrollable **chips** (snap, hidden scrollbar, 44px tall, readable 14px text), the
  selected chip filled candy-400 with a sliding highlight (motion `layoutId`), auto-scrolls the selected chip into view
  (use `scrollIntoView({inline:"center", block:"nearest"})`, no page jump).
- Colour swatches: on mobile, tap a swatch → it "pops" (scale + soft glow of its own colour) and shows its name;
  sections reveal with blur-in; the "avoid" (กาลกิณี) group gets a subtle crossed sparkle mark, not red alarm styling.

## /daily
- Moon ratings fill one by one when they enter view (stagger), level number counts up.
- Topic blocks as compact cards with a left accent bar; "มิสะฝากไว้" note styled as a small torn paper / letter
  (consistent with the reading letter step), not a plain bordered box.
- Birthday picker (when shown): chips like /colors.

## /siamsi, /reading
- Headings via `<Phrase>` and sized to fit 360px (reading: "อยากถามอะไร แม่มดมิสะ", step titles; ask-more title).
- Siamsi: check cylinder + fortune slip at 360px, no overflow; slip text readable (≥ 15px).
- No behaviour changes in the reading flow.

Desktop unchanged.
