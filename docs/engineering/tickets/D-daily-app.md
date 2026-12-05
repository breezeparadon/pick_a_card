# Ticket D — ดวงรายวัน app (/daily)

Read `docs/engineering/PLAN.md`, `DESIGN.md` (incl. **Anti-generic rules**: no emoji, not everything centred/pills/glow),
`docs/engineering/MOTION.md` (Engine, Fallbacks), `src/content/site.ts` → `daily`, `src/content/colors.ts`,
`src/content/types.ts` (ทักษา types, `DailyPools`), `src/content/daily/pools.ts` (**stub with empty arrays now — R6 fills
it in parallel; must not crash on empty pools**), `src/lib/taksa/taksa.ts` (lead: ring, roles, `zonedDate`, `seeded`),
`src/app/daily/page.tsx` (lead: renders `<DailyApp />`). Pattern refs: `src/components/siamsi/**`.

**You own:** `src/components/daily/**` (replace stub `daily-app.tsx`, keep `export function DailyApp()`),
`src/lib/daily/**`.

## Lib — `src/lib/daily/reading.ts` (+ `reading.test.ts`)
`dailyReading(birthDay: BirthDay, now: Date, pools = DAILY_POOLS)` → `{ dateKey, weekday, todayPlanet, role, levels:
Record<DailyTopic, DailyLevel>, texts: Record<DailyTopic, string>, advice, relation, luckyNumber, luckyTime,
luckyColors: LuckyColor[], avoidColors: LuckyColor[] }`:
- `today = zonedDate(now)` (Bangkok); `todayPlanet = WEEKDAY_PLANET[today.weekday]`;
  `role = roleOf(BIRTH_DAY_PLANET[birthDay], todayPlanet)`.
- Base level by role: si 5, det 4, montri 4, ayu 4, boriwan 3, utsaha 3, mula 3, kalakini 2. Per topic add a seeded
  jitter in {-1, 0, +1} (`seeded(dateKey, birthDay, topic)`), clamp 1–5; overall = rounded mean of the other four.
- Texts/advice picked with `seeded(...)` from the pools; empty pool → `""` (UI hides empty text).
- `luckyNumber` 1–99 seeded; `luckyTime` from fixed windows ("06:00–08:00", "09:00–11:00", "13:00–15:00",
  "16:00–18:00", "19:00–21:00"); `luckyColors` = `PLANET_COLORS[taksaFor(todayPlanet).si]`,
  `avoidColors` = `PLANET_COLORS[taksaFor(todayPlanet).kalakini]` (same table as /colors).
- Tests: deterministic for same inputs, changes across days, levels in range, a Sunday/kalakini example
  (born Monday on a Sunday → role kalakini → base 2), empty pools safe.

## UI
- "Today" is only known on the client: compute after mount (no SSR date → avoids hydration mismatch and
  cacheComponents prerender issues); SSR renders the picker + `daily.loading` skeleton.
- Step 1: `daily.pickLabel` — 8 birth-day options (`BIRTH_DAYS`, `BIRTH_DAY_NAMES`) as a radio grid (4×2 desktop,
  2 cols mobile), each with its planet colour as a small swatch dot (`PLANET_COLORS[planet][0].hex` via inline style —
  allowed, it is content data). `wedNightHint` near Wednesday options, `pickHint` muted. Remember the choice in
  `localStorage` (`pac_birthday`); returning visitors go straight to the reading with `daily.change` to re-pick.
- Reading (editorial "almanac" layout, left-aligned, `max-w-5xl`): date line `daily.todayLabel(weekday, date)`
  (Thai long date via `Intl` `th-TH`, Buddhist year is fine), relation line (`relationLabel` + `ROLE_INFO[role].name` +
  `relation[role]`); a large overall meter (5 crescent moons filled by level — our own small SVG, `aria-label`
  `daily.levelLabel(n)`); 4 topic rows (label, moon meter, text) separated by hairlines; side column with
  lucky number (font-gothic, large), lucky time, lucky colours (swatches + names) and avoid colours; Misa's advice in a
  framed quote; links `toColors` → `/colors`, `toTarot` → `/reading`.
- Motion: meters fill in with stagger on reveal; reduced motion: none. No emoji. 360px no overflow. Tokens only
  except swatch hexes from content.

## Checks
`npx tsc --noEmit`, `npx vitest run src/lib/daily`, `npx eslint src/components/daily src/lib/daily`. Report per PLAN.
Do not run any git command that changes state.
