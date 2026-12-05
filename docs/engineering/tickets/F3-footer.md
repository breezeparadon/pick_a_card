# Ticket F3 — footer redesign

User (2026-12-05): redesign the footer and remove the card-credit line (`footer.credit` no longer exists).
Read `docs/engineering/PLAN.md`, `DESIGN.md` (incl. **Anti-generic rules**, no emoji), `docs/engineering/MOTION.md`
(Engine, Fallbacks, **Reveal rule — blur-in**), `src/content/site.ts` → `brand`, `footer` (new keys), `services`
(live only for links; `status === "soon"` hidden), current `src/components/shared/site-footer.tsx`.
Used on every page (`/`, `/reading`, `/siamsi`, `/daily`, `/colors`), plain static footer (not sticky — user rule).

**You own:** `src/components/shared/site-footer.tsx` (keep `export function SiteFooter()`), `src/components/shared/site-footer/**`.

## Design — "night sky closing the page"
- Top: a thin hairline that "draws" across (scaleX 0→1 on view) with a few 4-point sparkle SVGs twinkling on it
  (CSS opacity/scale keyframes, staggered; reduced motion: static).
- Main grid (`max-w-6xl`, 12-col on lg): left — `footer.tagline` in `font-display` (text-2xl/3xl, bone-50) + disclaimer
  (sm, bone-300, max-w-sm); middle — two link columns: `servicesLabel` + live `services` links, `aboutLabel` +
  `aboutLinks`; right — "back to top" text button (`backToTop`, arrow-up Lucide) that scrolls to top smoothly (respect
  reduced motion; works with Lenis: use `window.scrollTo` — Lenis intercepts — or the `#top` anchor).
- Bottom: a **huge outlined wordmark** `brand.wordmark` in `font-gothic` spanning the full width
  (clamp ~ 18vw, `-webkit-text-stroke` violet-300/35, transparent fill) with a candy→violet glow masked to the letters
  that slowly shimmers (background-clip text gradient moving; reduced motion: static), partially cropped by the bottom
  edge (overflow hidden) — decorative `aria-hidden`; on hover over the footer the letters "twinkle" (a few sparkle SVGs
  pop near the letters).
- Fine print row above the wordmark: `copyright(year)` (year computed on client after mount, or render the static
  current year from `new Date()` server-side is NOT allowed with cacheComponents — use a client child) + `madeWith` with
  our small star SVG (no emoji).
- Background: night-950 → night-900 gradient with faint star dust (reuse CSS from starfield style if trivial, else simple
  radial dots), top border night-700.
- Links: bone-300 → bone-50 hover, underline offset, focus ring per DESIGN, ≥ 44px tap height on mobile.
- Mobile 360px: single column stack, wordmark still spans width, no horizontal overflow.

## Checks
`npx tsc --noEmit`, `npx eslint src/components/shared/site-footer.tsx src/components/shared/site-footer`.
Report per PLAN. Do not run any git command that changes state.
