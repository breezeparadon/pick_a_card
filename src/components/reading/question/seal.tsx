export function Seal({ filled = false, className }: { filled?: boolean; className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 48 48" className={className}>
      <path
        d="M24 2c5-1 7 3 11 4s6 3 7 7c.5 4 5 6 4 11-.5 5-4 6-5 11-1 4-4 7-9 7-4 0-6 5-11 4-4-1-6-4-10-5-5-1-7-5-7-9S0 26 2 22s2-7 5-11c2-4 5-5 9-5 3 0 4-4 8-4Z"
        className={filled ? "fill-candy-400 stroke-candy-200" : "fill-night-900 stroke-current"}
        strokeWidth="1.5"
      />
      <circle cx="24" cy="24" r="16" fill="none" stroke="currentColor" strokeWidth="1.5" opacity=".65" />
      <circle cx="24" cy="23" r="14" fill="none" stroke="currentColor" opacity=".4" />
      <path d="M25 13a11 11 0 1 0 9 15 10 10 0 0 1-9-15Zm7 3 1 3 3 1-3 1-1 3-1-3-3-1 3-1Z" fill="currentColor" />
    </svg>
  );
}
