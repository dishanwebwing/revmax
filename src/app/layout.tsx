import type { Metadata, Viewport } from "next";
import { DM_Sans, Manrope } from "next/font/google";
import { pageMetadata } from "@/lib/metadata";
import { SITE } from "@/lib/site";
import "./globals.css";

const manrope = Manrope({ subsets: ["latin"], variable: "--font-manrope", display: "swap" });
const dmSans = DM_Sans({ subsets: ["latin"], variable: "--font-dm-sans", display: "swap" });

export const metadata: Metadata = {
  ...pageMetadata({ description: SITE.description, path: "/", socialTitle: "Better decisions. Stronger hotel profits." }),
  metadataBase: new URL(SITE.url),
  title: { default: "Hotel Auditing and Revenue Management | RevMax Hospitality Advisors", template: "%s | RevMax Hospitality Advisors" },
  // Pages set their own canonical, so an unknown address never claims to be the homepage.
  alternates: {},
};

export const viewport: Viewport = { themeColor: "#102225", viewportFit: "cover" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN" data-scroll-behavior="smooth" className={`${manrope.variable} ${dmSans.variable}`}>
      <body>{children}</body>
    </html>
  );
}
