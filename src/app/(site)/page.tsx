import type { Metadata } from "next";
import { About } from "@/components/sections/About";
import { Calculator } from "@/components/sections/Calculator";
import { FinalCta } from "@/components/sections/Closing";
import { Faq } from "@/components/sections/Faq";
import { Hero } from "@/components/sections/Hero";
import { Intro } from "@/components/sections/Intro";
import { Leakage } from "@/components/sections/Leakage";
import { Process } from "@/components/sections/Process";
import { Report } from "@/components/sections/Report";
import { Services } from "@/components/sections/Services";
import { Snapshot } from "@/components/sections/Snapshot";
import { WhoWeHelp } from "@/components/sections/WhoWeHelp";
import { jsonLdScript } from "@/lib/metadata";
import { FAQS, servicePath, SERVICES, SITE } from "@/lib/site";

export const metadata: Metadata = { alternates: { canonical: "/" } };

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "ProfessionalService",
      "@id": `${SITE.url}/#business`,
      name: SITE.name,
      url: `${SITE.url}/`,
      image: `${SITE.url}/opengraph-image.png`,
      telephone: SITE.phone,
      description: SITE.description,
      address: { "@type": "PostalAddress", addressLocality: SITE.city, addressRegion: SITE.state, addressCountry: "IN" },
      areaServed: SITE.regions.map((name) => ({ "@type": "State", name })),
      makesOffer: SERVICES.map((x) => ({
        "@type": "Offer",
        itemOffered: { "@type": "Service", name: x.title, description: x.text, url: `${SITE.url}${servicePath(x.slug)}` },
      })),
    },
    { "@type": "WebSite", "@id": `${SITE.url}/#website`, url: `${SITE.url}/`, name: SITE.name, inLanguage: "en-IN", publisher: { "@id": `${SITE.url}/#business` } },
    { "@type": "FAQPage", mainEntity: FAQS.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) },
  ],
};

export default function HomePage() {
  return (
    <>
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
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLdScript(jsonLd)} />
    </>
  );
}
