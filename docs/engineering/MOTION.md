# MOTION.md — choreography (Pick a Card)

Goal: the landing page is a **scroll-driven séance** — the deck is shuffled, fanned and flipped
*by the scroll*, not "fade in when visible". The reading app is a **tactile card ritual** — cards
have weight, arc, glow and a real 3D flip. Same engine and quality bar as `/home/breezedev/ellisbespoke`
and `/home/breezedev/portfoliobreeze` (read-only; read their `docs/engineering/MOTION.md` and
`src/components/sections/*`). Copy **techniques only** — never their colors, fonts, layout or copy.

## Engine

- `motion/react`: `useScroll({ target, offset })` → `scrollYProgress` → `useTransform` → `style` on `motion.*`.
- Optional softening: `useSpring(p, { stiffness: 140, damping: 30, mass: 0.4 })`.
- Animate only `transform`, `opacity`, `clip-path`, `filter: blur()` ≤ 10px. Never scrub width/height/top/left/margin.
  **No `useState` per scroll frame.**
- Non-scrubbed transitions: `ease-expo` `cubic-bezier(0.16,1,0.3,1)`, 0.5–0.9s. Card physics: springs (`stiffness 260, damping 24`).
- Lenis is mounted in `layout.tsx` (lead). Never add `scroll-behavior: smooth` / `scroll-padding` on `html`.
- Server HTML shows the final readable state of above-the-fold copy (no `opacity:0` on the hero h1).
- Sticky needs no `overflow: hidden` ancestor — use `overflow-x: clip`.
- `position:absolute` children inside clipped/scrolling tracks need a positioned ancestor.

## Fallbacks (mandatory)

- Reduced motion: no pin, no scrub, no shuffle animation (instant), flips become a 0.2s crossfade. Everything readable.
- Pinned scenes are **lg+ and `min-height: 700px` only** (`[@media(min-width:1024px)_and_(min-height:700px)]`).
  Any section overlapping a pinned scene with a negative margin uses **exactly the same** media condition.
  Below that: normal flow, plus lightweight `whileInView` reveals.
- No horizontal overflow at 360px.

## Landing scenes (ticket A)

| # | Scene | Mechanics |
|---|---|---|
| H1 | **Hero intro (load)** | Title "เปิดไพ่ ถามใจ" in `font-display`, `text-candy-gradient`; lines rise from `y 100%` in `overflow-hidden` masks, 0.08s stagger (CSS keyframes ending at final state so SSR is readable). Eyebrow + subtitle + CTA follow at 0.3s. A big moon-glow blob behind breathes (`scale 1↔1.08`, 6s loop). |
| H2 | **Hero: pinned deck fan + flip** | Pin: wrapper `h-[220svh]`, inner `sticky top-0 h-svh`. A stack of 7 `CardBack`s centred below the title. Progress 0→0.45: cards fan into an arc (card i: `rotate (i-3)*12°`, `x (i-3)*min(9vw,120px)`, `y abs(i-3)*18px`, transform-origin bottom centre). 0.45→0.7: middle card lifts `y -40px`, `scale 1.15`, then does a scrubbed 3D flip (`rotateY 180→0` on the face) revealing The Star (`major-17`); the other six dim to `opacity .35`. Title block 0.2→0.6: `y 0→-80px`, `opacity 1→0`, `blur 0→6px`. Background star layer parallax `y 0→120px`. Next section overlaps with `relative z-10 -mt-[40svh]` (same media condition). Fallback: static fan (final arc, middle card face-up). |
| H3 | **Mouse tilt** | Pointer devices only: the fanned deck tilts `rotateX/rotateY ±6°` toward the cursor via `useMotionValue` + `useSpring`. Off for touch / reduced. |
| N1 | **Header** | Transparent over hero → `night-950/80` + blur after 24px. Hide on scroll down / show on scroll up after 1 viewport (`y -100%↔0`, 0.3s). |
| S1 | **Steps: pinned stepper + line draw** | Pin (same media condition): wrapper `h-[260svh]`, sticky inner. Left: eyebrow, h2, big gothic numeral "01" that swaps by index (index derived via `useMotionValueEvent`, setState **only on index change**). Right: 3 step panels stacked; active `scale 1 / opacity 1`, past `scale .94 / opacity .3 / y -24px`, upcoming below hidden. Vertical candy progress line `scaleY 0→1`. Each step has a small decorative SVG (moon / shuffled cards / sparkle) that draws in with `pathLength`. Fallback: vertical list with line draw scrubbed on `["start 75%","end 55%"]`. |
| K1 | **Ask teaser: word reveal + typing bubble** | Title words `opacity .15→1` scrubbed (`["start 80%","end 50%"]`). A chat bubble panel shows a sample Q (static, from copy) and a "typing…" three-dot loop, then the bubble clip-path reveals `inset(0 100% 0 0)→inset(0)` scrubbed. |
| D1 | **Deck marquee scrub** | Two rows of small card faces (use ~14 cards each from `CARDS`, `sizes="96px"`), CSS marquee in opposite directions + scrubbed extra `x ±120px` from section progress. Each card `rotate` alternates ±4°. Pause on hover. `aria-hidden` (decorative), names not needed. |
| C1 | **CTA: pill → panel morph** | Panel bg grows from a pill: `clip-path: inset(calc((1-p)*14%) calc((1-p)*22%) round calc(999px*(1-p) + 32px*p))`, offset `["start end","start 30%"]`. A crescent moon rises `y 60→0` behind the title. |
| F1 | **Footer reveal** | Footer `sticky bottom-0 z-0`; `main` is `relative z-10 bg-night-950` so the footer is uncovered at the end. Giant outlined "Pick a Card" wordmark (`font-gothic`, aria-hidden) rises `y 40%→0`. Footer shows disclaimer + RWS credit. |
| F2 | **Floating CTA** | Bottom-right pill "เริ่มเปิดไพ่" → `/reading`; appears after the hero (`scrollY > 90svh`, non-scrubbed spring), hidden while the CTA section is in view. |

## Reading app scenes (tickets U + B + C)

| # | Scene | Ticket | Mechanics |
|---|---|---|---|
| T1 | **3D flip** | U | Container `perspective-card`; inner `preserve-3d` animates `rotateY 0→180` (0.8s ease-expo) with a slight `scale 1→1.06→1` and `y -12px` arc. Back and face both `backface-hidden`. Reversed face rotated 180° (`rotate: 180deg` on the face image wrapper). Reduced: crossfade 0.2s. |
| T2 | **Glow** | U | `glow` prop → candy shadow pulse (`opacity .5↔1`, 2.4s). |
| R1 | **Step transitions** | B | `AnimatePresence mode="wait"`: step out `opacity 0, y -16, blur 4px`; in from `y 24`. 0.45s ease-expo. Focus moves to the new step heading. |
| R2 | **Topic / spread choice** | B | Option tiles stagger in (0.05s). Hover/focus: lift `y -4`, candy border glow. Selected: tiny sparkle burst (6 SVG sparkles scale 0→1→0, 0.6s). |
| R3 | **Shuffle** | B | ~2.4s non-scrubbed sequence on 12 visible card backs: (a) gather to centre stack, (b) 3 riffle passes — left/right halves slide out `x ±120px` and interleave with small random `rotate ±8°` and z-order swaps, (c) a final "cut" lift. Skip button ends it instantly. The real order comes from `shuffleDeck(cryptoRandom)` — the animation is cosmetic. Reduced: skip straight to pick. |
| R4 | **Pick fan** | B | All 78 backs laid out: lg+ as a wide arc (2 overlapping rows of 39, each card `rotate` along the arc, transform-origin far below); mobile as a horizontally scrollable overlapping row with scroll-snap (positioned ancestor, no page overflow). Hover/focus: card lifts `y -24px` and glows. Picking: the card flies (layout animation / `layoutId`) to its slot in the spread row above the deck, labeled past/present/future. Picked cards leave a gap. Keyboard: roving tabindex, ←/→ moves, Enter/Space picks. |
| R5 | **Reveal** | B | Spread row centred, cards large. Each card flips (T1) on tap, or "เปิดทั้งหมด" flips them in sequence 0.35s apart. After each flip, the name (`font-display` Thai + `font-gothic` English) and orientation chip slide up. When all are flipped, auto-advance hint to the reading. |
| R6 | **Result** | B | Per card: panel with card thumb, position label, keywords chips (stagger), topic text, advice. Panels rise in on view (`whileInView`, 0.08s stagger). |
| Q1 | **Ask more** | C | Panel with textarea + submit. While waiting: three bouncing candy dots + "แม่มดกำลังอ่านไพ่…". Answer types in word-by-word (opacity stagger 0.02s, capped at 1.5s total) inside a bubble. Errors as calm inline message (`aria-live="polite"`). |
| Q2 | **Share image** | C | Hidden off-screen 1080×1920 node (fixed, `left:-10000px`) rendered only when generating; `html-to-image` `toPng` (pixelRatio 1). Content: wordmark, topic, the drawn cards (face images, reversed rotated), names, one-line advice, footer line, starfield + moon glow bg. Then Web Share API with files if supported, else download. Button shows spinner state. |

## Acceptance

- 1440×900 landing top→bottom: every scene progresses continuously with the wheel; no pop-in except N1/F2.
- 1366×640 and ~1460×713: no content hidden under overlaps (pins off below 700px height — same condition as overlaps).
- 360px: landing and full reading flow usable, no horizontal scrollbar.
- Reduced motion: static, fully readable, reading flow works end-to-end.
- No hydration warnings, zero console errors.
