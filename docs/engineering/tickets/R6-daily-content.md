# Ticket R6 — daily horoscope sentence pools (content)

Read `docs/engineering/PLAN.md`, `DESIGN.md` (tone, Misa persona, **no emoji**), `src/content/types.ts`
(`DailyPools`, `DailyTopic`, `DailyLevel`, `TaksaRole`), `src/content/colors.ts` (`ROLE_INFO` for what each role means).

**You own:** `src/content/daily/pools.ts` (keep `export const DAILY_POOLS: DailyPools`), new `src/content/daily/pools.test.ts`.

- `topics[topic][level]`: **8 sentences** each (5 topics × 5 levels × 8 = 200), 1–2 natural Thai sentences, 40–120
  characters, all unique. Level 1 = a tough day but never fatalistic (name the risk + what to do), 3 = ordinary,
  5 = excellent. `health`: lifestyle only (rest, water, walk, see a doctor if unwell) — no medical claims. `money`:
  no investment/gambling advice, no lottery numbers. `love`: works for singles and couples alike.
- `advice[level]`: 8 one-sentence, concrete, encouraging actions from Misa (vary openings; may use "มิสะ…").
- `relation[role]`: one line (≤ 90 chars) explaining what it means that today's planet is your <role> in ทักษา,
  e.g. det → a day your words carry weight. kalakini → gentle caution, not scary.
- Original writing only; encouraging, warm, gothic-cute flavour sparingly (stars, moon, cat, ribbon). Never "AI".
- Test: counts per bucket, uniqueness across everything, length bounds, no emoji (regex over Unicode emoji ranges).

## Checks
`npx tsc --noEmit`, `npx vitest run src/content/daily`, `npx eslint src/content/daily`. Report per PLAN.
Do not run any git command that changes state.
