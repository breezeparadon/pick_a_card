import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

import { photos } from "@/content/photos";
import { landing } from "@/content/site";

import { focusRing } from "./reading-link";
import { SiamsiScene } from "./siamsi-feature/siamsi-scene";

export function SiamsiFeature() {
  const { eyebrow, title, body, cta, photo } = landing.siamsiFeature;
  const { src, alt } = photos[photo];

  return (
    <section id="siamsi" aria-labelledby="siamsi-title" className="scroll-mt-24">
      <SiamsiScene photo={<Image src={src} alt={alt} fill sizes="100vw" className="object-cover" />}>
        <p className="mb-4 text-sm font-semibold text-candy-200">{eyebrow}</p>
        <h2 id="siamsi-title" className="text-balance font-display text-3xl leading-tight md:text-5xl">
          {title}
        </h2>
        <p className="mx-auto mt-5 max-w-lg text-base leading-relaxed text-bone-50 md:text-lg">
          {body}
        </p>
        <Link
          href="/siamsi"
          className={`mt-7 inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-candy-400 px-6 py-3 font-semibold text-night-950 hover:bg-candy-200 ${focusRing}`}
        >
          {cta}
          <ArrowUpRight aria-hidden="true" className="size-4 shrink-0" />
        </Link>
      </SiamsiScene>
    </section>
  );
}
