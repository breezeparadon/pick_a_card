"use client";

import { Menu, X } from "lucide-react";
import { motion, useMotionValueEvent, useScroll } from "motion/react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useRef, useState } from "react";
import { brand, nav, services } from "@/content/site";
import { focusRing } from "../landing/reading-link";

const liveServices = services.filter(({ status }) => status === "live");

function navLinkClass(active: boolean) {
  return `inline-flex min-h-11 items-center rounded-md px-3 text-sm font-semibold ${focusRing} ${
    active ? "text-bone-50 underline decoration-candy-400 decoration-2 underline-offset-8" : "text-bone-300 hover:text-bone-50"
  }`;
}

function MobileMenu({ pathname }: { pathname: string }) {
  const [open, setOpen] = useState(false);
  const menuId = useId();
  const menu = useRef<HTMLDivElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;

    function dismissOutside(event: PointerEvent) {
      if (event.target instanceof Node && !menu.current?.contains(event.target)) {
        setOpen(false);
      }
    }

    function dismissOnEscape(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpen(false);
        toggle.current?.focus();
      }
    }

    document.addEventListener("pointerdown", dismissOutside);
    document.addEventListener("keydown", dismissOnEscape);
    return () => {
      document.removeEventListener("pointerdown", dismissOutside);
      document.removeEventListener("keydown", dismissOnEscape);
    };
  }, [open]);

  return (
    <div ref={menu} className="ml-auto md:hidden">
      <button
        ref={toggle}
        type="button"
        aria-label={nav.menu}
        aria-expanded={open}
        aria-controls={menuId}
        onClick={() => setOpen(!open)}
        className={`grid size-11 place-items-center rounded-md text-bone-300 hover:bg-night-700 hover:text-bone-50 ${focusRing}`}
      >
        {open ? <X aria-hidden="true" className="size-5" /> : <Menu aria-hidden="true" className="size-5" />}
      </button>
      <ul
        id={menuId}
        hidden={!open}
        className="absolute right-5 top-full mt-2 w-48 space-y-1 rounded-2xl border border-night-700 bg-night-900 p-2"
      >
        {[...liveServices, { href: "/", label: nav.home }].map(({ href, label }) => {
          const active = pathname === href;
          return (
            <li key={href}>
              <Link
                href={href}
                aria-current={active ? "page" : undefined}
                onClick={() => setOpen(false)}
                className={`w-full ${navLinkClass(active)}`}
              >
                {label}
              </Link>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

export function SiteHeader() {
  const pathname = usePathname();
  const { scrollY } = useScroll();
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);

  useMotionValueEvent(scrollY, "change", (current) => {
    const previous = scrollY.getPrevious() ?? current;
    if ((current >= 24) !== (previous >= 24)) setScrolled(current >= 24);
    if (current !== previous) {
      const nextHidden = current > window.innerHeight && current > previous;
      if (hidden !== nextHidden) setHidden(nextHidden);
    }
  });

  const solid = pathname !== "/" || scrolled;

  return (
    <motion.header
      initial={false}
      animate={{ y: hidden ? "-100%" : "0%" }}
      transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
      className={`fixed inset-x-0 top-0 z-30 border-b focus-within:transform-none! motion-reduce:transform-none! ${solid ? "border-night-700 bg-night-950/80 backdrop-blur" : "border-transparent"}`}
    >
      <nav className="relative mx-auto flex max-w-6xl items-center justify-between gap-2 px-5 py-3 md:gap-4 md:px-10">
        <Link href="/" className={`inline-flex min-h-11 items-center rounded-md font-gothic text-2xl whitespace-nowrap text-candy-200 sm:text-3xl ${focusRing}`}>
          {brand.wordmark}
        </Link>
        <ul className="hidden items-center gap-2 md:flex">
          {liveServices.map(({ key, href, label }) => {
            const active = pathname === href;
            return (
              <li key={key}>
                <Link href={href} aria-current={active ? "page" : undefined} className={navLinkClass(active)}>
                  {label}
                </Link>
              </li>
            );
          })}
        </ul>
        <MobileMenu key={pathname} pathname={pathname} />
        <Link href="/reading" className={`inline-flex min-h-11 shrink-0 items-center rounded-full border border-violet-300/60 px-3 text-xs font-semibold text-bone-50 hover:bg-night-700 sm:px-4 sm:text-sm ${focusRing}`}>
          {nav.start}
        </Link>
      </nav>
    </motion.header>
  );
}
