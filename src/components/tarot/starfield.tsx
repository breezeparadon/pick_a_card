import { cn } from "@/lib/utils";

function makeStars(count: number, seed: number, diameter: number) {
  function next() {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    return seed / 2 ** 32;
  }

  return Array.from({ length: count }, () => ({
    left: `${(next() * 100).toFixed(2)}%`,
    top: `${(next() * 100).toFixed(2)}%`,
    size: diameter * (0.6 + next() * 0.4),
    delay: `${(-next() * 4).toFixed(2)}s`,
  }));
}

const layers = [
  { stars: makeStars(56, 480, 2), className: "bg-violet-300/35", twinkle: false },
  { stars: makeStars(24, 820, 3), className: "bg-bone-50/55", twinkle: true },
];

export function Starfield() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
      <div className="absolute -top-[12vw] -right-[8vw] size-[40vw] bg-moon-glow opacity-40" />
      <div
        className="absolute -bottom-[18vw] -left-[15vw] size-[55vw] opacity-20"
        style={{ backgroundImage: "radial-gradient(closest-side, var(--color-violet-500), transparent)" }}
      />
      {layers.map(({ stars, className, twinkle }) => (
        <div key={className} className="absolute inset-0">
          {stars.map(({ left, top, size, delay }) => (
            <span
              key={`${left}:${top}`}
              className={cn(
                "absolute rounded-full",
                className,
                twinkle && "animate-twinkle motion-reduce:animate-none",
              )}
              style={{
                left,
                top,
                width: size,
                height: size,
                animationDelay: twinkle ? delay : undefined,
              }}
            />
          ))}
        </div>
      ))}
    </div>
  );
}
