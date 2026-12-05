import type { Metadata } from "next";
import { FreshOnReturn } from "@/components/shared/fresh-on-return";
import { SiteFooter } from "@/components/shared/site-footer";
import { SiteHeader } from "@/components/shared/site-header";
import { SiamsiApp } from "@/components/siamsi/siamsi-app";
import { Starfield } from "@/components/tarot/starfield";
import { siamsi } from "@/content/site";

export const metadata: Metadata = {
  title: siamsi.metaTitle,
};

export default function SiamsiPage() {
  return (
    <>
      <SiteHeader />
      <main className="relative z-10 min-h-svh overflow-x-clip bg-night-950">
        <Starfield />
        <FreshOnReturn><SiamsiApp /></FreshOnReturn>
      </main>
      <SiteFooter />
    </>
  );
}
