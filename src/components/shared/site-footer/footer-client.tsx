"use client";

import { ArrowUp } from "lucide-react";
import { useEffect, useRef, useSyncExternalStore, type ReactNode } from "react";
import { smoothScrollTo } from "@/components/shared/smooth-scroll";
import { footer } from "@/content/site";
import styles from "./footer.module.css";

const subscribeToYear = () => () => {};
const getClientYear = () => new Date().getFullYear();
const getServerYear = () => null;

export function Copyright() {
  const year = useSyncExternalStore(subscribeToYear, getClientYear, getServerYear);
  return <p>{year === null ? null : footer.copyright(year)}</p>;
}

export function BackToTop({ className, label, iconOnly = false }: {
  className: string;
  label: string;
  iconOnly?: boolean;
}) {
  return (
    <button
      type="button"
      aria-label={iconOnly ? label : undefined}
      className={className}
      onClick={() => smoothScrollTo(0)}
    >
      {!iconOnly && label}
      <ArrowUp aria-hidden="true" className="size-4 shrink-0" />
    </button>
  );
}

export function FooterHairline({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const line = ref.current;
    if (!line || !("IntersectionObserver" in window)) return;

    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      line.dataset.drawn = "true";
      observer.disconnect();
    });
    observer.observe(line);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} aria-hidden="true" className={styles.hairline}>
      {children}
    </div>
  );
}
