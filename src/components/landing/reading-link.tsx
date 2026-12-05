import { ArrowUpRight } from "lucide-react";
import Link from "next/link";

export const focusRing = "focus-visible:ring-2 focus-visible:ring-violet-500 focus-visible:ring-offset-2 focus-visible:ring-offset-night-950";

export function ReadingLink({ children }: { children: string }) {
  return (
    <Link href="/reading" className={`inline-flex min-h-12 items-center gap-2 rounded-full bg-candy-400 px-6 py-3 font-semibold text-night-950 hover:bg-candy-200 ${focusRing}`}>
      {children}
      <ArrowUpRight aria-hidden="true" className="size-4" />
    </Link>
  );
}
