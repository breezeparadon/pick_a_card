import Image from "next/image";
import { photos } from "@/content/photos";
import { landing } from "@/content/site";
import { ExperienceStack } from "./experience/experience-stack";
import { ReadingLink } from "./reading-link";

export function Experience() {
  const { eyebrow, title, items, cta } = landing.experience;

  return (
    <section id="how" aria-labelledby="how-title" className="relative scroll-mt-20 bg-night-900">
      <ExperienceStack
        heading={
          <>
            <p className="mb-3 text-sm font-semibold text-violet-300">{eyebrow}</p>
            <h2 id="how-title" className="font-display text-3xl leading-tight text-bone-50 md:text-5xl">
              {title}
            </h2>
          </>
        }
        frames={items.map(({ title, body, photo }) => ({
          title,
          body,
          image: (
            <Image
              src={photos[photo].src}
              alt={photos[photo].alt}
              fill
              sizes="(min-width: 1024px) and (min-height: 700px) and (prefers-reduced-motion: no-preference) and (scripting: enabled) min(53svh, calc((100vw - 128px) / 2), 512px), (min-width: 768px) 640px, min(640px, calc(100vw - 40px))"
              className="object-cover"
            />
          ),
        }))}
        cta={<ReadingLink>{cta}</ReadingLink>}
      />
    </section>
  );
}
