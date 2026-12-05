# Ticket B2 — question-first reading flow + Misa answers it (M wave)

User decision (2026-12-05): every reading starts with the visitor **typing their question**, then choosing 1 or 3
cards, shuffling, picking, revealing — and on the result **แม่มดมิสะ answers that question** from the drawn cards
(via the existing `/api/ask`). The pre-written per-card meanings stay below as "ความหมายของไพ่แต่ละใบ".
If no asks are left / not configured / error, the pre-written readings are still the full result.

Read `docs/engineering/PLAN.md` (rules), `DESIGN.md`, `docs/engineering/MOTION.md` (reading scenes),
`src/content/site.ts` → `reading.steps.question` (new), `reading.steps.result` (new `questionLabel`, `cardsLabel`),
`ask` (`title`, `greeting`, new `followUp`, `suggestions`), `topics`; `src/lib/tarot/detect-topic.ts` (lead, done);
`src/lib/ask/types.ts`; and all of `src/components/reading/**`.

**You own:** `src/components/reading/**` (except `share-image.tsx` / `share-button.tsx` — read-only, see below).
Keep `export function ReadingApp()` and `export function AskMore(...)` names (props may change; only result-step uses AskMore).

## Flow / state (reading-app.tsx)
`question → spread → shuffle → pick → reveal → result`. Replace the `topic` step with `question`;
carry `question: string` and `topic: Topic` through every later state.
- **Back** (`reading.back`) from any step after `question` returns to `question` **keeping the typed text and topic**
  (do not step back one scene at a time — user complaint). `restart` (`reading.restart`) returns to an empty question.
- No `onBack` on the question step.

## Question step (new component, e.g. `question-step.tsx`)
- `reading.steps.question.title` as the step heading (StepFrame as today), subtitle.
- A large chat-style textarea panel (`rounded-3xl`, night-800/80, night-700 border, focus ring per DESIGN), visible label
  `question.label` (can be sr-only if a visible heading already says it — keep `aria-label`/`<label>` correct), placeholder,
  `maxLength={ASK_MAX_CHARS}`, auto-grow 2→5 rows, counter only > 80% of the limit. Autofocus on desktop only
  (fine pointer), never on touch (keyboard popping is annoying).
- **Topic chips** under it: `question.topicLabel` + the 4 `topics` (emoji + label) as a radio group
  (`role="radiogroup"`, arrow keys). The selected topic auto-follows `detectTopic(text)` while the user types, **until
  the user clicks a chip themselves** (then their choice sticks).
- **Example chips**: `question.examplesLabel` + `ask.suggestions[selectedTopic]`; clicking one fills the textarea
  (and sets that topic manually).
- Primary button `question.next` (disabled while the trimmed text is empty); Enter submits, Shift+Enter newline,
  ignore Enter while IME composing.
- Motion: same StepFrame enter/exit as other steps; chips stagger in (reduced motion: none).

## Spread → reveal
Unchanged behaviour. Show the question as a small quoted line (muted, `line-clamp-2`, with a tiny moon icon or
quote mark) under the step title on spread/shuffle/pick/reveal so the visitor keeps it in mind.

## Result step
Order:
1. Small row of the drawn cards (as today's thumbnails, compact) — optional if it looks cluttered; your call.
2. **Misa's chat** (`AskMore`) — now the hero of the result: header `ask.title`; thread starts with the greeting
   bubble, then the **user's question as a user bubble**, then Misa's answer (typing dots while pending, word reveal).
   The initial question is sent automatically on mount — guard against double POST (React StrictMode mounts twice:
   use a ref/module-level key or abort+resend-safe logic so only **one** request hits `/api/ask` per result).
   After the answer, show a small witch line `ask.followUp`, then the composer for follow-ups (same as today:
   Enter sends, remaining count pill, chips not needed anymore).
   Errors: `daily_limit` / `not_configured` / others → a gentle witch bubble with the matching `ask.errors.*`
   text; the composer is disabled when no asks remain. Never blank.
3. Heading `reading.steps.result.cardsLabel`, then the existing per-card pre-written articles (unchanged content).
4. Buttons: restart + share.
Put `reading.steps.result.questionLabel` + the question somewhere visible near the top (the chat user bubble counts).

## Share
`ShareButton`/`share-image.tsx` are read-only for you. If you want the question on the share image, write it under
"Requests for lead" instead.

## Constraints
Tokens only, every string from `site.ts`, no new deps, no AI wording, markup must not branch on `useReducedMotion()`,
360px no horizontal overflow, touch targets ≥ 44px.

## Checks
`npx tsc --noEmit`, `npx eslint src/components/reading`, `npx vitest run`. Report per PLAN.
Do not run any git command that changes state.
