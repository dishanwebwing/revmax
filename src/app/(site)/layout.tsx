import { Header } from "@/components/Header";
import { MobileBar } from "@/components/MobileBar";
import { Footer } from "@/components/sections/Closing";
import { RevealObserver } from "@/components/ui/RevealObserver";

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <a href="#main" className="skip btn btn-lime">Skip to content</a>
      <Header />
      <main id="main" tabIndex={-1} className="outline-none">{children}</main>
      <Footer />
      <MobileBar />
      <RevealObserver />
    </>
  );
}
