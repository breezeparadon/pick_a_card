# Ticket C — "ask more" panel + share image (W2, scenes Q1, Q2)

Read `docs/engineering/PLAN.md` (rules, `/api/ask` contract), `DESIGN.md`, `docs/engineering/MOTION.md` (Q1, Q2),
`src/content/site.ts` (`ask`, `share`, `topics`, `positions`, `reading.orientation`, `brand`), `src/lib/ask/types.ts`,
`src/lib/config.ts` (`ASK_MAX_CHARS`), `src/content/readings/index.ts`, `src/components/tarot/*` (already in the tree).

**You own:** `src/components/reading/{ask-more,share-button,share-image}.tsx` and helper folders
`src/components/reading/ask/`, `src/components/reading/share/`. Keep the exported names + props of the stubs
(`AskMore({ topic, drawn })`, `ShareButton({ topic, drawn })`). Ticket B renders them; don't touch B's files.

## AskMore ("use client")
- On mount `GET /api/ask` → `AskStatus`. `enabled:false` → render nothing but a one-line muted `ask.errors.not_configured`.
- Panel: `ask.title`, `ask.subtitle`, shadcn `Textarea` (`ask.placeholder`, maxLength `ASK_MAX_CHARS`, live counter),
  submit `ask.submit`, `ask.remaining(n)`. Validate empty/too long client-side (`ask.empty`, `ask.tooLong`).
- POST `AskRequest` (`cards` from `drawn`: id, reversed, position). Show Q1 loading. On ok → answer bubble (Q1 word reveal),
  keep a list of previous Q&As (this session only, newest last). Errors → `ask.errors[code]` inline, `aria-live="polite"`.
  `remaining` updates from responses; at 0 disable submit with `ask.errors.daily_limit`.
- `ask.disclaimer` small under the panel. Use `fetch` directly; no new deps.

## ShareButton + ShareImage ("use client")
- Button `share.button` (Lucide `Download`/`Share2` icon). On click: mount `ShareImage` off-screen, wait for its images
  to decode (`img.decode()`), `toPng(node, { pixelRatio: 1, cacheBust: false, width: 1080, height: 1920 })` from `html-to-image`, unmount.
- If `navigator.canShare?.({ files: [file] })` → `navigator.share({ files: [file] })` (ignore AbortError); else download
  as `share.fileName`. `toast` from `sonner` for `share.done` / `share.failed`. Button disabled + `share.generating` while busy.
- ShareImage layout 1080×1920 (fixed px, not responsive): night-950 bg, star dots + moon glow (inline, no external CSS
  dependency issues — fonts are already on the page via CSS vars so `font-display`/`font-gothic` classes work),
  wordmark top, topic label + emoji, the drawn cards large (use plain `<img src={card.image}>` here — html-to-image
  handles same-origin imgs better than next/image; reversed → rotate 180°), Thai/English names + orientation under each,
  then the first card's advice (or present card's advice for 3-card spreads), footer `share.imageFooter`.
  Must not affect page layout or create horizontal overflow (`position:fixed; left:-10000px; top:0`).

## Checks
`npx tsc --noEmit`, `npx eslint src/components/reading/{ask-more,share-button,share-image}.tsx src/components/reading/ask src/components/reading/share`. Report per PLAN.
