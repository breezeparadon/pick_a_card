# Ticket B — reading flow app (W2, scenes R1–R6)

Read `docs/engineering/PLAN.md` (rules + contracts), `DESIGN.md`, `docs/engineering/MOTION.md` (Engine, Fallbacks,
Reading app scenes), `src/content/{site,types,cards}.ts`, `src/content/readings/index.ts`, `src/lib/tarot/draw.ts`
(W1, already in the tree), `src/components/tarot/*` (W1, already in the tree).

**You own:** `src/components/reading/**` **except** `ask-more.tsx`, `share-button.tsx`, `share-image.tsx`,
`reading/ask/`, `reading/share/` (ticket C). Replace the `reading-app.tsx` stub (keep `export function ReadingApp`).
Suggested split: `reading-app.tsx` (state machine), `topic-step.tsx`, `spread-step.tsx`, `shuffle-step.tsx`,
`pick-step.tsx`, `reveal-step.tsx`, `result-step.tsx`, small helpers.

## Flow / state (`useReducer`)
`topic → spread → shuffle → pick → reveal → result`. State: `topic`, `spread`, `deck: CardId[]` (from
`shuffleDeck(cryptoRandom)` — create it on entering shuffle, **client-only**, never during SSR render), `picked: number[]`,
`drawn: DrawnCard[]` (from `drawFromDeck` when picks complete), `flipped: boolean[]`.
- Back button on every step after topic (`reading.back`); `reading.restart` resets all.
- The `/reading` page renders `<ReadingApp />` under the header; the step heading is an `<h1>` (one per step, only one rendered).
- Picking: one → 1 pick; three → 3 picks mapped past/present/future in pick order; slots above the deck show `positions[...].label`.
- Reveal: per-card tap to flip, `reading.steps.reveal.revealAll`, then a button `reading.next` to the result.
- Result: for each drawn card — small `TarotCard` (flipped), `positions[pos].label` + `.intro`, Thai + English name,
  orientation chip (`reading.orientation`), keywords chips, the topic text, advice (`reading.steps.result.adviceLabel`).
  Missing reading → `reading.missingReading`. Then render `<ShareButton topic drawn />` and `<AskMore topic drawn />`
  from `./share-button` and `./ask-more` (C's files; stubs exist — just import and render them), and the restart button.
- Scroll to top of the app on step change (Lenis is active: use `window.scrollTo({ top: 0 })` is fine, it's overridden smoothly).

## Motion
R1–R6 exactly as MOTION.md. Pick fan with 78 `CardBack`s must stay smooth: memoise cards, animate transforms only,
no per-frame state. Mobile (<1024px): horizontally scrollable overlapping row inside a `relative overflow-x-auto` track,
snap, no page overflow at 360px; hint text above. Keyboard: roving tabindex (←/→/Home/End, Enter/Space picks).
Reduced motion: no shuffle animation (go straight to pick), flips crossfade (TarotCard handles), no flying cards.

## Checks
`npx tsc --noEmit`, `npx eslint src/components/reading`. Report per PLAN.
