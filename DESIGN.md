# DESIGN.md — Twinkle (ไพ่ทาโรต์ · เซียมซี · ดวงรายวัน ใต้แสงดาว)

## Brand idea
Name: **Twinkle** (renamed from "Pick a Card", user 2026-12-05) — a twinkling star; ties to the tagline "ใต้แสงดาว".

**Gothic cute.** A midnight room lit by a pink moon: velvet black-purple, candy-pink glow, lilac
mist, little stars, bats, bows and crescent moons — spooky but *sweet*, never scary or gory.
Tone of voice (Thai first): warm, playful, a little mysterious, never fatalistic. Readings
always end with something the person can do.

**The reader persona is "แม่มดมิสะ" (Misa the witch).** Never mention "AI", models, Gemini or
"the system" anywhere user-facing — copy, alt text, errors, share images, metadata (user rule 2026-12-05).
(Honesty floor: if a user sincerely asks whether Misa is a real person, she must not claim to be human.)

Original look only — **no Sanrio / Kuromi / any licensed character**, no "rabbit-ear jester skull"
mascots. Decorative motifs are our own: crescent moon, 4-point sparkle, small bat, ribbon bow,
tiny skull-with-bow (used sparingly, max one per screen).

## Color tokens (defined in `src/app/globals.css` → Tailwind `@theme`)

| Token | Value | Use |
|---|---|---|
| `night-950` | `#0b0712` | page background |
| `night-900` | `#130c1f` | sections, card back base |
| `night-800` | `#1e1330` | raised surfaces, panels |
| `night-700` | `#2c1c46` | borders on dark, hover surfaces |
| `violet-500` (`--color-hex`) | `#8b5cf6` | primary accent (links, focus ring, progress) |
| `violet-300` | `#c4b0ff` | secondary text on dark, lines |
| `candy-400` | `#ff6fb1` | hot accent: CTAs, glow, selected card |
| `candy-200` | `#ffc2dc` | soft highlights, tags |
| `bone-50` | `#f7f0ff` | main text on dark |
| `bone-300` | `#bfb3d4` | muted text |
| `blood-400` | `#ff5c7a` | errors only |

Gradients: `bg-moon-glow` (radial candy-400 → transparent), `text-candy-gradient`
(candy-200 → candy-400 → violet-300). Dark theme only — there is no light mode.

**Do:** pink for one focal thing per screen; lilac for secondary; lots of near-black space.
**Don't:** new hex values in components, Tailwind default palette (`purple-500`, `pink-400`…),
neon green, pure `#000`/`#fff`.

## Anti-generic rules (user 2026-12-05: "no emoji, the site looks too AI")
- **No emoji anywhere** in UI, copy, share images or metadata. Use our own SVG motifs or Lucide icons, sparingly.
- Avoid the generated-site look: not every heading centred with gradient text; not every element a pill; not every
  panel `rounded-3xl` + glow + blur. Prefer editorial structure — left-aligned grids, hairline rules, small-caps-like
  labels, gothic numerals (`font-gothic`) for step/position numbers, card-frame double borders, generous asymmetric space.
- Gradient text (`text-candy-gradient`) only for the landing hero headline.

## Typography (next/font/google, set in `layout.tsx`)

| Role | Font | Tailwind | Use |
|---|---|---|---|
| Display (Thai + Latin) | **Chonburi** 400 | `font-display` | page/section headings, card names in Thai |
| Gothic accent (Latin only) | **Pirata One** 400 | `font-gothic` | English card names, wordmark "Twinkle", numerals |
| Body (Thai + Latin) | **Mali** 400/500/600 | `font-sans` (default) | everything else |

Scale: h1 `text-5xl md:text-7xl`, h2 `text-3xl md:text-5xl`, body `text-base md:text-lg`,
leading for Thai ≥ 1.6 on body. Never set Thai text in `font-gothic`.

## Layout
- Max width `max-w-6xl` for content; full-bleed backgrounds.
- Radius: panels `rounded-3xl`, pills `rounded-full`, tarot cards `rounded-[8px]` (theme `rounded-lg` is 16px here, user 2026-12-05) (ratio **480:820**, i.e. `aspect-[480/820]`).
- Mobile first: 360px must work with no horizontal overflow; the reading flow is a phone experience first.
- Touch targets ≥ 44px. Focus ring: `ring-2 ring-violet-500 ring-offset-2 ring-offset-night-950`.

## Components
- **Card back** (`card-back.tsx`): our own SVG — night-900 field, thin violet-300 double border,
  central candy crescent moon with a small bow, 4 sparkles, faint star dust; looks good from 64px to 320px wide.
- **Tarot card** (`tarot-card.tsx`): 3D flip (back ↔ front image). Reversed cards show the face rotated 180°.
  Selected / hovered card gets a candy glow (`shadow-[0_0_40px] shadow-candy-400/50`).
- **Buttons**: primary = candy-400 fill, night-950 text, pill; secondary = outline violet-300.
- **Panels**: night-800/80 + `backdrop-blur` + 1px night-700 border.
- **Background**: `starfield.tsx` — static CSS star dust + slow twinkle; a moon-glow blob top-right.

## Imagery
Card faces: Rider–Waite–Smith 1909 scans (public domain), `public/cards/rws/<card-id>.webp`,
sources in `public/cards/rws/SOURCES.json`. The deck folder is swappable (`DECK_PATH` in
`src/lib/config.ts`) so a custom hand-drawn deck can replace it later with the same file names.
No credit line in the UI (user 2026-12-05; scans are public domain). Sources stay in `public/cards/rws/SOURCES.json`.

## Motion
See `docs/engineering/MOTION.md`. Feel: floaty, candle-flicker, cards with weight. Ease
`cubic-bezier(0.16,1,0.3,1)`. Respect reduced motion everywhere.
