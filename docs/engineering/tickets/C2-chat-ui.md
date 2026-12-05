# Ticket C2 — redesign "ask more" as a real chat (M wave)

User feedback: the current `AskMore` looks like a lead-capture form (big textarea + submit button + counter).
It must look and feel like a **chat with the witch**.

Read `docs/engineering/PLAN.md` (rules), `DESIGN.md`, `src/content/site.ts` → `ask` (new keys: `witchName`,
`witchStatus`, `greeting`, `suggestionsLabel`, `suggestions`, `placeholder`, `inputLabel`, `submit`),
the current `src/components/reading/ask-more.tsx` + `ask/answer.tsx` (keep their data logic: GET status on mount,
POST `/api/ask`, abort handling, error mapping, remaining count — only the UI changes), `src/lib/ask/types.ts`.

**You own:** `src/components/reading/ask-more.tsx`, `src/components/reading/ask/**` (new files allowed there).
Keep `export function AskMore({ topic, drawn }: AskMoreProps)` exactly.

## Layout (mobile first, max-w-2xl, centred)
- **Chat card**: `rounded-3xl border border-night-700 bg-night-900/80 backdrop-blur overflow-hidden`, flex column.
- **Header bar**: witch avatar (40px circle, our own inline SVG: candy crescent moon with tiny bow on night-800, violet-300 ring),
  `ask.witchName` (font-display) + small status line `ask.witchStatus` with a pulsing candy dot. Right side: small pill
  `ask.remaining(n)` (muted). Thin night-700 bottom border.
- **Thread** (`role="log"`, `aria-live="polite"`, min-h ~16rem, max-h ~28rem on lg with `overflow-y-auto` + `data-lenis-prevent`,
  auto-scroll to newest message; on mobile let it grow, no inner scroll):
  - First message: witch bubble with `ask.greeting(cardNames)` (Thai names of `drawn` joined by " · "). Always present.
  - Witch bubbles: left, avatar (28px) beside the first bubble of a group, `bg-night-800 text-bone-50`, `rounded-2xl rounded-tl-md`.
  - User bubbles: right, `bg-candy-400 text-night-950`, `rounded-2xl rounded-tr-md`, max-w-[80%].
  - Answers keep the word-by-word reveal from `ask/answer.tsx` (reuse it inside the witch bubble; drop its own box styling).
  - Pending: a witch bubble with 3 bouncing dots (typing indicator) + sr-only `ask.loading`.
  - Errors: a small centred system line (muted, blood-400 icon for real errors; daily_limit shown as a gentle witch bubble).
  - Bubbles enter with `opacity 0→1, y 8→0` (0.25s); reduced motion: no movement.
- **Suggestion chips** (only while no question has been asked yet and asks remain): label `ask.suggestionsLabel`, then
  `ask.suggestions[topic]` as pill buttons (`border-violet-300/40 text-violet-300 hover:bg-night-700`), horizontally
  scrollable row on mobile (positioned ancestor, no page overflow). Clicking a chip sends it immediately.
- **Composer** (bottom, border-top night-700, p-3): one pill-shaped auto-growing textarea (1→4 rows, `rows=1`,
  `aria-label={ask.inputLabel}`, placeholder `ask.placeholder`, `maxLength=ASK_MAX_CHARS`) + round candy send button
  (Lucide `SendHorizontal`, `aria-label={ask.submit}`, 44px). **Enter sends, Shift+Enter = newline** (respect IME composition:
  ignore Enter while `event.nativeEvent.isComposing`). Char counter only appears when > 80% of the limit.
  Disabled state when busy / no asks left (placeholder switches to `ask.errors.daily_limit` text when 0 left).
- `ask.disclaimer` as tiny muted text under the card.
- `enabled:false` → keep the current one-line `ask.errors.not_configured` behaviour.

No new copy: every string from `ask` / `reading`. Tokens only. No new dependencies.

## Checks
`npx tsc --noEmit`, `npx eslint src/components/reading/ask-more.tsx src/components/reading/ask`. Report per PLAN.
Do not run any git command that changes state.
