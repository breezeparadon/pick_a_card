import type { Metadata } from "next";
import { FreshOnReturn } from "@/components/shared/fresh-on-return";
import { ReadingApp } from "@/components/reading/reading-app";
import { SiteFooter } from "@/components/shared/site-footer";
import { SiteHeader } from "@/components/shared/site-header";
import { Starfield } from "@/components/tarot/starfield";
import { brand, nav } from "@/content/site";

export const metadata: Metadata = {
  title: `${nav.start} — ${brand.wordmark}`,
};

export default function ReadingPage() {
  return (
    <>
      <SiteHeader />
      <main className="relative z-10 min-h-svh overflow-x-clip bg-night-950">
        <Starfield />
        <FreshOnReturn><ReadingApp /></FreshOnReturn>
      </main>
      <SiteFooter />
    </>
  );
}
