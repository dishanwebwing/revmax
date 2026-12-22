import type { Metadata, Viewport } from "next";
import { DM_Sans, Manrope } from "next/font/google";
import { SITE } from "@/lib/site";
import "./globals.css";

const manrope = Manrope({ subsets: ["latin"], variable: "--font-manrope", display: "swap" });
const dmSans = DM_Sans({ subsets: ["latin"], variable: "--font-dm-sans", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: { default: "Hotel Auditing and Revenue Management | RevMax Hospitality Advisors", template: "%s | RevMax Hospitality Advisors" },
  description: SITE.description,
  openGraph: { type: "website", locale: "en_IN", siteName: SITE.name, url: "/", title: "Better decisions. Stronger hotel profits.", description: SITE.description },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = { themeColor: "#102225", viewportFit: "cover" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN" data-scroll-behavior="smooth" className={`${manrope.variable} ${dmSans.variable}`}>
      <body>{children}</body>
    </html>
  );
}
