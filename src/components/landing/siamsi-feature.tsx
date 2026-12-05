import { Phrase } from "@/components/shared/phrase";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";

import { SiamsiCylinderArt } from "@/components/siamsi/cylinder-art";
import { landing } from "@/content/site";

import { focusRing } from "./reading-link";
import { SiamsiScene } from "./siamsi-feature/siamsi-scene";

export function SiamsiFeature() {
  const { eyebrow, title, body, cta } = landing.siamsiFeature;

  return (
    <section id="siamsi" aria-labelledby="siamsi-title" className="scroll-mt-24">
      <SiamsiScene art={<SiamsiCylinderArt sticks={3} className="block h-full w-auto" />}>
        <p className="mb-4 text-sm font-semibold text-candy-200">{eyebrow}</p>
        <h2 id="siamsi-title" className="text-balance font-display text-[clamp(1.5rem,7vw,1.875rem)] leading-tight md:text-5xl">
          <Phrase text={title} />
        </h2>
        <p className="mx-auto mt-5 max-w-lg text-base leading-relaxed text-bone-50 md:text-lg">
          {body}
        </p>
        <Link
          href="/siamsi"
          className={`mt-7 inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-candy-400 px-6 py-3 font-semibold text-night-950 hover:bg-candy-200 motion-safe:max-md:transition-transform motion-safe:max-md:ease-expo motion-safe:max-md:active:scale-[0.97] ${focusRing}`}
        >
          {cta}
          <ArrowUpRight aria-hidden="true" className="size-4 shrink-0" />
        </Link>
      </SiamsiScene>
    </section>
  );
}
