import type { Metadata } from "next";
import { Header } from "@/components/Header";
import { MobileBar } from "@/components/MobileBar";
import { About } from "@/components/sections/About";
import { Calculator } from "@/components/sections/Calculator";
import { FinalCta, Footer } from "@/components/sections/Closing";
import { Faq } from "@/components/sections/Faq";
import { Hero } from "@/components/sections/Hero";
import { Intro } from "@/components/sections/Intro";
import { Leakage } from "@/components/sections/Leakage";
import { Process } from "@/components/sections/Process";
import { Report } from "@/components/sections/Report";
import { Services } from "@/components/sections/Services";
import { Snapshot } from "@/components/sections/Snapshot";
import { WhoWeHelp } from "@/components/sections/WhoWeHelp";
import { RevealObserver } from "@/components/ui/RevealObserver";
import { FAQS, SERVICES, SITE } from "@/lib/site";

export const metadata: Metadata = { alternates: { canonical: "/" } };

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "ProfessionalService",
      "@id": `${SITE.url}/#business`,
      name: SITE.name,
      url: `${SITE.url}/`,
      telephone: SITE.phone,
      description: SITE.description,
      address: { "@type": "PostalAddress", addressLocality: "Hubballi", addressRegion: "Karnataka", addressCountry: "IN" },
      areaServed: SITE.regions.map((name) => ({ "@type": "State", name })),
      makesOffer: SERVICES.map((x) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name: x.title, description: x.text } })),
    },
    { "@type": "WebSite", "@id": `${SITE.url}/#website`, url: `${SITE.url}/`, name: SITE.name, publisher: { "@id": `${SITE.url}/#business` } },
    { "@type": "FAQPage", mainEntity: FAQS.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) },
  ],
};

export default function HomePage() {
  return (
    <>
      <a href="#main" className="skip btn btn-lime">Skip to content</a>
      <Header />
      <main id="main">
        <Hero />
        <Intro />
        <Services />
        <WhoWeHelp />
        <Leakage />
        <Calculator />
        <Process />
        <About />
        <Report />
        <Snapshot />
        <Faq />
        <FinalCta />
      </main>
      <Footer />
      <MobileBar />
      <RevealObserver />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
    </>
  );
}
