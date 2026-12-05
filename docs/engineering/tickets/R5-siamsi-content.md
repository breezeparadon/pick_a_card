# Ticket R5 — 28 original เซียมซี sticks (W3, content)

Read `docs/engineering/PLAN.md` (rules), `DESIGN.md` (tone + "แม่มดมิสะ" persona rule), `src/content/types.ts`
(`SiamsiStick`, `SiamsiLevel`, `SiamsiTopic`, `SIAMSI_TOPICS`, `SIAMSI_COUNT`), and one existing reading file
(`src/content/readings/major.ts`) for tone.

**You own:** `src/content/siamsi/sticks.ts` (keep `SIAMSI_STICKS` and `getStick` exports and signatures) and a new
test `src/content/siamsi/sticks.test.ts`.

## Content rules
- Exactly 28 sticks, `number` 1…28 in order. Level distribution: **excellent 6, good 10, fair 8, caution 4**, spread
  through the numbers (not grouped).
- **100% original writing.** Do not copy or paraphrase any real temple's เซียมซี verses (วัดเจ้าแม่กวนอิม, วัดโพธิ์, etc.)
  or historical/Chinese stories. Our own imagery fitting the brand: moon, stars, candle, night garden, ribbon, cat,
  lantern, river, rain, dawn, key, letter, mirror, bell, moth… (no gore, no death, no curses).
- `title`: short poetic Thai phrase (≤ 24 chars), unique.
- `verse`: 4 lines of Thai กลอนสุภาพ-ish (each line 7–9 syllables, try for internal/external rhyme between lines 1–2
  and 2–3 like กลอนแปด วรรค), unique across sticks.
- `topics`: for every `SiamsiTopic` (general, love, work, money, health, travel, lost) 1–2 natural Thai sentences
  matching the level. `health`: never medical advice/diagnosis — gentle lifestyle notes only ("พักผ่อน", "ดื่มน้ำ",
  "ถ้าไม่สบายให้ไปพบแพทย์"). `lost`: where/when the thing may turn up, or to let go gently.
- `caution` sticks are never fatalistic: name the risk + what to do. Every stick's `advice` is one concrete,
  actionable sentence spoken by แม่มดมิสะ in first person ("มิสะว่า…" / "มิสะอยากให้…" allowed, varied — don't start all the same).
- Never mention AI, models or "ระบบ". Polite neutral Thai (no ครับ/ค่ะ endings needed; ค่ะ allowed in advice for Misa).

## Test (`sticks.test.ts`, vitest)
28 entries, numbers 1–28 unique and ordered, level counts 6/10/8/4, every topic non-empty, 4 non-empty verse lines,
titles and verse first lines unique, `getStick(5)?.number === 5`, `getStick(29) === undefined`.

## Checks
`npx tsc --noEmit`, `npx vitest run src/content/siamsi`, `npx eslint src/content/siamsi`. Report per PLAN.
Do not run any git command that changes state.
