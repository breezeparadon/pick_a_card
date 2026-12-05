import { motion, useReducedMotion } from "motion/react";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export function WitchAvatar({ className }: { className: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 40 40"
      className={cn("shrink-0 rounded-full bg-night-800 ring-1 ring-violet-300", className)}
    >
      <path
        className="fill-candy-400"
        d="M24 8a12 12 0 1 0 8 17A11 11 0 0 1 24 8Z"
      />
      <path
        className="fill-candy-200"
        d="M28 15c-7-6-8 5 0 2l-2 4 3-2 2 3-1-5c7 3 6-8-2-2Z"
      />
      <circle cx="29" cy="16" r="1.4" className="fill-candy-400" />
    </svg>
  );
}

export function ChatBubble({
  children,
  user = false,
  showAvatar = true,
}: {
  children: ReactNode;
  user?: boolean;
  showAvatar?: boolean;
}) {
  const reducedMotion = useReducedMotion();

  return (
    <motion.div
      initial={{ opacity: 0, y: reducedMotion ? 0 : 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25 }}
      className={cn("flex items-start gap-2", user && "justify-end")}
    >
      {!user && (showAvatar ? <WitchAvatar className="mt-1 size-7" /> : <span className="w-7 shrink-0" />)}
      <div
        className={cn(
          "rounded-2xl px-3 py-2 text-sm leading-relaxed whitespace-pre-wrap wrap-anywhere",
          user
            ? "max-w-[80%] rounded-tr-md bg-candy-400 text-night-950"
            : "min-w-0 max-w-[85%] rounded-tl-md bg-night-800 text-bone-50",
        )}
      >
        {children}
      </div>
    </motion.div>
  );
}
