import type { Metadata } from "next";
import Image from "next/image";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { Destinations } from "@/components/Destinations";
import { Credentials, ExperienceArch } from "@/components/sections/About";
import { FinalCta } from "@/components/sections/Closing";
import { breadcrumbs, jsonLdScript, pageMetadata } from "@/lib/metadata";
import { SITE } from "@/lib/site";
import s from "./about.module.css";

export const metadata: Metadata = pageMetadata({
  title: "About Us",
  description: "RevMax Hospitality Advisors is a hotel advisory firm based in Hubballi, founded by a former hotel General Manager with more than 15 years of experience.",
  path: "/about/",
});

const PRINCIPLES = [
  { title: "Begin with the records", text: "We work from your bookings, rates, bills and ledgers, so each finding can be traced to its source." },
  { title: "Explain every estimate", text: "We show how an amount was calculated and state clearly when it needs further investigation." },
  { title: "Keep it practical", text: "Recommendations must be realistic for the team that will carry them out on every shift." },
];

export default function AboutPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "AboutPage", url: `${SITE.url}/about/`, name: `About ${SITE.name}`, about: { "@type": "ProfessionalService", "@id": `${SITE.url}/#business`, name: SITE.name, telephone: SITE.phone } },
      breadcrumbs([{ name: "Home", path: "/" }, { name: "About us", path: "/about/" }]),
    ],
  };
  return (
    <>
      <section className={s.top}>
        <Image src="/art/09-hero.svg" alt="" width={1500} height={1300} unoptimized loading="eager" />
        <div className="wrap">
          <Breadcrumbs items={[{ name: "Home", path: "/" }, { name: "About us" }]} />
          <h1>Hotel experience with financial discipline.</h1>
          <p>
            {SITE.name} helps independent hotels, boutique resorts and hotel groups understand where their revenue goes and how to improve
            what remains.
          </p>
        </div>
      </section>

      <section className={`section ${s.story}`}>
        <div className={`wrap ${s.grid}`}>
          <div>
            <h2 className="h-section" data-reveal>From the front desk to General Manager</h2>
            <div className={s.text} data-reveal>
              <p>
                RevMax was founded by a former hotel General Manager with more than 15 years of experience in the industry. That career
                included managing front office, food and beverage, housekeeping and procurement, with full profit and loss responsibility.
              </p>
              <p className="muted">
                The firm was created to fill a gap. Independent owners often have an accountant for their books and a team for their guests,
                but no one who connects the two. Knowing how a hotel runs helps us understand what its figures are showing.
              </p>
              <p className="muted">
                Our aim is to give independent properties the financial discipline and revenue planning that large hotel chains apply across
                their own portfolios.
              </p>
            </div>
          </div>
          <div><ExperienceArch /></div>
        </div>
      </section>

      <section className={`section ${s.expertise}`}>
        <div className={`wrap ${s.wide}`}>
          <h2 className="h-section" data-reveal>Three areas of expertise</h2>
          <Credentials />
        </div>
      </section>

      <section className={`section ${s.principles}`}>
        <div className="wrap">
          <h2 className="h-section" data-reveal>How we approach our work</h2>
          <ul>
            {PRINCIPLES.map((p) => (
              <li key={p.title} data-reveal><h3>{p.title}</h3><p className="muted">{p.text}</p></li>
            ))}
          </ul>
        </div>
      </section>

      <section className={`section ${s.coverage}`}>
        <div className={`wrap ${s.wide}`}>
          <div data-reveal>
            <h2 className="h-section">Where we work</h2>
            <p className="muted mt-3 mb-5 max-w-[28em]">
              We are based in {SITE.city}, {SITE.state}, and work with hotels in {SITE.coverage}, including these destinations.
            </p>
          </div>
          <Destinations />
        </div>
      </section>
      <FinalCta />
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLdScript(jsonLd)} />
    </>
  );
}
