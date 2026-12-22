import { Phone } from "lucide-react";
import type { Metadata } from "next";
import { Snapshot } from "@/components/sections/Snapshot";
import { breadcrumbs, jsonLdScript, pageMetadata } from "@/lib/metadata";
import { SITE } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  title: "Contact Us",
  description: "Contact RevMax Hospitality Advisors in Hubballi about hotel auditing, revenue management or cost control. Call +91 99165 59481 or send an enquiry.",
  path: "/contact/",
});

export default function ContactPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "ContactPage", url: `${SITE.url}/contact/`, name: `Contact ${SITE.name}`, about: { "@type": "ProfessionalService", "@id": `${SITE.url}/#business`, name: SITE.name, telephone: SITE.phone } },
      breadcrumbs([{ name: "Home", path: "/" }, { name: "Contact", path: "/contact/" }]),
    ],
  };
  return (
    <>
      <Snapshot
        headingLevel={1}
        service="general-consultation"
        title="Let’s discuss your hotel."
        intro="Tell us about your property and the support you need. We will contact you on the mobile number you provide."
      />
      <section className="section" aria-labelledby="direct-title">
        <div className="wrap grid gap-6 sm:grid-cols-2 lg:grid-cols-[5fr_3fr_4fr] lg:gap-16">
          <div className="sm:max-lg:col-span-2">
            <h2 id="direct-title" className="h-section">Prefer to speak to us?</h2>
            <a href={SITE.phoneHref} className="btn btn-dark mt-6">{SITE.phone} <Phone size={19} aria-hidden="true" /></a>
          </div>
          <div className="border-t border-(--line) pt-4">
            <h3 className="font-semibold">Your contact</h3>
            <p className="muted mt-1">{SITE.contactName}<br />{SITE.contactRole}</p>
          </div>
          <div className="border-t border-(--line) pt-4">
            <h3 className="font-semibold">Location and coverage</h3>
            <p className="muted mt-1">{SITE.city}, {SITE.state}<br />Serving hotels in {SITE.coverage}</p>
          </div>
        </div>
      </section>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLdScript(jsonLd)} />
    </>
  );
}
