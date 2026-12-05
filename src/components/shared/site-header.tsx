"use client";

import { LayoutGroup, motion, useMotionValueEvent, useReducedMotion, useScroll } from "motion/react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { type CSSProperties, type PointerEvent as ReactPointerEvent, useId, useState } from "react";
import { brand, nav, services } from "@/content/site";
import { focusRing } from "../landing/reading-link";
import { MobileDock } from "./mobile-dock/mobile-dock";
import { Phrase } from "./phrase";
import styles from "./site-header/glass.module.css";

const liveServices = services.filter(({ status }) => status === "live");

const navLinkClass = `relative inline-flex min-h-11 items-center rounded-full px-3 text-sm font-semibold text-bone-50 hover:bg-bone-50/5 ${focusRing}`;

function followPointer({ currentTarget, clientX, pointerType }: ReactPointerEvent<HTMLElement>) {
  if (
    pointerType === "touch" ||
    !window.matchMedia("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)").matches
  ) {
    return;
  }

  const { left, width } = currentTarget.getBoundingClientRect();
  const position = Math.min(1, Math.max(0, (clientX - left) / width));
  currentTarget.style.setProperty("--specular-x", `${position * 100}%`);
  currentTarget.setAttribute("data-specular", "");
}

export function SiteHeader() {
  const pathname = usePathname();
  const filterId = useId();
  const reducedMotion = useReducedMotion();
  const { scrollY, scrollYProgress } = useScroll({ trackContentSize: true });
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);

  useMotionValueEvent(scrollY, "change", (current) => {
    const previous = scrollY.getPrevious() ?? current;
    const nextScrolled = current > 24;
    if (nextScrolled !== scrolled) setScrolled(nextScrolled);
    if (current !== previous) {
      const nextHidden = current > window.innerHeight && current > previous;
      if (hidden !== nextHidden) setHidden(nextHidden);
    }
  });

  return (
    <>
      <header
        data-hidden={hidden}
        data-scrolled={scrolled}
        style={{ "--glass-displacement": `url("#${filterId}")` } as CSSProperties}
        className={`${styles.header} fixed inset-x-3 top-3 z-30 mx-auto max-w-5xl md:top-4`}
      >
        <svg aria-hidden="true" width="0" height="0" className="pointer-events-none absolute">
          <defs>
            <filter id={filterId}>
              <feTurbulence type="fractalNoise" baseFrequency="0.012 0.025" numOctaves={1} result="noise" />
              <feDisplacementMap in="SourceGraphic" in2="noise" scale={8} xChannelSelector="R" yChannelSelector="G" />
            </filter>
          </defs>
        </svg>
        <nav
          aria-label={nav.servicesLabel}
          onPointerMove={followPointer}
          onPointerLeave={({ currentTarget }) => currentTarget.removeAttribute("data-specular")}
          className={`${styles.bar} relative flex items-center justify-between gap-2 rounded-full px-3 md:gap-4 md:px-6`}
        >
          <span aria-hidden="true" className={styles.glass} />
          <Link href="/" className={`relative inline-flex min-h-11 items-center rounded-md font-gothic text-2xl whitespace-nowrap text-candy-200 sm:text-3xl ${focusRing}`}>
            <Phrase text={brand.wordmark} />
          </Link>
          <LayoutGroup id={filterId}>
            <ul className="relative hidden items-center gap-2 md:flex">
              {liveServices.map(({ key, href, label }) => {
                const active = pathname === href;
                return (
                  <li key={key}>
                    <Link href={href} aria-current={active ? "page" : undefined} className={navLinkClass}>
                      {active && (
                        <motion.span
                          aria-hidden="true"
                          layoutId="active-service"
                          transition={{ duration: reducedMotion ? 0 : 0.3, ease: [0.16, 1, 0.3, 1] }}
                          className="pointer-events-none absolute inset-0 rounded-full bg-bone-50/10"
                        />
                      )}
                      <span className="relative">{label}</span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </LayoutGroup>
          <Link href="/reading" className={`relative inline-flex min-h-11 shrink-0 items-center rounded-full border border-violet-300/60 px-3 text-xs font-semibold whitespace-nowrap text-bone-50 hover:bg-night-700 sm:px-4 sm:text-sm ${focusRing}`}>
            {nav.start}
          </Link>
          <motion.span
            aria-hidden="true"
            style={{ scaleX: scrollYProgress }}
            className="pointer-events-none absolute inset-x-5 bottom-px h-px origin-left bg-linear-to-r from-candy-400/65 to-violet-500/65 motion-reduce:hidden"
          />
        </nav>
      </header>
      <MobileDock pathname={pathname} scrollY={scrollY} />
    </>
  );
}
