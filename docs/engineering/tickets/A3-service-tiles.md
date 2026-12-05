# Ticket A3 — services as compact tiles + "coming soon" (M wave)

User feedback (2026-12-05, reference screenshot of another site — take the *pattern* only, never its colours/art/copy):
services should read as a **grid of compact tiles**: round icon badge left, bold title + one-line subtitle, a chevron
right; services not built yet appear as a **locked "coming soon" tile**.

Read `docs/engineering/PLAN.md`, `DESIGN.md`, `docs/engineering/MOTION.md` (V1, N2), `src/content/site.ts` →
`services` (new fields `status`, `icon`, `subtitle`; new entries with `status: "soon"`), `servicesSoon`,
`servicesSection`; current `src/components/landing/services.tsx` + `services/**`, `src/components/shared/site-header.tsx`.

**You own:** `src/components/landing/services.tsx`, `src/components/landing/services/**`, `src/components/shared/site-header.tsx`.

## Tiles (landing `#services`)
- Keep the section header (eyebrow/h2/body) and the scrubbed reveal (V1) — apply it per tile with a small stagger.
- Grid: 1 col < 480px, 2 cols ≥ 480px (max-w-4xl, gap-3 md:gap-4). Map over `services` (no hard-coding).
- **Live tile** = one `Link` to `href`: `rounded-3xl border border-night-700 bg-night-900/80 p-3 md:p-4`, flex row:
  - Icon badge 52–64px circle: `bg-candy-400` with night-950 Lucide icon (map `icon`: cards → `GalleryHorizontalEnd`
    or `Layers`, sticks → `Wand` / your pick that reads as sticks, sun → `Sun`, palette → `Palette`), soft candy glow.
  - Title (`font-display`, text-lg md:text-xl, bone-50), subtitle (sm, bone-300), both `min-w-0` + truncate/clamp safe at 360px.
  - Chevron (`ChevronRight`) in violet-300 on the right.
  - Hover/focus-visible: border candy-400/60, lift `-translate-y-0.5`, badge wiggle (tarot: tiny rotate; siamsi: shake keyframe);
    reduced motion: colour change only.
- **Soon tile** = non-interactive `div` (`aria-disabled="true"`, not focusable): same layout but badge night-700 with
  violet-300 icon, text muted (opacity ~0.55), and a centered overlay pill `servicesSoon` (night-950/85, bone-50,
  `font-display`, rounded-2xl) on top — the screenshot pattern. Include `servicesSoon` in the accessible name/text so
  screen readers hear "<title> เร็ว ๆ นี้".
- Drop the big-art cards (tarot fan / cylinder) from this section; `SiamsiCylinderArt` and `CardBack` are no longer needed here.

## Header
- Desktop links and the mobile menu list **only `status === "live"`** services (soon ones must not link to 404s).

## Checks
`npx tsc --noEmit`, `npx eslint src/components/landing/services.tsx src/components/landing/services src/components/shared/site-header.tsx`.
Report per PLAN. Do not run any git command that changes state.
