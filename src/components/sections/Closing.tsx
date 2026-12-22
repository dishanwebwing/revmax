import { Phone } from "lucide-react";
import Image from "next/image";
import { Arrow } from "@/components/ui/Arrow";
import { Logo } from "@/components/ui/Logo";
import { SERVICES, SITE } from "@/lib/site";
import s from "./Closing.module.css";

const COMPANY = [
  { label: "Home", href: "/#home" },
  { label: "About us", href: "/#about" },
  { label: "Who we help", href: "/#who-we-help" },
  { label: "How it works", href: "/#how-it-works" },
];
const RESOURCES = [
  { label: "Free revenue snapshot", href: "/#snapshot" },
  { label: "Revenue calculator", href: "/#revenue-calculator" },
  { label: "Sample audit report", href: "/sample-audit-report/" },
  { label: "Common questions", href: "/#faq" },
];

export function FinalCta() {
  return (
    <section className={`${s.cta} on-dark`} aria-labelledby="closing-title">
      <Image src="/art/09-hero-mobile.svg" alt="" width={900} height={900} unoptimized />
      <div className="wrap">
        <h2 id="closing-title" className={s.big} data-reveal>
          Ready to improve <br />your hotel’s <br />performance?
        </h2>
        <div className={s.actions} data-reveal>
          <a href="#snapshot" className="btn btn-lime">Get free revenue snapshot <Arrow /></a>
          <a href={SITE.phoneHref} className="btn btn-lime-line bg-petrol">Call us <Phone size={19} aria-hidden="true" /></a>
        </div>
      </div>
    </section>
  );
}

function Links({ title, links }: { title: string; links: { label: string; href: string }[] }) {
  return (
    <nav aria-label={title}>
      <h2>{title}</h2>
      <ul>
        {links.map((link) => <li key={link.href}><a href={link.href}>{link.label}</a></li>)}
      </ul>
    </nav>
  );
}

export function Footer() {
  return (
    <footer id="contact" className={`${s.footer} on-dark`}>
      <div className="wrap">
        <div className={s.cols}>
          <div className={s.brand}>
            <Logo />
            <p>Hotel auditing, revenue management and cost control for independent hotels, boutique resorts and hotel groups.</p>
          </div>
          <Links title="Company" links={COMPANY} />
          <Links title="Resources" links={RESOURCES} />
          <div className="max-lg:col-span-full">
            <Links title="Services" links={SERVICES.map((x) => ({ label: x.title, href: `/#${x.slug}` }))} />
          </div>
          <div className={s.contact}>
            <h2>Contact</h2>
            <a href={SITE.phoneHref} className={s.phone}>{SITE.phone}</a>
            <p>{SITE.contactName}, Hospitality Advisory</p>
            <p>{SITE.base}<br />Serving Karnataka, Goa and Maharashtra</p>
          </div>
        </div>
        <p className={s.legal}>© 2026 RevMax Hospitality Advisors. All rights reserved.</p>
      </div>
    </footer>
  );
}
