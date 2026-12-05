# Ticket MB1 — mobile dock, header, floating CTA, footer (mobile)

Read `MB-common.md` first.
**You own:** `src/components/shared/site-header.tsx`, `src/components/shared/site-header/**`,
`src/components/shared/mobile-dock/**` (new), `src/components/landing/floating-cta.tsx`,
`src/components/shared/site-footer.tsx`, `src/components/shared/site-footer/**`.

## 1. Mobile dock (new, < md only)
A liquid-glass **bottom tab bar** like an app, rendered from `SiteHeader` (so every page gets it without touching pages):
- fixed bottom, `inset-x-3`, `bottom: calc(12px + env(safe-area-inset-bottom))`, rounded-full pill, same glass recipe as
  the header (`glass.module.css`: night-900 tint, `blur(22px) saturate(180%)`, hairline border, inner highlight).
- 4 items = live `services` (tarot `/reading`, siamsi `/siamsi`, daily `/daily`, colors `/colors`) with Lucide icons
  matching `services[].icon` (cards→`Layers`/`WalletCards`, sticks→`Sparkles` or a small custom SVG, sun→`Sun`,
  palette→`Palette`) + short label (`services[].label`), 44px+ targets, `aria-current="page"` on the active route.
- Active item: a candy-400 → violet glow "blob" behind the icon that **slides** between items with motion `layoutId`
  (spring), and a tiny 4-point sparkle that pops (scale 0→1.2→1) on the newly active icon. Press: scale 0.92 spring.
  Optional `navigator.vibrate?.(8)` on tap.
- Hide-on-scroll-down / show-on-scroll-up (translateY), always shown near page top and bottom. Reduced motion: no
  slide/pop, still visible.
- Add bottom padding so page content and the footer never sit under it: put a `<div aria-hidden className="h-[88px] md:hidden" />`
  spacer at the end of the footer (you own the footer) — the dock overlays only the spacer at page end.
- Home `/` counts as no active item.

## 2. Header on mobile
- Keep the glass pill + wordmark. Since the dock gives navigation, on < md drop the hamburger menu **or** keep it only
  for the "about" links — your call, but the header must not show two CTAs. Keep "เริ่มเปิดไพ่" in the header on mobile
  only if the floating CTA is gone (see 3). Desktop header unchanged.
- Add a subtle scroll progress hairline (candy→violet gradient, scaleX from `useScroll().scrollYProgress`) along the
  bottom inner edge of the header pill on all widths (reduced motion: hidden).

## 3. Floating CTA
On < md the dock replaces it: render nothing below md (CSS `hidden md:block` is fine). Desktop behaviour unchanged.

## 4. Footer on mobile
- Link columns side by side in a 2-col grid on mobile (services | Twinkle), compact 44px rows.
- Tagline + disclaimer first, back-to-top as a round icon button aligned right of the tagline on mobile.
- Keep wordmark, meteors, sparkles; spacer for the dock (see 1). Desktop unchanged.
