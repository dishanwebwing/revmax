import { Check, Phone, Plus } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { EnquiryLink } from "@/components/EnquiryLink";
import { Snapshot } from "@/components/sections/Snapshot";
import { Arrow } from "@/components/ui/Arrow";
import type { EnquiryService } from "@/lib/enquiry";
import { breadcrumbs, jsonLdScript, pageMetadata } from "@/lib/metadata";
import { SERVICE_PAGES } from "@/lib/service-pages";
import { servicePath, SERVICES, SITE } from "@/lib/site";
import s from "./service.module.css";

type Props = { params: Promise<{ slug: string }> };

/** Same rotation as the homepage cards, so each service keeps its colour. */
const TONES = [
  { hero: s.teal, primary: "btn-lime", secondary: "btn-lime-line" },
  { hero: s.grey, primary: "btn-dark", secondary: "btn-line" },
  { hero: s.lime, primary: "btn-dark", secondary: "btn-line" },
];

export const dynamicParams = false;
export const generateStaticParams = () => SERVICES.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const page = SERVICE_PAGES[slug];
  return pageMetadata({ title: page.metaTitle, description: page.metaDescription, path: servicePath(slug) });
}

export default async function ServicePage({ params }: Props) {
  const { slug } = await params;
  const index = SERVICES.findIndex((x) => x.slug === slug);
  const service = SERVICES[index];
  const page = SERVICE_PAGES[slug];
  const tone = TONES[index % TONES.length];
  const enquiry = slug as EnquiryService;
  const related = page.related.map((r) => SERVICES.find((x) => x.slug === r)!);

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        name: service.title,
        description: page.metaDescription,
        url: `${SITE.url}${servicePath(slug)}`,
        provider: { "@type": "ProfessionalService", "@id": `${SITE.url}/#business`, name: SITE.name, telephone: SITE.phone },
        areaServed: SITE.regions.map((name) => ({ "@type": "State", name })),
      },
      breadcrumbs([{ name: "Home", path: "/" }, { name: "Services", path: "/services/" }, { name: service.title, path: servicePath(slug) }]),
    ],
  };

  return (
    <>
      <section className={`${s.hero} ${tone.hero}`} data-hides-bar>
        <div className={`wrap ${s.heroGrid}`}>
          <div className={s.crumbs}>
            <Breadcrumbs items={[{ name: "Home", path: "/" }, { name: "Services", path: "/services/" }, { name: service.title }]} />
          </div>
          <div>
            <h1>{service.title}</h1>
            <p className={s.lead}>{page.lead}</p>
            <p className={s.introText}>{page.intro}</p>
            <div className={s.actions}>
              <EnquiryLink service={enquiry} className={`btn ${tone.primary}`}>{service.cta} <Arrow /></EnquiryLink>
              <a href={SITE.phoneHref} className={`btn ${tone.secondary}`}>Call us <Phone size={19} aria-hidden="true" /></a>
            </div>
          </div>
          <div className={s.art}>
            <Image src={service.art} alt="" width={service.width} height={service.height} quality={90} loading="eager" sizes="(min-width: 48rem) 400px, 220px" unoptimized={service.art.endsWith(".svg")} />
          </div>
        </div>
      </section>

      <section className={`section ${s.review}`}>
        <div className={`wrap ${s.split}`}>
          <h2 className="h-section">{page.reviewTitle}</h2>
          <dl className={s.reviewList}>
            {page.review.map((item) => (
              <div key={item.title} data-reveal>
                <dt>{item.title}</dt>
                <dd className="muted">{item.text}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className={`section ${s.outcomes}`}>
        <div className="wrap">
          <div className={s.columns}>
            {[{ title: page.signsTitle, items: page.signs }, { title: "What you receive", items: page.receive }].map((group) => (
              <div key={group.title} data-reveal>
                <h2 className="h-sub">{group.title}</h2>
                <ul>
                  {group.items.map((item) => <li key={item}><Check size={20} strokeWidth={2.5} aria-hidden="true" />{item}</li>)}
                </ul>
              </div>
            ))}
          </div>
          <div className={s.scope} data-reveal>
            <h2 className="h-sub">{page.scopeTitle}</h2>
            <p>{page.scope}</p>
          </div>
        </div>
      </section>

      <Snapshot
        service={enquiry}
        title="Tell us about your hotel."
        intro="Share a few details and we will contact you to discuss your property and the scope of the work."
      />

      <section className={`section ${s.faq}`}>
        <div className="wrap">
          <div className={s.split}>
            <h2 className="h-section">Questions about this service</h2>
            <div>
              {page.faqs.map((faq) => (
                <details key={faq.q}>
                  <summary>{faq.q}<Plus size={24} strokeWidth={1.75} aria-hidden="true" /></summary>
                  <p className="muted">{faq.a}</p>
                </details>
              ))}
            </div>
          </div>
          <nav className={s.related} aria-label="Related services">
            <h2 className="h-sub">Related services</h2>
            <ul>
              {related.map((x) => (
                <li key={x.slug}><Link href={servicePath(x.slug)} className="arrow-host">{x.title} <Arrow /></Link></li>
              ))}
              <li><Link href="/services/" className="arrow-host">All services <Arrow /></Link></li>
            </ul>
          </nav>
        </div>
      </section>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLdScript(jsonLd)} />
    </>
  );
}
