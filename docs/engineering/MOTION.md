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
| H2 | **Hero: pinned deck fan + flip** | Pin: wrapper `h-[300svh]`, inner `sticky top-0 h-svh`. A stack of 7 `CardBack`s centred below the title. Progress 0→0.315: cards fan into an arc (card i: `rotate (i-3)*12°`, `x (i-3)*min(9vw,120px)`, `y abs(i-3)*18px`, transform-origin bottom centre). 0.315→0.49: middle card lifts `y -40px`, `scale 1.15`, then does a scrubbed 3D flip (`rotateY 180→0` on the face) revealing The Star (`major-17`); the other six dim to `opacity .35`. Title block 0.14→0.42: `y 0→-80px`, `opacity 1→0`, `blur 0→6px`. Background star layer parallax `y 0→120px`. Next section overlaps with `relative z-10 -mt-[100svh]` so it slides up over the pinned hero and covers it completely before the hero unpins (user request 2026-12-05); all hero keyframes finish by progress ≈0.5, before the cover starts (same media condition). Fallback: static fan (final arc, middle card face-up). |
| H3 | **Mouse tilt** | Pointer devices only: the fanned deck tilts `rotateX/rotateY ±6°` toward the cursor via `useMotionValue` + `useSpring`. Off for touch / reduced. |
| N1 | **Header** | Transparent over hero → `night-950/80` + blur after 24px. Hide on scroll down / show on scroll up after 1 viewport (`y -100%↔0`, 0.3s). |
| S1 | **Steps: pinned stepper + line draw** | Pin (same media condition): wrapper `h-[260svh]`, sticky inner. Left: eyebrow, h2, big gothic numeral "01" that swaps by index (index derived via `useMotionValueEvent`, setState **only on index change**). Right: 3 step panels stacked; active `scale 1 / opacity 1`, past `scale .94 / opacity .3 / y -24px`, upcoming below hidden. Vertical candy progress line `scaleY 0→1`. Each step has a small decorative SVG (moon / shuffled cards / sparkle) that draws in with `pathLength`. Fallback: vertical list with line draw scrubbed on `["start 75%","end 55%"]`. |
| K1 | **Ask teaser: word reveal + typing bubble** | Title words `opacity .15→1` scrubbed (`["start 80%","end 50%"]`). A chat bubble panel shows a sample Q (static, from copy) and a "typing…" three-dot loop, then the bubble clip-path reveals `inset(0 100% 0 0)→inset(0)` scrubbed. |
| D1 | **Deck marquee scrub** | Two rows of small card faces (use ~14 cards each from `CARDS`, `sizes="96px"`), CSS marquee in opposite directions + scrubbed extra `x ±120px` from section progress. Each card `rotate` alternates ±4°. Pause on hover. `aria-hidden` (decorative), names not needed. |
| C1 | **CTA: pill → panel morph** | Panel bg grows from a pill: `clip-path: inset(calc((1-p)*14%) calc((1-p)*22%) round calc(999px*(1-p) + 32px*p))`, offset `["start end","start 30%"]`. A crescent moon rises `y 60→0` behind the title. |
| F1 | **Footer (static)** | Plain footer in normal flow — **not sticky, no reveal** (user decision 2026-12-05). Small wordmark link, disclaimer, RWS credit. |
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

## เซียมซี scenes (ticket S) — `/siamsi`

Feel: a real temple ritual, gothic-cute. The cylinder has weight; sticks rattle individually; one stick
*earns* its way out. Physics via springs, never linear tweens. Everything driven by motion values / refs —
no React state per animation frame.

| # | Scene | Mechanics |
|---|---|---|
| X1 | **Intro** | Eyebrow / h1 `siamsi.intro.title` / subtitle rise (same mask technique as landing H1, CSS keyframes, SSR-readable). Cylinder floats in (`y 40→0`, 0.8s ease-expo) and idles with a slow sway (`rotate ±1.5°`, 4s). Soft candy glow pool under it breathes. |
| X2 | **Shake (hold)** | Press-and-hold on the cylinder (pointer, plus Space/Enter held when focused). While held: cylinder pivots from its base with a damped oscillation (`rotate` ±10–14°, ~7 Hz, small `x ±6px`, `y` bob), each of ~14 visible sticks jitters with its own phase (`y` −2…−14px, `rotate ±3°`) — staggered so they *rattle*, not move as one block. Accumulate shake energy (time held × intensity). Release before the threshold → cylinder springs back to rest (`stiffness 300, damping 14` → a few wobbles). Drag left/right on the cylinder also adds energy (`x` follows pointer with rubber-banding). |
| X3 | **Phone shake** | On touch devices show `siamsi.shake.enableMotion` button; on iOS call `DeviceMotionEvent.requestPermission()` from that tap. Acceleration magnitude above a threshold adds energy and drives the same oscillation. Never required — hold always works. |
| X4 | **Stick rises & falls** | When energy ≥ threshold (~1.6s of solid shaking): the chosen stick slides up out of the cylinder (`y` −0 → −60% of its length, 0.5s), the cylinder settles, then the stick tips over and falls to the "floor" in front (`rotate` to ~78°, `x`, `y` with gravity-like spring, one small bounce), number painted on it becomes readable. `aria-live` announces `siamsi.shake.fell(n)`. |
| X5 | **Slip unrolls** | Tap the fallen stick (or button `siamsi.shake.open`): a paper slip (bone-50 paper texture via CSS gradients, thin violet-300 border, candy seal) emerges and **unrolls** top→bottom (`clip-path: inset(0 0 100% 0) → inset(0)`, 0.9s ease-expo) while a rolled "cylinder" edge travels down (`y`). Then the level stamp lands (`scale 1.6→1`, `rotate -18°→-8°`, `opacity 0→1`, spring) with level colour (excellent/good = candy, fair = violet-300, caution = blood-400). Verse lines reveal one by one (0.12s stagger). |
| X6 | **Result topics** | Topic rows (`siamsi.topics`) as small panels stagger in on view; advice panel last with a sparkle. Buttons `again` (re-shake: slip rolls back up, stick flies back into the cylinder) and `toTarot` (→ `/reading`). |

Reduced motion: no oscillation/fall/unroll animations — the hold still works but completes instantly on press
(or use `siamsi.shake.quick`), the slip appears with a 0.2s fade. Mobile: everything fits 360px, the cylinder
is ~55vw tall-max, no horizontal overflow; drag-to-shake must not scroll the page (`touch-action: none` on the
cylinder only).

## Services section (ticket A2)

| # | Scene | Mechanics |
|---|---|---|
| V1 | **Services cards** | Section after Steps. Eyebrow/h2/body from `servicesSection`, then one large card per item in `services` (tarot: mini fan of 3 `CardBack`s; siamsi: small cylinder-with-sticks SVG — import the presentational `SiamsiCylinderArt` from `@/components/siamsi/cylinder-art` (ticket S) if it exists, otherwise a simple inline SVG placeholder in your own folder). Cards rise with `y 60→0` + `rotateX 14°→0` (perspective parent) scrubbed on `["start 85%","start 45%"]`; hover: lift `y -6`, art wiggles (tarot fan spreads ±6°, sticks jiggle). Whole card is the link. |
| N2 | **Header services nav** | Header gets service links from `services` (desktop: inline links between wordmark and CTA, active route underlined in candy; mobile <768px: a `nav.menu` button opening a small dropdown panel). Keep N1 hide/show behaviour. |

## Landing v2 — photo-led sections (supersedes H1–H3 hero fan and S1 steps; user 2026-12-05)

User: "sections like ellisbespoke, the project should have photos; the hero confuses people into thinking they
open cards right there". Technique reference (read-only, borrow mechanics only — never its colours/fonts/copy/layout
proportions): `~/ellisbespoke/src/components/sections/{hero,recommended,experience,about,store}/` and its
`docs/engineering/MOTION.md` E1, E3, E5, E6, E7, E8. Photos: `src/content/photos.ts` (`photos[key]`), always via
`next/image` with real `sizes`, dark gradient scrims so text stays ≥ 4.5:1, tokens only.

Pin media condition everywhere (pin + any overlap): `[@media(min-width:1024px)_and_(min-height:700px)]`, reduced
motion → static final state, markup never branches on `useReducedMotion()`.

| # | Scene | Ticket | Mechanics |
|---|---|---|---|
| L1 | **Hero curtain** | H2 | Wrapper `h-[180svh]` (pinned condition only; otherwise `h-svh`), inner `sticky top-0 h-svh overflow-hidden`. Photo `heroTarotCandle` starts `clip-path: inset(10% 14% round 28px)` + `scale 1.15` and opens to `inset(0 round 0)` + `scale 1` over progress 0→0.5; scrim (night-950 gradient bottom + left, candy-400/10 glow) deepens slightly. Copy block (eyebrow, the page's only h1 with masked line rise on load, subtitle, two CTA pills `ctaTarot` → `/reading` primary, `ctaSiamsi` → `/siamsi` secondary) is visible from first paint (CSS keyframes, SSR readable) and drifts `y 0→-60px`, `opacity 1→0` over 0.55→0.95. Scroll hint chevron fades out by 0.1. **No cards or card-like objects in the hero.** Mobile/short: photo full-bleed static, copy at bottom over scrim. |
| L2 | **Services rail** | V2 | Pinned condition: wrapper ≈ `250svh`, inner sticky `h-svh`; left column (eyebrow/h2/body + live count) fixed, right track of tall photo cards (`aspect-[3/4]`, `rounded-3xl`, photo `services[i].photo`, scrim, icon badge, title/subtitle bottom, chevron) scrubbed `x 0 → -(track - viewport)`. Each card image counter-parallax `x 4%→-4%`. Soon cards: photo grayscale + darker scrim + centred `servicesSoon` label, non-interactive. Else: horizontal snap scroller (`overflow-x-auto snap-x`, positioned ancestor) with the same cards ~78vw wide. |
| L3 | **Experience sticky stack** | E2 | `#how`. lg pinned: two columns. Left sticky: eyebrow, h2, counter `experience.counter(n,4)`, list of 4 titles (active bone-50 + candy bar, others bone-300/50) and active body. Right: 4 tall photos (`items[i].photo`), each `sticky top-[12svh]` stacking over the previous with `scale 0.92→1`, `rounded-3xl`, previous dims (`brightness` via an overlay div, not filter on a 3D ancestor). Active index from scroll progress. CTA `experience.cta` → `/reading` under the list. Mobile: simple vertical list photo + text per step, rise on view. |
| L4 | **About Misa** | M2 | Giant `about.wordmark` (font-gothic, outlined candy stroke via `-webkit-text-stroke`, aria-hidden) slides `x 8%→-8%` across the section pass. Left: eyebrow/h2 + body paragraphs with **word-by-word opacity reveal** (0.15→1 scrubbed, `["start 80%","end 50%"]`). Right: collage of the 3 `about.photos` (one tall + two small offset), each clip-path reveal `inset(100% 0 0 0)→inset(0)` + inner parallax `y ±40px`. |
| L5 | **Values band** | M2 | night-900 band with a thin candy top hairline that draws `scaleX 0→1`; 3 columns stagger in (`y 40→0`, opacity, 0.12s), each with our own small inline SVG icon (moon / ribbon heart / key-sparkle) `scale .8→1, rotate -6°→0`. |
| L6 | **Siamsi pill → full-bleed** | P2 | `#siamsi`. Photo panel `siamsiFeature.photo` grows from a pill: `clip-path: inset(calc((1-p)*22%) calc((1-p)*26%) round calc((1-p)*999px + p*24px))`, offset `["start end","start 20%"]`, image `scale 1.2→1`. Copy (eyebrow/h2/body/CTA → `/siamsi`) centred over scrim, rises in after p > 0.6. Smoke feel: 2 blurred candy/violet radial blobs drifting slowly (CSS). Reduced: final state. |

## Landing v3 — no photos (supersedes the photo parts of Landing v2; user 2026-12-05)

User: "remove the photos, they don't fit the content". Keep every v2 scene's **mechanics** (L1–L6) but replace each
photo with on-brand art: RWS card faces (`getCard(id).image` via `next/image`), `CardBack`
(`@/components/tarot/card-back`), `SiamsiCylinderArt` (`@/components/siamsi/cylinder-art`), `WitchAvatar`/`ChatBubble`
look (`@/components/reading/ask/chat-bubble`, read-only), and our own inline SVG motifs (crescent moon with bow,
4-point sparkle, small bat, ribbon). Panels: night-800/900 with violet/candy radial glows (`bg-moon-glow`) instead of
photo scrims. No stock photos, no `public/img`.

| # | Change |
|---|---|
| L1 hero | Visual = a large original SVG **crescent moon with a ribbon bow** + sparkles + glow halo, centred behind/right of the copy. Curtain mechanic becomes: a moon-glow disc (`clip-path: circle(18% at 70% 45%) → circle(150%)`) opens over a night-800→night-950 radial field while the moon scales `1→1.25` and drifts; sparkles parallax at 3 depths. Still **no cards / card-shaped objects** in the hero. Copy + 2 CTA buttons unchanged. |
| L2 services rail | Card visual per `services[i].key`: tarot → fan of 3 RWS faces (major-17, major-19, major-02) slightly rotated; siamsi → `SiamsiCylinderArt`; daily → our SVG sun+moon; colors → 7 round colour swatches (token colours) arranged in an arc. Art sits on a night-800 panel with a radial candy/violet glow; counter-parallax applies to the art group. Soon cards: art desaturated (`opacity .45`), overlay label. |
| L3 experience | Right column "photos" become 4 tall art panels (same sticky stack): `question` → a mini chat composer with a typed question bubble (`ask.suggestions.love[0]`) + witch avatar; `shuffle` → a stack of 5 `CardBack`s fanned; `reveal` → one RWS face (major-17) half-flipped next to a `CardBack`; `answer` → witch bubble with 3 typing dots + a short line from `ask.greeting` style. All decorative (`aria-hidden`). |
| L4 about | Collage = the 3 RWS faces from `about.cards` (one tall, two smaller, slight rotations, clip reveal + parallax as before). |
| L6 siamsi feature | The pill→full-bleed panel is a night-800 field with candy/violet smoke blobs; `SiamsiCylinderArt` (≈ 40svh tall) centred above the copy, with 3 sticks rising/jiggling via CSS when the panel is fully open. |

## L1 v4 — hero "card sphere" (supersedes L1 v3 moon; user 2026-12-05)

Reference pattern (look only, never copy assets/colours): topfolio "Hanoi" demo — a 3D field of many tiles drifting
around the camera behind a huge centred headline. Ours: **tarot cards on the inside of a slowly turning 3D sphere**.

- Scene: `sticky top-0 h-svh overflow-hidden` inside the existing pinned wrapper (keep the current pin media condition
  and wrapper heights). Container `perspective: 900px` (CSS var, smaller on mobile). A `.sphere` (`transform-style:
  preserve-3d`) holds ~36 cards (desktop) / ~20 (mobile: hide extras with CSS, same markup): mostly RWS faces
  (`CARDS` from `@/content/cards`, pick a fixed, deterministic set — no `Math.random` at render, SSR must match) plus
  ~6 `CardBack`s. Card i placed with `rotateY(θi) rotateX(φi) translateZ(-R)` (cards face the camera from the sphere's
  inner surface; rows at φ ≈ -28°, -10°, 8°, 26°, θ spread with an offset per row so it reads as a scattered wall,
  small per-card `rotateZ` ±6° jitter). Card width ≈ clamp(72px, 7.5vw, 128px), `rounded-[8px]`, aspect 480/820,
  `next/image` `sizes="128px"`, `alt=""`, `loading` lazy except the ~8 nearest.
- Motion: sphere idles with a continuous CSS `rotateY` (≈ 90s per turn, linear, infinite) on an inner element; an outer
  element adds scroll-driven `rotateX 0→12°`, `scale 1→1.25`, and the copy drifts/fades out as in L1 (0.55→0.95).
  Subtle pointer parallax on desktop (fine pointer only): outer `rotateY ±4°`, `rotateX ±3°` following the cursor via a
  motion value with spring — **cards are never interactive**: `pointer-events: none`, `aria-hidden`, no hover states,
  no drag, no "drag to rotate" hint.
- Readability: a scrim layer ABOVE the sphere (sibling, not an ancestor — no filter/opacity on 3D ancestors):
  radial night-950 vignette strongest behind the headline + bottom fade into the next section; far cards naturally
  darker via a per-card overlay `::after` with `opacity` from depth (precomputed per card, not filter).
- Copy: centred — eyebrow, huge h1 (font-display, `text-candy-gradient`, clamp(3rem, 9vw, 8rem)), subtitle, the two CTA
  buttons (primary `ctaTarot`, secondary `ctaSiamsi`), scroll hint at the bottom. Line-rise on load as now.
- Reduced motion: no idle rotation, no pointer parallax, static sphere. Short screens / mobile: same sphere (static
  pin off), copy centred; 360px no overflow (scene `overflow: hidden`).
- Performance: `will-change: transform` only on the rotating element; `backface-visibility: hidden` on cards; pause the
  idle animation when the hero is off-screen (IntersectionObserver toggles `animation-play-state`).

## Header G — liquid glass (supersedes N1 visual; behaviour kept; user 2026-12-05)

Floating bar, not full-width: `fixed top-3 inset-x-3 md:top-4`, centred `max-w-5xl`, `rounded-full` (mobile `rounded-2xl`
when menu open). Glass: `backdrop-filter: blur(18px) saturate(170%)` + `bg-night-900/35`, 1px border `bone-50/12`,
inner top highlight (`inset 0 1px 0 bone-50/18`), soft inner bottom shade, faint candy→violet sheen gradient overlay
(pseudo-element, 8% opacity) and an outer shadow `night-950/50`. **Liquid** feel: Chromium supports
`backdrop-filter: url(#svg-filter)` — add an inline SVG filter (`feTurbulence` low frequency + `feDisplacementMap`
scale ≈ 6–10) applied via `@supports` only where it renders, falling back to blur-only; plus a pointer-follow specular
highlight (radial bone-50/10 at the cursor x inside the bar, fine pointer only). On scroll past 24px the bar slightly
shrinks (`py` 10→6px, scale .985) and gets a bit more opaque; hide-on-scroll-down/show-on-up stays. Active nav link =
glass "pill" (`bg-bone-50/10`) that slides between links with Motion `layoutId`. Mobile menu = a glass panel dropping
from the bar (same material). Reduced motion: no slide/shrink animation, no specular follow.

## Reveal rule — blur-in (user 2026-12-05)

Every "fade in + rise" reveal (whileInView / scroll-scrubbed / step enter / stagger items) also **un-blurs**:
`filter: blur(10px) → blur(0)` together with `opacity 0→1` and `y 16–40px → 0` (same duration/ease, blur finishes with
opacity). Stagger children blur individually. Reduced motion: no blur, no movement.
**Never** put the blur on an element that is (or contains) a preserve-3d scene — tarot flips, the hero card sphere,
`TarotCard`, `CardBack` stacks in 3D — Chrome flattens 3D under `filter`. For those, blur a sibling text block only,
or reveal with opacity/transform alone. After the animation ends the element must have **no** `filter` left
(`filter: none`, not `blur(0px)`) so it doesn't create a stacking context/flatten anything later.

## Footer, cursor, scroll (lead, 2026-12-05)
- Footer (F3): hairline draw, twinkling sparkles, wordmark shimmer, plus 4 shooting stars (`.meteor`, CSS only, 9–14s cycles, staggered). All off under reduced motion.
- Cursor: four-point star `public/cursor/star.svg` (hotspot 14 14), pink `star-hover.svg` on interactive elements; fine pointers only (rules at the end of `globals.css`). `CursorTrail` drops ≤14 tiny twinkles; off for touch and reduced motion.
- Scroll: Lenis everywhere; programmatic smooth scrolls go through `smoothScrollTo()` from `shared/smooth-scroll.tsx` (never native `behavior: "smooth"`, which fights Lenis).

## Mobile wave MB (2026-12-05)
Brief: `tickets/MB-common.md`. Thai headings: `<Phrase>` (`shared/phrase.tsx`) + `​` break markers in copy;
`h1–h3 { text-wrap: balance }`. Mobile dock (MB1) replaces the floating CTA below md. Playful touches must be
scroll-driven or press-driven, transform/opacity only, and static under reduced motion. Desktop unchanged.

## Service tile art (landing services rail)

- Art is SVG (`src/components/landing/services/service-art.tsx`); keyframes live in `services.module.css`. All loops are `prefers-reduced-motion: no-preference` only.
- Siamsi: 3.2s loop — cylinder (`.rock`, pivot at its base) swings with a decaying amplitude, sticks (`.rattle`) bounce inside, then the lucky stick (`.lucky`) rises 30 units and sinks back; ~40% of the loop is rest.
- Daily: sun rays spin 24s, orbit ring 40s, moon bobs 4.8s, two sparkles twinkle out of phase.
- Colours: swatches hop in a left-to-right wave (0.12s stagger), arc dashes flow.
- Daily and colours tiles have a colour wash + a large faint line-art watermark (zodiac wheel / lotus, `ServiceBackdrop`) bleeding off the top-left, rotating 120s.
