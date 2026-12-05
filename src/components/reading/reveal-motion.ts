import { easeExpo } from "./reading-ui";

export const revealEnd = {
  opacity: 1,
  y: 0,
  filter: "none",
  transitionEnd: { filter: "none" },
};

export function revealStart(y = 16) {
  return { opacity: 0, y, filter: "blur(10px)" };
}

export function revealMotion(reduced: boolean, delay = 0, duration = 0.45) {
  return {
    initial: reduced ? false as const : revealStart(),
    animate: revealEnd,
    transition: { duration: reduced ? 0 : duration, delay: reduced ? 0 : delay, ease: easeExpo },
  };
}

// Keep viewport content readable until the observer starts the reveal.
export const revealViewport = { once: true, amount: 0 } as const;

export function viewportVariants(delay = 0) {
  return {
    inView: {
      opacity: [0, 1],
      y: [16, 0],
      filter: ["blur(10px)", "blur(0px)"],
      transitionEnd: revealEnd.transitionEnd,
      transition: { duration: 0.5, delay, ease: easeExpo },
    },
  };
}

export function viewportReveal(reduced: boolean) {
  return {
    initial: false as const,
    whileInView: reduced ? undefined : "inView",
    viewport: revealViewport,
    variants: viewportVariants(),
  };
}
