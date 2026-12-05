# Ticket R1 — Major Arcana readings (W1)

Read `docs/engineering/PLAN.md` (rules) and `src/content/types.ts`, `src/content/cards.ts`.

**You own:** `src/content/readings/major.ts` only.

Write readings for **major-01 … major-21** (21 cards). Keep the existing `major-00` entry unchanged; it is the style reference.
Order entries by id. Thai card names are in `src/content/cards.ts`.

## Format
Follow the `CardReading` type in `src/content/types.ts` and the **style reference `major-00`** already in
`src/content/readings/major.ts` exactly (length, tone, structure). Per card:
- `keywords.upright` / `keywords.reversed`: 3–4 short Thai keywords each.
- `upright` and `reversed`: one text per topic `general`, `love`, `work`, `money` — 2–3 natural Thai sentences each (~150–260 Thai characters).
- `advice.upright` / `advice.reversed`: one concrete, doable Thai sentence.

## Voice
Warm, a little mysterious, gothic-cute, second person ("คุณ"). Natural modern Thai, not machine-translated.
Never fatalistic or scary (Death = transformation; Tower = sudden change that clears space). Reversed = blocked,
delayed, internalised or overdone energy — still with a way forward. No medical/legal/financial guarantees,
no gambling or lottery numbers. Be faithful to the traditional Rider–Waite–Smith meaning of each card
(suit elements: Wands = fire/drive, Cups = water/feelings, Swords = air/mind/conflict, Pentacles = earth/money/body;
Page = message/beginner, Knight = movement, Queen = mastery inward, King = mastery outward).
Each card must read distinctly — do not reuse sentences across cards.

## Checks
- `npx tsc --noEmit` passes. `npx eslint <your file>` passes.
- Every id in your range is present (write a quick throwaway node/tsx count check, do not commit it).
- Report: files changed, card count, checks, anything unsure.
