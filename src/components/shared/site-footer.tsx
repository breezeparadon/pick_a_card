import { Moon } from "lucide-react";
import Link from "next/link";
import { brand, footer } from "@/content/site";

export function SiteFooter() {
  return (
    <footer className="relative border-t border-night-700 bg-night-900">
      <div className="mx-auto grid max-w-6xl gap-6 px-5 py-10 text-sm text-bone-300 md:grid-cols-[auto_1fr_1fr] md:gap-x-10 md:px-10">
        <Link
          href="/"
          className="w-fit rounded-md font-gothic text-3xl leading-none text-candy-200 focus-visible:ring-2 focus-visible:ring-violet-500 focus-visible:ring-offset-2 focus-visible:ring-offset-night-900"
        >
          {brand.wordmark}
        </Link>
        <p>{footer.disclaimer}</p>
        <p>{footer.credit}</p>
        <p className="flex items-center gap-2 text-candy-200 md:col-span-3">
          <Moon aria-hidden="true" className="size-4 shrink-0" />
          {footer.madeWith}
        </p>
      </div>
    </footer>
  );
}
