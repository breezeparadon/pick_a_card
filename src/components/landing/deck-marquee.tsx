import { Phrase } from "@/components/shared/phrase";
import Image from "next/image";
import { CARDS } from "@/content/cards";
import { landing } from "@/content/site";
import { DeckScene } from "./deck/deck-scene";
import styles from "./deck/deck.module.css";

const featured = CARDS.filter((_, index) => index % 3 === 0 || index === 17 || index === 19);

export function DeckMarquee() {
  return (
    <section id="deck" aria-labelledby="deck-title" className="relative isolate overflow-x-clip border-y border-night-700 bg-night-900 py-20 md:py-28">
      <div className="mx-auto mb-10 max-w-6xl px-5 text-center md:mb-14">
        <p className="mb-3 text-sm font-semibold text-violet-300">{landing.deck.eyebrow}</p>
        <h2 id="deck-title" className="font-display text-[clamp(1.5rem,7vw,1.875rem)] leading-tight md:text-5xl"><Phrase text={landing.deck.title} /></h2>
      </div>
      <DeckScene>
        {[featured.slice(0, 14), featured.slice(14)].map((row, index) => (
          <div key={index} className={`flex w-max ${styles.track} ${index === 1 ? styles.reverse : ""}`}>
            {[0, 1, 2].map((copy) => (
              <div key={copy} className="flex gap-4 pr-4">
                {row.map((card, cardIndex) => (
                  <Image
                    key={card.id}
                    src={card.image}
                    alt=""
                    width={96}
                    height={164}
                    sizes="96px"
                    className={`aspect-[480/820] w-24 rounded-[8px] border border-violet-300/30 object-cover ${cardIndex % 2 === 0 ? "rotate-4" : "-rotate-4"}`}
                  />
                ))}
              </div>
            ))}
          </div>
        ))}
      </DeckScene>
    </section>
  );
}
