import { Phrase } from "@/components/shared/phrase";
import Image from "next/image";
import { getCard } from "@/content/cards";
import { landing } from "@/content/site";
import { AboutScene, CollageCard, RevealCopy } from "./about/about-scene";

const { about } = landing;

export function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="scroll-mt-24 overflow-x-clip px-6 py-16 md:py-24">
      <AboutScene wordmark={about.wordmark}>
        <div className="grid items-center gap-6 md:gap-10 lg:grid-cols-2 lg:gap-16">
          <div className="max-w-xl">
            <p className="mb-3 font-semibold text-candy-200">{about.eyebrow}</p>
            <h2 id="about-title" className="font-display text-[clamp(1.5rem,7vw,1.875rem)] leading-snug text-bone-50 md:text-5xl">
              <Phrase text={about.title} />
            </h2>
            <RevealCopy paragraphs={about.body} />
          </div>

          <div
            aria-hidden="true"
            className="relative isolate grid w-full max-w-md place-items-center justify-self-center md:grid-cols-[2fr_1fr] md:grid-rows-2 md:gap-x-3 md:place-items-stretch"
          >
            <div className="pointer-events-none absolute inset-0 -z-10 bg-moon-glow" />
            {about.cards.map((id, index) => {
              const tall = index === 0;
              return (
                <CollageCard
                  key={id}
                  className={
                    tall
                      ? "md:row-span-2 md:w-full md:self-start"
                      : index === 1
                        ? "md:w-[90%] md:self-start md:justify-self-end"
                        : "md:w-[90%] md:self-end"
                  }
                  index={index}
                  rotation={tall ? "-rotate-3" : index === 1 ? "rotate-6" : "rotate-3"}
                >
                  <Image
                    src={getCard(id).image}
                    alt=""
                    fill
                    sizes={tall
                      ? "(min-width: 768px) 291px, min(calc((100vw - 48px) * 0.4), 179px)"
                      : "(min-width: 768px) 131px, min(calc((100vw - 48px) * 0.4), 179px)"}
                    className="object-contain"
                  />
                </CollageCard>
              );
            })}
          </div>
        </div>
      </AboutScene>
    </section>
  );
}
