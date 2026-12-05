export const revealEase = [0.16, 1, 0.3, 1] as const;

export function revealFilter(radius: number) {
  return radius > 0 ? `blur(${radius}px)` : "none";
}

export const revealBlur = 10;
export const blurIn = {
  hidden: { filter: revealFilter(revealBlur) },
  visible: { filter: "blur(0px)", transitionEnd: { filter: "none" } },
};
