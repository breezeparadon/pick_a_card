# Mobile wave MB — shared brief (read before your MB ticket)

User (2026-12-05): "responsive mobile ยังไม่สวย ขาดลูกเล่น" — mobile looks plain and lacks playful touches.
Lead audit at 390×844 and 360×740 found:
1. Thai headings break mid-word ("ดวงวันนี้ของ / คุณ"). Fix: wrap every heading/display line you render in
   `<Phrase text={...} />` from `@/components/shared/phrase` (keeps phrases whole; breaks only at spaces or `​`
   markers the lead put in `src/content/site.ts`). `h1–h3` already get `text-wrap: balance` from globals.
   Mobile display sizes must let the longest phrase fit at 360px (use `clamp()`/responsive steps; no overflow).
2. The floating "เริ่มเปิดไพ่" pill covers content and duplicates the header button.
3. Hero: 3D card sphere is pushed off-screen on mobile → top half is empty.
4. Services rail: native grey scrollbar visible, one tile at a time, no swipe affordance.
5. Experience ("สี่ขั้น"): four very tall boxes, mostly empty art space.
6. Footer: one long column of links.
7. /colors weekday tabs squeezed into tiny text.

## "ลูกเล่น" — the mobile flavour we want
Touch-first, app-like, still gothic-cute (DESIGN.md: purple/black/pink, no emoji, Anti-generic rules, 8px card radius
via `rounded-[8px]`, `rounded-lg` is 16px). Every playful effect must be **purposeful and cheap**:
- scroll-driven (motion `useScroll`/`useTransform`) or CSS `animation-timeline: view()` with a static fallback,
  transforms/opacity only, no layout thrash, 60fps on a mid phone;
- tactile press states (`active:scale-[0.97]`, quick spring back), snap scrolling with visible position,
  sparkle/twinkle accents (reuse the 4-point sparkle path used in the footer:
  `M12 0c1.5 8.2 3.8 10.5 12 12-8.2 1.5-10.5 3.8-12 12C10.5 15.8 8.2 13.5 0 12 8.2 10.5 10.5 8.2 12 0Z`);
- `navigator.vibrate?.(8)` is allowed for a press/snap tick on Android (guard it, never on scroll);
- everything off or static under `prefers-reduced-motion: reduce` (MOTION.md Fallbacks).
Chrome 3D gotcha: no `filter`/`opacity`/`clip-path` on preserve-3d ancestors. Blur-in reveal rule (MOTION.md) applies.
Desktop (≥ 768px / `md:`) must look **unchanged** unless your ticket says otherwise.

## QA the lead will do (design for it)
390×844, 360×740, 1440×900, 1366×640, reduced motion; no horizontal overflow; tap targets ≥ 44px;
nothing hidden under the fixed header (top) or the new mobile dock (bottom, ~76px + safe-area).

## Rules
Only edit files your ticket owns. Copy comes from `src/content/site.ts` (lead-owned): if you need a new string, use a
local `const` marked `// TODO(lead): move to site.ts` and list it under "Requests for lead". No new npm packages.
Checks: `npx tsc --noEmit` and `npx eslint <your files>`. Report per PLAN.md.
