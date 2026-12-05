# Ticket A — landing page, header, footer (W2, scenes H1–H3, N1, S1, K1, D1, C1, F1, F2)

Read `docs/engineering/PLAN.md` (rules), `DESIGN.md`, `docs/engineering/MOTION.md` (Engine, Fallbacks, Landing scenes),
`src/content/site.ts` (`brand`, `nav`, `landing`, `footer`), `src/content/cards.ts`.
Motion technique references (read-only): `/home/breezedev/ellisbespoke/src/components/sections/` and
`/home/breezedev/portfoliobreeze/src/components/sections/` (pinned scenes, word reveal, line draw, pill→panel, footer reveal).
Use `CardBack` and `TarotCard` from `@/components/tarot/*` (W1, already in the tree) — don't re-implement them.

**You own:** `src/components/shared/{site-header,site-footer}.tsx`, `src/components/landing/**`
(replace stubs `hero, steps, ask-teaser, deck-marquee, cta, floating-cta` — keep export names; client helpers in
`src/components/landing/<section>/`).

- Page composition is fixed in `src/app/page.tsx` (lead): Header, `main#top` (Starfield, Hero, Steps, AskTeaser, DeckMarquee, Cta), Footer, FloatingCta.
- Header: wordmark `brand.wordmark` (`font-gothic`) → `/`; right: pill link `nav.start` → `/reading`. Used on `/reading` too (no hero there → solid from start is fine: detect by a prop-less approach such as scroll position ≥ 0 only; keep it simple).
- Hero = the only `<h1>` (`landing.hero.title`). CTA → `/reading`. `landing.hero.scrollHint` with a small bobbing chevron (lg+ pinned only).
- Section ids: `steps`, `ask`, `deck`, `start` (CTA).
- Pin media condition: `[@media(min-width:1024px)_and_(min-height:700px)]` for every pin **and** every negative-margin overlap. Reduced motion → no pin either (handle with the motion values; markup must not branch — e.g. keep the tall wrapper only under the media query and set progress transforms to final values when reduced).
- Footer: `sticky bottom-0 z-0`, `footer.disclaimer`, `footer.credit`, `footer.madeWith`, giant outlined wordmark (F1).
- Deck marquee: card faces with `next/image`, `sizes="96px"`, decorative (`aria-hidden`, `alt=""`).

## Checks
`npx tsc --noEmit`, `npx eslint src/components/landing src/components/shared`. Report per PLAN.
