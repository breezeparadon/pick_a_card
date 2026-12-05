# Ticket B3 — restyle /reading: crafted, no emoji, less "generated"

User (2026-12-05): "restyle /reading, no emoji, right now the site looks too AI". Read `DESIGN.md` (esp. the new
**Anti-generic rules**), `docs/engineering/PLAN.md`, `docs/engineering/MOTION.md` (reading scenes — keep their motion),
`src/content/site.ts` (`reading`, `topics` — **`emoji` was removed**, `spreads`, `positions`, `ask`, `share`), and all of
`src/components/reading/**`.

**You own:** `src/components/reading/**` (all files incl. `share-image.tsx`, `share-button.tsx`, `ask/**`). Keep every
behaviour and data flow (question-first flow, topic auto-detect, back → question, shuffle/pick/reveal, auto-asking
Misa once, follow-ups, share) — this is a **visual redesign**, not a logic change. Keep exported component names/props
used by the app (`ReadingApp`).

## Direction — "the reader's table"
A reading should feel like sitting at Misa's table with a hand-set reading sheet, not a SaaS form.
- **Step frame:** replace the centred giant gradient headline with a left-aligned header block inside `max-w-5xl`:
  a gothic step numeral + step name row (e.g. `I · คำถาม`, `II · จำนวนไพ่`, `III · สับไพ่`, `IV · เลือกไพ่`,
  `V · เปิดไพ่`, `VI · คำทำนาย` — numerals in `font-gothic`, labels from existing `reading.steps.*.title`), a hairline rule
  that fills to show progress across the 6 steps, then the title in `font-display` bone-50 (text-3xl md:text-5xl, no
  gradient) and the subtitle in bone-300. The typed question appears as a quoted line with a thin left rule (no emoji
  moon glyph — use our small crescent SVG or nothing).
- **Question step:** the textarea as a ruled "paper" field (night-900, 1px violet-300/25 double-line frame like the
  card border, radius 8px, lined background via repeating-linear-gradient at low opacity). Topic picker = a text-only
  segmented control / tab row with an underline indicator that slides (no pills, no emoji). Example questions = a
  simple list of links with an arrow, not chips. Primary action = rectangular button radius 8px.
- **Spread choice:** two "spread diagrams" (1 card outline vs 3 card outlines labelled อดีต/ปัจจุบัน/อนาคต) drawn with
  thin lines, selectable as large radio cards (8px radius, double-line frame, candy frame when focused/hover).
- **Pick / reveal:** keep the fan and flips; position slots get small gothic numerals; buttons rectangular.
- **Result = reading sheet:** a header row of the drawn cards (with position labels); then Misa's chat (keep the chat
  structure but restyle: fewer rounded bubbles — 10px radius, witch messages as a typeset column with a thin candy left
  rule, user question right-aligned in a bordered box; no sparkle/emoji); then "ความหมายของไพ่แต่ละใบ" as a 2-column
  editorial layout on lg (card image left column sticky, text right), sections separated by hairlines, keywords as
  small-caps-like inline list separated by " · " (not chips). Restart/share as text buttons + one primary.
- **Fix:** the per-card meaning articles use `whileInView` starting at opacity 0 — make sure they are visible without
  relying on in-view (e.g. `initial={false}` when already in view on mount, or `amount: 0` + `margin`), so the 2nd/3rd
  cards never stay invisible.
- **Share image:** remove the emoji; topic label only.
- Panels: drop `backdrop-blur` and glows except the selected-card glow; radius ≤ 12px for panels, 8px for cards/buttons.
- Colours/tokens and fonts from DESIGN.md only. No emoji anywhere.

Must keep: 360px no horizontal overflow, touch targets ≥ 44px, reduced motion, keyboard flow, focus management,
`aria-live` regions. No new deps.

## Checks
`npx tsc --noEmit`, `npx eslint src/components/reading`, `npx vitest run`. Report per PLAN.
Do not run any git command that changes state.
