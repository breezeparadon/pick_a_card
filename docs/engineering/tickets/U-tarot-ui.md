# Ticket U — tarot UI kit: card back, flip card, starfield (W1)

Read `docs/engineering/PLAN.md` (rules + component contracts), `DESIGN.md` (Components, Card back, Background),
`docs/engineering/MOTION.md` scenes **T1, T2** and the fallbacks section.

**You own:** `src/components/tarot/**` — replace the stubs `card-back.tsx`, `tarot-card.tsx`, `starfield.tsx`
(keep the exported names and props exactly), plus any helpers inside `src/components/tarot/`.

## CardBack (server-safe, pure SVG, no "use client")
Original design per DESIGN.md: night-900 field with subtle radial violet sheen, thin violet-300 double border with
small corner flourishes, a candy-pink crescent moon in the centre wearing a tiny ribbon bow, 4 four-point sparkles,
faint star dust dots, a tiny bat silhouette near the top. `viewBox="0 0 480 820"`, `preserveAspectRatio="xMidYMid slice"`,
fills its box (`className` sizes it; default `block w-full h-full`), `rounded-2xl` clip with `overflow-hidden`.
Colours via `currentColor`/CSS vars from the tokens (e.g. `fill="var(--color-candy-400)"`) — no new hex. Must look
crisp from 64px to 320px wide. Unique SVG ids per instance (`useId` is fine only in a client file — prefer avoiding ids, or
derive them without hooks) — 78 instances render on one page.

## TarotCard ("use client")
Contract in PLAN. Box: `relative aspect-[480/820]` + `className`. `perspective-card` wrapper; inner `motion.div`
`preserve-3d` with back (CardBack) and face (`next/image` `fill`, `sizes` prop default `"(min-width:1024px) 240px, 40vw"`,
`alt` = `${nameTh} (${nameEn})` + reversed note when reversed — use strings from `reading.orientation`) both
`backface-hidden` and `rounded-2xl overflow-hidden`, face pre-rotated `rotateY(180deg)`. Flip per T1, glow per T2.
Reduced motion: crossfade 0.2s instead of rotate — same markup both ways (animate values differ, don't branch markup).
When `card` is null render the back only. Face gets a thin bone-50/10 inner ring.

## Starfield (server-safe)
`absolute inset-0 -z-10 pointer-events-none overflow-hidden`: two layers of deterministic star dots (generate positions
with a fixed seed at module scope — no `Math.random()` at render, avoid hydration mismatch), some using `animate-twinkle`
with varied `animation-delay`; a `bg-moon-glow` blob top-right (~40vw), a faint violet glow bottom-left. Reduced motion:
twinkle disabled via `motion-reduce:animate-none`.

## Checks
`npx tsc --noEmit`, `npx eslint src/components/tarot`. Report per PLAN (include a description of the card back design).
