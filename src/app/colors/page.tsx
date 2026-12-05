import type { Metadata } from "next";
import { FreshOnReturn } from "@/components/shared/fresh-on-return";
import { ColorsApp } from "@/components/colors/colors-app";
import { SiteFooter } from "@/components/shared/site-footer";
import { SiteHeader } from "@/components/shared/site-header";
import { Starfield } from "@/components/tarot/starfield";
import { colorsPage } from "@/content/site";

export const metadata: Metadata = { title: colorsPage.metaTitle };

export default function Page() {
  return (
    <>
      <SiteHeader />
      <main className="relative z-10 min-h-svh overflow-x-clip bg-night-950">
        <Starfield />
        <FreshOnReturn><ColorsApp /></FreshOnReturn>
      </main>
      <SiteFooter />
    </>
  );
}
