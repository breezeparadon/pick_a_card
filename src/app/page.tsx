import { About } from "@/components/landing/about";
import { AskTeaser } from "@/components/landing/ask-teaser";
import { Cta } from "@/components/landing/cta";
import { DeckMarquee } from "@/components/landing/deck-marquee";
import { Experience } from "@/components/landing/experience";
import { FloatingCta } from "@/components/landing/floating-cta";
import { Hero } from "@/components/landing/hero";
import { Services } from "@/components/landing/services";
import { SiamsiFeature } from "@/components/landing/siamsi-feature";
import { Values } from "@/components/landing/values";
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
        <Services />
        <Experience />
        <AskTeaser />
        <About />
        <Values />
        <SiamsiFeature />
        <DeckMarquee />
        <Cta />
      </main>
      <SiteFooter />
      <FloatingCta />
    </>
  );
}
