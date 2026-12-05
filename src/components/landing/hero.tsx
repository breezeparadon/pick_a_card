import { ChevronDown } from "lucide-react";
import Link from "next/link";
import { Phrase } from "@/components/shared/phrase";
import { landing } from "@/content/site";
import { CardSphere } from "./hero/card-sphere";
import { HeroScene } from "./hero/hero-scene";
import styles from "./hero/hero.module.css";
import { focusRing, ReadingLink } from "./reading-link";

export function Hero() {
  const { eyebrow, title, subtitle, ctaTarot, ctaSiamsi, scrollHint } = landing.hero;

  return (
    <section aria-labelledby="hero-title" className="bg-night-950">
      <HeroScene
        cards={<CardSphere />}
        hint={
          <p className="flex flex-col items-center gap-1 text-xs text-bone-50">
            {scrollHint}
            <ChevronDown className="size-4" />
          </p>
        }
      >
        <div className="mx-auto">
          <p className="mb-3 text-sm font-semibold text-violet-300"><Phrase text={eyebrow} /></p>
          <h1 id="hero-title" className="font-display text-[clamp(2.5rem,11vw,5rem)] leading-tight md:text-[clamp(3rem,9vw,8rem)]">
            {title.split(" ").map((line, index) => (
              <span key={line} className="block overflow-hidden">
                <span className={`inline-block text-candy-gradient ${styles.titleLine}`} style={{ animationDelay: `${index * 80}ms` }}>
                  <Phrase text={line} />
                </span>{" "}
              </span>
            ))}
          </h1>
          <p className="mx-auto mt-4 max-w-lg leading-relaxed text-bone-50 md:text-lg">{subtitle}</p>
          <div className={`mx-auto mt-6 flex max-sm:max-w-xs max-sm:flex-col flex-wrap justify-center gap-3 ${styles.actions}`}>
            <ReadingLink>{ctaTarot}</ReadingLink>
            <Link
              href="/siamsi"
              className={`inline-flex min-h-12 items-center rounded-full border border-violet-300 bg-night-950/80 px-6 py-3 font-semibold text-bone-50 hover:bg-night-800 ${focusRing}`}
            >
              {ctaSiamsi}
            </Link>
          </div>
        </div>
      </HeroScene>
    </section>
  );
}
