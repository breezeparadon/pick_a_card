import { ChevronRight, GalleryHorizontalEnd, Palette, Sun, WandSparkles, type LucideIcon } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

import { photos } from "@/content/photos";
import { services, servicesSection, servicesSoon, type ServiceIcon } from "@/content/site";
import { focusRing } from "./reading-link";
import { ServiceRail } from "./services/service-rail";
import styles from "./services/services.module.css";

const serviceIcons = {
  cards: GalleryHorizontalEnd,
  sticks: WandSparkles,
  sun: Sun,
  palette: Palette,
} satisfies Record<ServiceIcon, LucideIcon>;

const photoSizes =
  "(min-width: 1024px) and (min-height: 700px) and (prefers-reduced-motion: no-preference) min(35.2vw, 52.8svh, 27.5rem), min(78vw, 24rem)";

export function Services() {
  const liveCount = services.filter(({ status }) => status === "live").length;

  return (
    <section id="services" aria-labelledby="services-title" className="relative scroll-mt-20">
      <ServiceRail
        heading={
          <>
            <p className="mb-3 text-sm font-semibold text-violet-300">{servicesSection.eyebrow}</p>
            <h2 id="services-title" className="font-display text-3xl leading-tight md:text-5xl">
              {servicesSection.title}
            </h2>
            <p className="mt-5 leading-relaxed text-bone-300 md:text-lg">{servicesSection.body}</p>
            <p className="mt-5 text-sm font-semibold text-candy-200">{servicesSection.liveCount(liveCount)}</p>
          </>
        }
      >
        {services.map(({ key, status, icon, photo, href, title, subtitle, cta }) => {
          const Icon = serviceIcons[icon];
          const live = status === "live";
          const titleId = `services-${key}-title`;
          const soonId = `services-${key}-soon`;
          const { src, alt } = photos[photo];
          const cardClass = "relative isolate flex aspect-[3/4] flex-col justify-between gap-4 rounded-3xl bg-night-900 p-5 md:p-6";

          const content = (
            <>
              <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden rounded-3xl" aria-hidden="true">
                <div className={`${styles.photo} ${live ? "" : "grayscale"}`}>
                  <Image src={src} alt={alt} fill sizes={photoSizes} className="object-cover" />
                </div>
                <div className={`absolute inset-0 bg-linear-to-t from-night-950 via-night-950/55 to-night-950/0 ${live ? "" : "after:absolute after:inset-0 after:bg-night-950/30"}`} />
              </div>
              <span
                aria-hidden="true"
                className={`grid size-[52px] shrink-0 place-items-center rounded-full md:size-16 ${
                  live
                    ? "bg-candy-400 text-night-950 shadow-[0_0_18px] shadow-candy-400/30"
                    : "bg-night-700 text-violet-300"
                } ${live && icon === "sticks" ? styles.shake : ""} ${
                  live && icon === "cards"
                    ? "motion-safe:transition-transform motion-safe:duration-500 motion-safe:ease-expo motion-safe:group-hover:-rotate-6 motion-safe:group-focus-visible:-rotate-6"
                    : ""
                }`}
              >
                <Icon className="size-6 md:size-7" />
              </span>
              {!live && (
                <div className="pointer-events-none absolute inset-0 grid place-items-center">
                  <span id={soonId} className="rounded-full bg-night-950/85 px-5 py-2.5 font-display text-xl text-bone-50 ring-1 ring-violet-300/30">
                    {servicesSoon}
                  </span>
                </div>
              )}
              <div>
                <h3 id={titleId} className="font-display text-xl leading-snug text-bone-50 md:text-2xl">{title}</h3>
                <p className="mt-1 text-sm leading-relaxed text-bone-300">{subtitle}</p>
                {live && (
                  <span className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-candy-200">
                    {cta}
                    <ChevronRight aria-hidden="true" className="size-4 motion-safe:transition-transform motion-safe:duration-500 motion-safe:ease-expo motion-safe:group-hover:translate-x-1 motion-safe:group-focus-visible:translate-x-1" />
                  </span>
                )}
              </div>
            </>
          );

          return (
            <div key={key} data-service-card className={`${styles.card} shrink-0 snap-start`}>
              {live ? (
                <Link href={href} className={`${cardClass} group ${focusRing}`}>
                  {content}
                </Link>
              ) : (
                <div role="group" aria-labelledby={`${titleId} ${soonId}`} aria-disabled="true" className={cardClass}>
                  {content}
                </div>
              )}
            </div>
          );
        })}
      </ServiceRail>
    </section>
  );
}
