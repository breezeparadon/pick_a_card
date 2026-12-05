import type { Metadata } from "next";
import { FreshOnReturn } from "@/components/shared/fresh-on-return";
import { DailyApp } from "@/components/daily/daily-app";
import { SiteFooter } from "@/components/shared/site-footer";
import { SiteHeader } from "@/components/shared/site-header";
import { Starfield } from "@/components/tarot/starfield";
import { daily } from "@/content/site";

export const metadata: Metadata = { title: daily.metaTitle };

export default function Page() {
  return (
    <>
      <SiteHeader />
      <main className="relative z-10 min-h-svh overflow-x-clip bg-night-950">
        <Starfield />
        <FreshOnReturn><DailyApp /></FreshOnReturn>
      </main>
      <SiteFooter />
    </>
  );
}
