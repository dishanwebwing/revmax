import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { pageMetadata } from "@/lib/metadata";
import { SITE } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  title: "Privacy Information",
  description: "How the RevMax Hospitality Advisors website uses the details you enter in the enquiry form and the revenue calculator.",
  path: "/privacy/",
});

/** States only what this website's code does. It is not a legal policy and makes no promises on the business's behalf. */
const SECTIONS = [
  {
    title: "Enquiry form",
    text: [
      "The form asks for your name, hotel name, town or city, number of rooms, mobile number and the service that interests you. You can also choose a property type.",
      "When you submit the form, the website sends these details to RevMax so that we can contact you about your enquiry. The date and time of the enquiry and a reference number are included.",
      "Details that you have typed but not submitted are not sent to us.",
    ],
  },
  {
    title: "Revenue calculator",
    text: ["The calculator works in your browser. The figures you enter are not sent to RevMax or stored by this website."],
  },
  {
    title: "Cookies and analytics",
    text: ["This website does not set advertising or analytics cookies. The hosting provider may process technical information, such as your IP address, to deliver the website and keep it secure."],
  },
];

export default function PrivacyPage() {
  return (
    <article className="wrap max-w-none pt-3 pb-(--space)">
      <Breadcrumbs items={[{ name: "Home", path: "/" }, { name: "Privacy information" }]} />
      <h1 className="h-section mt-5">Privacy information</h1>
      <p className="mt-6 max-w-[38em]">This page explains how this website uses the information you enter.</p>
      <div className="mt-12 grid max-w-[60rem] gap-10">
        {SECTIONS.map((section) => (
          <section key={section.title} className="grid gap-4 border-t border-(--line) pt-7 md:grid-cols-[14rem_minmax(0,1fr)] md:gap-8">
            <h2 className="h-card">{section.title}</h2>
            <div className="muted grid gap-(--gap-para)">{section.text.map((p) => <p key={p}>{p}</p>)}</div>
          </section>
        ))}
        <section className="grid gap-4 border-t border-(--line) pt-7 md:grid-cols-[14rem_minmax(0,1fr)] md:gap-8">
          <h2 className="h-card">Questions</h2>
          <p className="muted">
            To ask about details you have sent, or to agree confidentiality terms before sharing hotel data, please call{" "}
            <a href={SITE.phoneHref} className="font-semibold whitespace-nowrap text-midnight underline underline-offset-4">{SITE.phone}</a>.
          </p>
        </section>
      </div>
    </article>
  );
}
