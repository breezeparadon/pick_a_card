import type { Metadata, Viewport } from "next";
import { Chonburi, Mali, Pirata_One } from "next/font/google";
import { CursorTrail } from "@/components/shared/cursor-trail";
import { SmoothScroll } from "@/components/shared/smooth-scroll";
import { Toaster } from "@/components/ui/sonner";
import { brand } from "@/content/site";
import "./globals.css";

const mali = Mali({ variable: "--font-mali", subsets: ["thai", "latin"], weight: ["400", "500", "600"] });
const chonburi = Chonburi({ variable: "--font-chonburi", subsets: ["thai", "latin"], weight: "400" });
const pirata = Pirata_One({ variable: "--font-pirata", subsets: ["latin"], weight: "400" });

export const metadata: Metadata = {
  title: brand.metaTitle,
  description: brand.metaDescription,
};

export const viewport: Viewport = {
  themeColor: "#0b0712",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="th" className={`${mali.variable} ${chonburi.variable} ${pirata.variable}`}>
      <body className="min-h-svh overflow-x-clip">
        <SmoothScroll />
        <CursorTrail />
        {children}
        <Toaster position="top-center" />
      </body>
    </html>
  );
}
