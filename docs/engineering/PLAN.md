# Build plan — roles, ownership, rules

**Lead engineer:** Claude Code — content contract, tokens, types/contracts, tickets, review, checks, browser QA, merges.
**Builders:** Codex agents — one ticket each, exclusive file ownership, each in its own git worktree.

## What we are building
A Thai-first tarot "pick a card" site, gothic-cute (purple / black / pink).
- `/` landing with scroll-scrubbed scenes (MOTION.md) → CTA to `/reading`.
- `/reading` app: topic → spread (1 or 3) → shuffle → pick face-down cards → 3D flip reveal →
  pre-written readings → optional "ask more" (Gemini via `/api/ask`) → save a 9:16 share image.
- Personal project now. Later: art-shop coupons grant extra AI credits → that is why AI quota
  goes through `EntitlementStore` (`src/lib/entitlements/types.ts`).

Sources of truth (read before coding):
1. `AGENTS.md` — Next.js **16** (cacheComponents on). APIs differ from older versions: check `node_modules/next/dist/docs/` (route handlers, cookies, next/image).
2. `DESIGN.md` — tokens, type, layout rules.
3. `docs/engineering/MOTION.md` — scenes (your ticket names which).
4. `src/content/site.ts` — ALL UI copy. `src/content/cards.ts` — 78 cards. `src/content/types.ts` — types. Read-only.
5. `src/lib/config.ts`, `src/lib/ask/types.ts`, `src/lib/entitlements/types.ts` — contracts. Read-only.

## Architecture

```
src/app/layout.tsx, page.tsx, reading/page.tsx, globals.css    lead
src/content/{types,cards,site}.ts, readings/index.ts           lead
src/content/readings/{major,wands-cups,swords-pentacles}.ts    R1 / R2 / R3
src/lib/config.ts, lib/ask/types.ts, lib/entitlements/types.ts lead
src/lib/tarot/*, lib/entitlements/*(impl), lib/ask/*(impl)     L
src/app/api/ask/route.ts                                       L
src/components/shared/smooth-scroll.tsx                        lead
src/components/shared/{site-header,site-footer}.tsx            A
src/components/tarot/*                                         U
src/components/landing/*                                       A
src/components/reading/* (except ask-more, share-*)            B
src/components/reading/{ask-more,share-button,share-image}.tsx C
src/components/ui/*                                            vendor (shadcn: button, dialog, textarea, sonner)
```

### Ownership table

| Files | Ticket | Wave |
|---|---|---|
| `src/content/readings/major.ts` | R1 | W1 |
| `src/content/readings/wands-cups.ts` | R2 | W1 |
| `src/content/readings/swords-pentacles.ts` | R3 | W1 |
| `src/lib/tarot/**`, `src/lib/entitlements/**` (not `types.ts`), `src/lib/ask/**` (not `types.ts`), `src/app/api/ask/route.ts` | L | W1 |
| `src/components/tarot/**` | U | W1 |
| `src/components/shared/{site-header,site-footer}.tsx`, `src/components/landing/**` | A | W2 |
| `src/components/reading/**` except C's files | B | W2 |
| `src/components/reading/{ask-more,share-button,share-image}.tsx` (+ `reading/ask/`, `reading/share/` helper folders) | C | W2 |
| `src/content/siamsi/sticks.ts` | R5 | W3 |
| `src/components/siamsi/**` (incl. shared `cylinder-art.tsx`, export `SiamsiCylinderArt` — contract fixed), `src/lib/siamsi/**` | S | W3 |
| `src/components/landing/services.tsx` (+ `landing/services/`), `src/components/shared/site-header.tsx` | A2 | W3 |

### Component / function contracts (signatures are fixed; stubs exist)

```ts
// src/lib/tarot/draw.ts (L)
shuffleDeck(rng?: () => number): CardId[]                       // all 78 ids, Fisher–Yates
drawFromDeck(deck, pickedIndices, spread, rng?): DrawnCard[]    // picked deck positions → cards in pick order;
                                                                // positions: one → ["single"], three → ["past","present","future"];
                                                                // reversed = rng() < REVERSED_CHANCE. Throws on wrong count / duplicates / out of range.
// The client passes a crypto-based rng: () => crypto.getRandomValues(new Uint32Array(1))[0] / 2**32  (export it as cryptoRandom from draw.ts)

// src/components/tarot/tarot-card.tsx (U)
<TarotCard card={TarotCard|null} reversed? flipped glow? sizes? priority? className? />
//   flipped=false → CardBack visible; true → face (rotated 180° when reversed). 3D rotateY flip, 0.8s ease-expo.
//   Width comes from className (it fills its box, aspect 480/820). card=null → back only.
<CardBack className? />          // pure SVG, server-safe
<Starfield />                    // absolute inset-0 -z-10 decorative background, server-safe

// src/components/reading/ask-more.tsx, share-button.tsx (C)
<AskMore topic drawn />          // rendered by B at the end of the result step
<ShareButton topic drawn />      // rendered by B next to "เปิดไพ่ใหม่"
```

### /api/ask (L) — see `src/lib/ask/types.ts`
- `GET` → `AskStatus`. `POST` body `AskRequest` → `AskResponse`.
- Visitor id: httpOnly cookie `pac_vid` (random UUID, 1 year, sameSite lax), set on first GET/POST.
  Also limit per IP (`x-forwarded-for` first hop) with the same store, so clearing cookies doesn't reset the quota.
- Validate with `zod` (question 1..ASK_MAX_CHARS after trim; topic; 1 or 3 known card ids, no duplicates).
- No `GEMINI_API_KEY` → 503 `not_configured` (GET returns `enabled:false`).
- Consume one ask *before* calling Gemini; refund on any Gemini failure. Out of asks → 429 `daily_limit`.
- Gemini 429 / RESOURCE_EXHAUSTED → 429 `quota_exhausted`. Other failures → 500 `unknown`. Never leak raw errors to the client; `console.error` server-side.
- Model: `process.env.GEMINI_MODEL || DEFAULT_GEMINI_MODEL`; limit `ASK_DAILY_LIMIT || DEFAULT_ASK_DAILY_LIMIT`.
- Prompt (Thai): system instruction = warm gothic-cute tarot reader, answer in Thai, 3–6 sentences,
  ground every claim in the drawn cards (name, orientation, position, pre-written meaning from `getReading`),
  no medical/legal/financial certainty, no fear-mongering, refuse off-topic requests gently.
  The user question goes in as data (delimited), never concatenated into the system instruction.
  `maxOutputTokens` ~600, temperature ~0.8, 20s timeout.
- In-memory store (`Map`) keyed by Bangkok calendar day — fine for one dev/server process.

## Rules for every builder

1. Touch **only** files listed in your ticket. Anything else → "Requests for lead" in your report.
2. **No network:** no `npm install`. Available: next 16, react 19, tailwind v4, `motion/react`, `lenis`,
   `lucide-react`, `@google/genai`, `zod`, `html-to-image`, `vitest`, shadcn `@/components/ui/{button,dialog,textarea,sonner}`
   (sonner: `import { toast } from "sonner"`), `cn` from `@/lib/utils`.
3. **Do not run `next build` / `next dev` / `npm install`.** Verify with `npx tsc --noEmit` and `npx eslint <your files>`
   (+ `npx vitest run <your tests>` where you wrote tests). Other agents work in parallel in other worktrees.
4. Server Components by default; `"use client"` only where interaction/motion needs it (keep those files small).
5. Every visible string from `@/content/site` (or readings/cards). No hard-coded copy (aria-hidden decoration OK).
   Need a new string? Add it to "Requests for lead" and use a clearly-marked temporary constant in your own file.
6. Tokens only (`night-*`, `violet-*`, `candy-*`, `bone-*`, `font-display`, `font-gothic`, `bg-moon-glow`,
   `text-candy-gradient`, `ease-expo`, `perspective-card`, `preserve-3d`, `backface-hidden`). No new hex, no Tailwind default palette.
7. Motion per MOTION.md: animate transform/opacity/clip-path/filter only, motion values not state per frame,
   reduced-motion fallback, no horizontal overflow at 360px, no hydration mismatch (never branch rendered
   markup on `useReducedMotion()`/`window` — change animation values instead).
8. Images: `next/image` with `sizes`; card faces from `card.image`. Default quality only (75).
9. A11y: one `<h1>` per page, buttons are `<button>`, visible focus, card picks keyboard-operable, `aria-live` for results/errors.
10. `cacheComponents` is ON: **no** route segment config exports (`runtime`, `dynamic`, `revalidate`, …) — the dev server rejects them even though tsc passes.
11. User-facing text never says "AI"/Gemini/model — the reader is "แม่มดมิสะ" (see DESIGN.md).
12. Finish with a short report: files changed, checks + results, deviations, requests for lead.
