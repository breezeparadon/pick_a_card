import { Moon, Sparkles } from "lucide-react";
import { landing } from "@/content/site";
import { CtaScene } from "./cta/cta-scene";
import { ReadingLink } from "./reading-link";

export function Cta() {
  const { title, body, button } = landing.cta;

  return (
    <section id="start" aria-labelledby="start-title" className="relative bg-night-950 px-5 py-20 md:px-10 md:py-28">
      <CtaScene moon={<Moon className="mx-auto size-36 -rotate-12 stroke-1 md:size-52" />}>
        <Sparkles aria-hidden="true" className="mx-auto mb-6 size-7 text-candy-200" />
        <h2 id="start-title" className="font-display text-3xl leading-tight text-candy-gradient md:text-5xl">{title}</h2>
        <p className="mx-auto mt-4 mb-7 max-w-md text-bone-300 md:text-lg">{body}</p>
        <ReadingLink>{button}</ReadingLink>
      </CtaScene>
    </section>
  );
}
