import { ChevronDown } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { photos } from "@/content/photos";
import { landing } from "@/content/site";
import { HeroScene } from "./hero/hero-scene";
import styles from "./hero/hero.module.css";
import { focusRing, ReadingLink } from "./reading-link";

export function Hero() {
  const { eyebrow, title, subtitle, ctaTarot, ctaSiamsi, scrollHint } = landing.hero;
  const photo = photos.heroTarotCandle;

  return (
    <section aria-labelledby="hero-title" className="bg-night-950">
      <HeroScene
        photo={<Image src={photo.src} alt={photo.alt} fill preload sizes="100vw" className="object-cover" />}
        hint={
          <p className="flex flex-col items-center gap-1 text-xs text-bone-50">
            {scrollHint}
            <ChevronDown className="size-4" />
          </p>
        }
      >
        <div className="max-w-xl">
          <p className="mb-3 text-sm font-semibold text-violet-300">{eyebrow}</p>
          <h1 id="hero-title" className="font-display text-5xl leading-tight md:text-7xl">
            {title.split(" ").map((line, index) => (
              <span key={line} className="block overflow-hidden">
                <span className={`inline-block text-candy-gradient ${styles.titleLine}`} style={{ animationDelay: `${index * 80}ms` }}>
                  {line}
                </span>{" "}
              </span>
            ))}
          </h1>
          <p className="mt-4 max-w-lg leading-relaxed text-bone-50 md:text-lg">{subtitle}</p>
          <div className="mt-6 flex flex-wrap gap-3">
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
