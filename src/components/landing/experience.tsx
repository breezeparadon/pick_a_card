import { Phrase } from "@/components/shared/phrase";
import { landing } from "@/content/site";
import { ExperienceArt } from "./experience/experience-art";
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
            <h2 id="how-title" className="font-display text-[clamp(1.5rem,7vw,1.875rem)] leading-tight text-bone-50 md:text-5xl">
              <Phrase text={title} />
            </h2>
          </>
        }
        frames={items.map(({ title, body, art }) => ({
          title,
          body,
          art: <ExperienceArt kind={art} />,
        }))}
        cta={<ReadingLink>{cta}</ReadingLink>}
      />
    </section>
  );
}
