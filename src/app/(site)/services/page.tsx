import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { EnquiryLink } from "@/components/EnquiryLink";
import { FinalCta } from "@/components/sections/Closing";
import { Arrow } from "@/components/ui/Arrow";
import type { EnquiryService } from "@/lib/enquiry";
import { breadcrumbs, jsonLdScript, pageMetadata } from "@/lib/metadata";
import { servicePath, SERVICES } from "@/lib/site";
import s from "./services.module.css";

export const metadata: Metadata = pageMetadata({
  title: "Hotel Advisory Services",
  description: "Compare RevMax services: hotel revenue management, night auditing, food cost control, demand forecasting, OTA management, operations and compliance.",
  path: "/services/",
});

/** The question an owner is likely to be asking, so the right service is easier to recognise. */
const QUESTIONS: Record<string, string> = {
  "revenue-management": "Are our rooms priced correctly?",
  "hotel-auditing": "Do our bills, payments and records agree?",
  "cost-control": "Why do our food costs keep changing?",
  "demand-forecasting": "Which dates should we prepare for?",
  "ota-management": "What does each booking channel cost us?",
  "operational-performance": "Why do the same problems keep returning?",
  "compliance-auditing": "Are our records complete and up to date?",
};

export default function ServicesPage() {
  const jsonLd = { "@context": "https://schema.org", "@graph": [breadcrumbs([{ name: "Home", path: "/" }, { name: "Services", path: "/services/" }])] };
  return (
    <>
      <section className={s.top} data-hides-bar>
        <div className="wrap">
          <Breadcrumbs items={[{ name: "Home", path: "/" }, { name: "Services" }]} />
          <h1>Find the right support for your hotel.</h1>
          <p>Begin with the question that concerns you most. Each service can be requested separately or combined with another.</p>
        </div>
      </section>
      <section className={s.list} aria-label="All services">
        <div className="wrap">
          {SERVICES.map((service) => (
            <article key={service.slug} className={s.row}>
              <Image src={service.art} alt="" width={service.width} height={service.height} quality={90} sizes="150px" unoptimized={service.art.endsWith(".svg")} />
              <div>
                <p className={s.question}>{QUESTIONS[service.slug]}</p>
                <h2 className="h-sub"><Link href={servicePath(service.slug)}>{service.title}</Link></h2>
                <p className="muted">{service.text}</p>
              </div>
              <div className={`${s.actions} max-lg:col-start-2`}>
                <EnquiryLink service={service.slug as EnquiryService} className="btn btn-sm btn-dark">{service.cta} <Arrow /></EnquiryLink>
                <Link href={servicePath(service.slug)} className={s.more}>Learn more<span className="sr-only"> about {service.title}</span></Link>
              </div>
            </article>
          ))}
        </div>
      </section>
      <FinalCta />
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLdScript(jsonLd)} />
    </>
  );
}
