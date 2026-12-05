import { AskTeaser } from "@/components/landing/ask-teaser";
import { Cta } from "@/components/landing/cta";
import { DeckMarquee } from "@/components/landing/deck-marquee";
import { FloatingCta } from "@/components/landing/floating-cta";
import { Hero } from "@/components/landing/hero";
import { Steps } from "@/components/landing/steps";
import { SiteFooter } from "@/components/shared/site-footer";
import { SiteHeader } from "@/components/shared/site-header";
import { Starfield } from "@/components/tarot/starfield";

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main id="top" className="relative z-10 overflow-x-clip bg-night-950">
        <Starfield />
        <Hero />
        <Steps />
        <AskTeaser />
        <DeckMarquee />
        <Cta />
      </main>
      <SiteFooter />
      <FloatingCta />
    </>
  );
}
