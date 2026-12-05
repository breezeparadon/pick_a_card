import { cn } from "@/lib/utils";

export interface CardBackProps {
  className?: string;
}

const sparkles = [
  { x: 130, y: 315, size: 1 },
  { x: 348, y: 292, size: 0.72 },
  { x: 355, y: 444, size: 1.18 },
  { x: 136, y: 519, size: 0.8 },
];

const dust = [
  [107, 235, 3], [184, 263, 2], [294, 233, 3], [371, 244, 2],
  [104, 414, 2], [154, 392, 3], [324, 365, 2], [392, 365, 3],
  [88, 490, 2], [181, 565, 3], [284, 545, 2], [391, 536, 2],
  [220, 630, 3], [312, 607, 3], [121, 601, 2], [365, 676, 2],
];

export function CardBack({ className }: CardBackProps) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 480 820"
      preserveAspectRatio="xMidYMid slice"
      className={cn(
        "block h-full w-full overflow-hidden rounded-[8px] bg-night-900",
        className,
      )}
      style={{
        backgroundImage: "radial-gradient(ellipse at center, var(--color-night-700), transparent 72%)",
      }}
    >
      <g fill="none" stroke="var(--color-violet-300)">
        <rect x="22" y="22" width="436" height="776" rx="26" strokeWidth="4" opacity=".7" />
        <rect x="37" y="37" width="406" height="746" rx="16" strokeWidth="3" opacity=".42" />
        <g
          strokeWidth="3"
          strokeLinecap="round"
          opacity=".72"
        >
          {["", "translate(480 0) scale(-1 1)", "translate(0 820) scale(1 -1)", "translate(480 820) scale(-1 -1)"].map(
            (transform) => (
              <path
                key={transform}
                transform={transform || undefined}
                d="M54 143v-35c0-30 24-54 54-54h35M54 108c5-19 27-23 32-11 3 8-7 13-11 7M108 54c-19 5-23 27-11 32 8 3 13-7 7-11"
              />
            ),
          )}
        </g>
      </g>

      <path
        fill="var(--color-violet-300)"
        opacity=".68"
        d="M240 173c-6-9-10-14-19-17l4 13c-13-2-26-9-37-21 3 21 15 35 30 40 0-9 11-9 14 1l8 12 8-12c3-10 14-10 14-1 15-5 27-19 30-40-11 12-24 19-37 21l4-13c-9 3-13 8-19 17Z"
      />

      <g fill="var(--color-violet-300)">
        {sparkles.map(({ x, y, size }) => (
          <path
            key={x}
            transform={`translate(${x} ${y}) scale(${size})`}
            d="M0-23Q4-4 20 0 4 4 0 23-4 4-20 0-4-4 0-23Z"
          />
        ))}
        {dust.map(([cx, cy, r]) => (
          <circle key={cx} cx={cx} cy={cy} r={r} opacity=".45" />
        ))}
      </g>

      <path
        fill="var(--color-candy-400)"
        d="M256 295C181 302 143 378 174 442c30 63 112 78 162 30-56 13-109-25-116-79-6-37 9-73 36-98Z"
      />
      <g transform="translate(226 333) rotate(-25)">
        <path
          d="M-3 2c-7 7-13 16-17 24l12-4 5 6 5-21c3 6 6 13 7 20l7-7 11 2C20 13 13 5 4 1Z"
          fill="var(--color-candy-200)"
        />
        <path
          d="M0 0C-12-16-28-21-29-9c-2 15 8 23 29 11 21 12 31 4 29-11C28-21 12-16 0 0Z"
          fill="var(--color-candy-200)"
          stroke="var(--color-night-700)"
          strokeWidth="3"
        />
        <circle r="5" fill="var(--color-candy-400)" />
      </g>
    </svg>
  );
}
