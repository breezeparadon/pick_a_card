# Ticket L — draw logic, entitlements store, /api/ask (W1)

Read `docs/engineering/PLAN.md` (rules + the `/api/ask` and draw contracts), `AGENTS.md`, and the Next 16 docs
for route handlers and `cookies()` in `node_modules/next/dist/docs/` (cacheComponents is ON in `next.config.ts`).
Contracts you implement (read-only for you): `src/lib/ask/types.ts`, `src/lib/entitlements/types.ts`,
`src/lib/config.ts`, `src/content/{types,cards}.ts`, `src/content/readings/index.ts` (`getReading`).

**You own:**
- `src/lib/tarot/draw.ts` (replace the stub, keep signatures) + `src/lib/tarot/draw.test.ts`
- `src/lib/entitlements/memory-store.ts`, `src/lib/entitlements/index.ts` (exports `getEntitlementStore()` singleton, survives HMR via `globalThis`), `src/lib/entitlements/memory-store.test.ts`
- `src/lib/ask/prompt.ts` (builds system instruction + user content from `AskRequest`), `src/lib/ask/gemini.ts` (calls `@google/genai`, maps errors), `src/lib/ask/schema.ts` (zod), `src/lib/ask/prompt.test.ts`
- `src/app/api/ask/route.ts`
- `vitest.config.mts` (new; node env, `@/` alias → `src/`) and add `"test": "vitest run"` to `package.json` scripts — **only the scripts line**, no dependency changes.

## Requirements
1. **draw.ts** — as in PLAN. Export `cryptoRandom()` too. Unbiased Fisher–Yates. `drawFromDeck` throws on wrong pick count for the spread, duplicate or out-of-range indices.
2. **memory-store.ts** — `EntitlementStore` with a `Map`; day key = calendar date in `TIME_ZONE` (use `Intl.DateTimeFormat` with `timeZone`); `resetsAt` = next Bangkok midnight as ISO. Constructor takes `{ dailyLimit, now?: () => Date }` for tests. Consume uses free asks first, then credits. Refund undoes the last consume for that subject (credit or free).
3. **Two subjects per request**: the route consumes from both `vid:<cookie>` and `ip:<ip>`; allowed only if **both** have remaining; `remaining` reported = min of the two. Refund both on failure. (Credits will later attach to the vid subject — keep that in a comment.)
4. **route.ts** — `GET` → `AskStatus`; `POST` → `AskResponse` with statuses from PLAN. Set the `pac_vid` cookie when missing. `export const runtime = "nodejs"`. Make sure it is never statically cached.
5. **prompt.ts** — Thai system instruction per PLAN. User content lists topic (Thai label from `topics` in site.ts), each card: position label, Thai + English name, orientation (Thai), its pre-written `getReading` text for that topic + advice (or "ไม่มีข้อมูล" if missing), then the question inside `<question>…</question>` with any `<`/`>` stripped from it.
6. **gemini.ts** — `new GoogleGenAI({ apiKey })`, `ai.models.generateContent({ model, contents, config: { systemInstruction, maxOutputTokens: 600, temperature: 0.8, abortSignal } })` with a 20s `AbortController`. Check the installed SDK types in `node_modules/@google/genai` for exact option names — adapt if they differ, and note it in the report. Map 429 / `RESOURCE_EXHAUSTED` → `quota_exhausted`; empty text → `unknown`. Never return raw error text.
7. Tests (vitest): draw (78 unique ids, deterministic with seeded rng, positions, throws), memory store (limit, day rollover with injected clock, refund, credits), prompt (question delimiting/stripping, missing reading fallback). Do **not** call the real Gemini API in tests.

## Checks
`npx tsc --noEmit`, `npx eslint src/lib src/app/api`, `npx vitest run`. Report per PLAN.
