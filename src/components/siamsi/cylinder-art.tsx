import { useId, type ReactNode } from "react";

export interface SiamsiCylinderArtProps {
  className?: string;
  /** Number of stick tips shown above the rim (default 9). */
  sticks?: number;
}

export function CylinderStick({ index, count }: { index: number; count: number }) {
  const x = 30 + 60 * index / Math.max(1, count - 1) + (count === 1 ? 30 : 0);
  const top = 22 + (index * 13 % 23);
  return (
    <g transform={`rotate(${(x - 60) * 0.19} ${x} 65)`}>
      <rect x={x - 2.4} y={top} width="4.8" height="54" rx="2.4" fill="var(--color-bone-50)" />
      <path d={`M${x - 2.4} ${top + 10}v-7.6a2.4 2.4 0 0 1 4.8 0v7.6Z`} fill="var(--color-candy-400)" />
    </g>
  );
}

export function CylinderArtwork({ className, children }: { className?: string; children: ReactNode }) {
  const lacquer = useId();
  return (
    <svg viewBox="0 0 120 200" className={className} aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id={lacquer}>
          <stop stopColor="var(--color-night-900)" />
          <stop offset=".35" stopColor="var(--color-night-800)" />
          <stop offset="1" stopColor="var(--color-night-900)" />
        </linearGradient>
      </defs>
      <ellipse cx="60" cy="64" rx="42" ry="12" fill="var(--color-night-950)" stroke="var(--color-violet-300)" />
      {children}
      <path d="M18 64c0 15 84 15 84 0L94 178c-1 16-67 16-68 0Z" fill={`url(#${lacquer})`} stroke="var(--color-violet-300)" />
      <g fill="none" stroke="var(--color-violet-300)">
        <path d="M19 72c6 14 76 14 82 0" />
        <path d="M20 84c8 13 72 13 80 0M25 167c5 13 65 13 70 0" opacity=".7" />
      </g>
      <path d="M67 102a21 21 0 1 0 14 29 20 20 0 0 1-14-29Z" fill="var(--color-candy-400)" />
      <path d="M75 127c-12-11-12 5 0 0 11-8 14 7 0 0l-5 8m5-8 5 7" fill="none" stroke="var(--color-candy-200)" strokeWidth="1.6" strokeLinecap="round" />
      <path d="M83 104v10m-5-5h10M39 141v7m-3.5-3.5h7" stroke="var(--color-violet-300)" strokeLinecap="round" />
    </svg>
  );
}

export function SiamsiCylinderArt({ className, sticks = 9 }: SiamsiCylinderArtProps) {
  return (
    <CylinderArtwork className={className}>
      {Array.from({ length: sticks }, (_, index) => <CylinderStick key={index} index={index} count={sticks} />)}
    </CylinderArtwork>
  );
}
