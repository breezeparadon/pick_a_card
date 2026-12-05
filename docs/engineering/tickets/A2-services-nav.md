# Ticket A2 — landing services section + header services nav (W3, scenes V1, N2)

Read `docs/engineering/PLAN.md` (rules), `DESIGN.md`, `docs/engineering/MOTION.md` (Engine, Fallbacks, **V1, N2**, and N1
for existing header behaviour), `src/content/site.ts` → `nav`, `services`, `servicesSection`,
`src/app/page.tsx` (lead: `<Services />` sits right after `<Steps />` inside `main#top`), existing landing sections for
style/technique (`src/components/landing/steps.tsx`, `ask-teaser.tsx`, `reading-link.tsx` → `focusRing`).

**You own:** `src/components/landing/services.tsx` (replace stub, keep `export function Services()`),
`src/components/landing/services/**` (helpers), `src/components/shared/site-header.tsx`.
Read-only imports: `CardBack` from `@/components/tarot/card-back`, `SiamsiCylinderArt` from
`@/components/siamsi/cylinder-art` (contract: `{ className?: string; sticks?: number }`; currently a stub, ticket S draws it).

## V1 — Services section
- `<section id="services">`, `max-w-6xl`, eyebrow / h2 / body from `servicesSection`.
- Map over `services` (do not hard-code two): a big card per service (`rounded-3xl`, night-900/80 panel, night-700 border),
  art on top (tarot: fan of 3 `CardBack` ≈ 72–96px wide rotated −10/0/10°; siamsi: `SiamsiCylinderArt` ~ 160px tall),
  then `title` (font-display), `body`, and a pill CTA look with `cta` + arrow icon. The whole card is one `Link` to `href`
  (no nested interactive elements). Grid: 1 col mobile, 2 cols md+. If `services.length` is odd, the last card spans.
- Motion: scrubbed reveal per MOTION V1 (`useScroll` target = card, `["start 85%","start 45%"]`), perspective parent,
  reduced motion → final values. Hover/focus-visible: lift, tarot fan spreads, sticks jiggle (CSS keyframes ok).
- The section sits after Steps, which overlaps the hero; don't add negative margins. Background transparent so the
  page's Starfield shows; no seams.

## N2 — Header services nav
- Keep current wordmark, `nav.start` pill, hide/show and `solid` logic.
- Desktop (md+): inline links for each `services` item between wordmark and pill; active when `pathname === href`
  (candy underline + `aria-current="page"`), others bone-300 → bone-50 hover. Min touch height 44px.
- Mobile (<md): a `nav.menu` button (Lucide `Menu` / `X`, `aria-expanded`, `aria-controls`) opening a small panel under
  the header listing `services` links + `nav.home`; closes on link click, Escape, outside click and route change.
  The `nav.start` pill stays visible on mobile; make sure wordmark + menu + pill fit at 360px (shrink pill text/padding).
- Header must keep working on `/`, `/reading`, `/siamsi`.

## Checks
`npx tsc --noEmit`, `npx eslint src/components/landing/services.tsx src/components/landing/services src/components/shared/site-header.tsx`.
Report per PLAN. Do not run any git command that changes state.
