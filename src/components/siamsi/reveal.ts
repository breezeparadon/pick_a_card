export const revealBlur = 10;

export function revealStart(y: number, reduced: boolean) {
  return { opacity: 0, y: reduced ? 0 : y, filter: reduced ? "none" : `blur(${revealBlur}px)` };
}

export const revealEnd = {
  opacity: 1,
  y: 0,
  filter: "none",
  transitionEnd: { filter: "none" },
};
