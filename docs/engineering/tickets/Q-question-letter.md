# Ticket Q — question step as a letter to Misa (+ blur-in reveals for /reading)

User (2026-12-05): the earlier /reading design is better than the B3 restyle (it has been restored), **only the first
step (typing the question) looks too "AI"** — centred form, glowing rounded textarea, pill chips, full-width pink button.
Redesign that step only; every other step keeps its current look.

Read `docs/engineering/PLAN.md`, `DESIGN.md` (incl. **Anti-generic rules**, no emoji), `docs/engineering/MOTION.md`
(reading scenes + **Reveal rule — blur-in**), `src/content/site.ts` → `reading.steps.question` (new keys `salutation`,
`signOff`, `sealing`; `next` changed), `topics`, `ask.suggestions`, current `src/components/reading/question-step.tsx`
(keep ALL its logic: draft state, `detectTopic` auto-follow until the user picks, manual topic, examples fill,
Enter submits / Shift+Enter newline / IME guard, counter > 80%, autofocus only on fine pointer, `onNext(draft)`),
`src/components/siamsi/fortune-slip.tsx` (paper look to echo), `src/components/reading/reading-app.tsx` (StepFrame).

**You own:** `src/components/reading/**` — but only change `question-step.tsx` (+ new helpers like
`reading/question/**`) for the redesign, plus the blur-in reveal pass below. Do not restyle other steps.

## The letter
- Layout `max-w-2xl`, slightly rotated sheet (`-0.6deg`, straightens on focus-within), bone-50 paper made with CSS
  gradients (subtle fibre noise, warm vignette, faint ruled lines every ~2.1rem in violet-300/18 aligned to the
  textarea line-height), thin double border like the เซียมซี slip, 10px radius, soft drop shadow night-950. Text on paper
  is night-950/night-800 (contrast ≥ 4.5:1).
- Top-left: `salutation` in `font-display`; top-right: today's Thai date (client-only after mount; SSR renders nothing
  there) in small muted text.
- The textarea sits on the ruled lines (transparent background, no box, no glow; caret candy-400), placeholder in
  night-800/45. Auto-grows 3→7 lines. Bottom-right: `signOff` in muted italic-ish (Mali) — decorative.
- **Topic seals:** under the sheet (or along its bottom edge), the 4 `topics` as round wax-seal radios (our own SVG:
  irregular blob edge, embossed ring, label text inside/under in Thai) — candy-400 seal for selected, violet-300 outline
  seals otherwise; `role="radiogroup"`, arrow keys, visible focus. `topicLabel` as a small label. No emoji.
- **Examples:** `examplesLabel` + `ask.suggestions[topic]` as a short list of text links (underline on hover, a small
  quill/arrow SVG), clicking fills the letter (sets topic manually, keeps existing behaviour).
- **Submit:** one rectangular button (8px radius, candy-400) with a small seal icon + `next`; disabled until text.
  On submit (non-reduced): the sheet folds (scaleY to ~0.35 with perspective tilt, 0.45s), a candy wax seal stamps
  onto it (scale 1.6→1, spring), `sealing` announced via the existing live region, then call `onNext(draft)` after
  ~0.7s total. Reduced motion: call `onNext` immediately.
- Mobile 360px: no rotation, full width, seals in a 4-column row that fits (labels under seals), no overflow.

## Blur-in pass (all of `src/components/reading/**`)
Apply MOTION "Reveal rule — blur-in" to every fade-in-up reveal in reading (step frame enter, subtitles, chat bubbles,
meaning articles' text, buttons rows, examples/seals stagger). Exclusions: `TarotCard`, every 3D flip/fan (pick fan,
reveal flips, shuffle stack) and their ancestors; the share-image node. End state `filter: none`.
Also ensure the result step's per-card meaning articles are never stuck invisible (opacity 0) when they mount already in
view (use `whileInView` with `viewport={{ once: true, amount: 0 }}` and a safe `initial`).

## Checks
`npx tsc --noEmit`, `npx eslint src/components/reading`, `npx vitest run`. Report per PLAN.
Do not run any git command that changes state.
