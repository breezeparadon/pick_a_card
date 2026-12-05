import Link from "next/link";
import type { CSSProperties } from "react";
import { brand, footer, services } from "@/content/site";
import { Phrase } from "./phrase";
import { BackToTop, Copyright, FooterHairline } from "./site-footer/footer-client";
import styles from "./site-footer/footer.module.css";

const linkStyle =
  "inline-flex min-h-11 w-fit items-center gap-2 rounded-sm text-bone-300 underline-offset-4 hover:text-bone-50 hover:underline focus-visible:ring-2 focus-visible:ring-violet-500 focus-visible:ring-offset-2 focus-visible:ring-offset-night-950";

/** Shooting stars: start position, length, cycle and delay (see footer.module.css). */
const METEORS = [
  { "--x": "18%", "--y": "-4%", "--len": "140px", "--dur": "9s", "--delay": "1.2s" },
  { "--x": "62%", "--y": "8%", "--len": "190px", "--dur": "12s", "--delay": "4.6s" },
  { "--x": "88%", "--y": "-2%", "--len": "110px", "--dur": "10s", "--delay": "7.8s" },
  { "--x": "40%", "--y": "38%", "--len": "160px", "--dur": "14s", "--delay": "10.5s" },
];

function Sparkle({ className }: { className?: string }) {
  return (
    <svg aria-hidden="true" className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 0c1.5 8.2 3.8 10.5 12 12-8.2 1.5-10.5 3.8-12 12C10.5 15.8 8.2 13.5 0 12 8.2 10.5 10.5 8.2 12 0Z" />
    </svg>
  );
}

function FooterLinks({ label, links }: { label: string; links: { href: string; label: string }[] }) {
  return (
    <nav aria-label={label}>
      <p className="mb-1 font-semibold text-bone-50"><Phrase text={label} /></p>
      <ul>
        {links.map((link) => (
          <li key={link.href}>
            <Link href={link.href} className={linkStyle}>{link.label}</Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export function SiteFooter() {
  return (
    <footer className={`${styles.footer} border-t border-night-700 text-bone-300`}>
      <div aria-hidden="true" className={styles.meteors}>
        {METEORS.map((meteor, index) => (
          <span key={index} className={styles.meteor} style={meteor as CSSProperties} />
        ))}
      </div>
      <div className="mx-auto max-w-6xl px-5 pt-7 sm:px-8 lg:px-10">
        <FooterHairline>
          <Sparkle className="left-[12%] size-2.5 text-violet-300" />
          <Sparkle className="left-[54%] size-4 text-candy-200" />
          <Sparkle className="left-[86%] size-3 text-violet-300" />
        </FooterHairline>
        <div className="grid gap-5 py-7 md:gap-8 md:py-10 lg:grid-cols-12 lg:gap-6 lg:py-14">
          <div className="lg:col-span-5">
            <div className="flex items-start justify-between gap-3">
              <p className="max-w-sm font-display text-[clamp(1.25rem,5.5vw,1.5rem)] leading-snug text-bone-50 md:text-3xl md:leading-snug">
                <Phrase text={footer.tagline} />
              </p>
              <BackToTop
                iconOnly
                label={footer.backToTop}
                className="grid size-11 shrink-0 cursor-pointer place-items-center rounded-full border border-violet-300/60 text-bone-50 hover:bg-night-700 focus-visible:ring-2 focus-visible:ring-violet-500 focus-visible:ring-offset-2 focus-visible:ring-offset-night-950 md:hidden"
              />
            </div>
            <p className="mt-4 max-w-sm text-sm leading-relaxed">{footer.disclaimer}</p>
          </div>
          <div className="grid grid-cols-2 gap-5 text-sm lg:col-span-5">
            <FooterLinks label={footer.servicesLabel} links={services.filter((service) => service.status === "live")} />
            <FooterLinks label={footer.aboutLabel} links={footer.aboutLinks} />
          </div>
          <div className="hidden md:block lg:col-span-2 lg:justify-self-end">
            <BackToTop className={`${linkStyle} cursor-pointer text-sm`} label={footer.backToTop} />
          </div>
        </div>
        <div className="flex min-h-12 flex-wrap justify-between gap-x-6 gap-y-2 border-t border-night-700 pt-4 pb-3 text-xs leading-relaxed">
          <Copyright />
          <p className="flex items-center gap-2">
            <Sparkle className="size-3 shrink-0 text-candy-200" />
            {footer.madeWith}
          </p>
        </div>
      </div>
      <div aria-hidden="true" className={`${styles.wordmark} font-gothic`}>
        <span data-wordmark={brand.wordmark}><Phrase text={brand.wordmark} /></span>
        <Sparkle className="left-[15%] top-[57%] size-3 text-violet-300 sm:size-5" />
        <Sparkle className="left-[49%] top-[32%] size-4 text-candy-200 sm:size-7" />
        <Sparkle className="right-[12%] top-[66%] size-2.5 text-violet-300 sm:size-4" />
      </div>
      <div aria-hidden="true" className="box-content h-[88px] pb-[env(safe-area-inset-bottom)] md:hidden" />
    </footer>
  );
}
