import { Phone } from "lucide-react";
import Image from "next/image";
import { EnquiryLink } from "@/components/EnquiryLink";
import { NavAnchor } from "@/components/NavAnchor";
import { Arrow } from "@/components/ui/Arrow";
import { Logo } from "@/components/ui/Logo";
import { FOOTER_NAV, SITE } from "@/lib/site";
import s from "./Closing.module.css";

export function FinalCta() {
  return (
    <section className={`${s.cta} on-dark`} aria-labelledby="closing-title" data-hides-bar>
      <Image src="/art/09-hero-mobile.svg" alt="" width={900} height={900} unoptimized />
      <div className="wrap">
        <h2 id="closing-title" className={s.big} data-reveal>Ready to improve your hotel’s performance?</h2>
        <div className={s.actions} data-reveal>
          <EnquiryLink className="btn btn-lime">
            <span>Get your free <span className="max-sm:hidden">revenue </span>snapshot</span> <Arrow />
          </EnquiryLink>
          <a href={SITE.phoneHref} className="btn btn-lime-line bg-petrol">Call us <Phone size={19} aria-hidden="true" /></a>
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer id="contact" className={`${s.footer} on-dark`} data-hides-bar>
      <div className="wrap">
        <div className={s.cols}>
          <div className={s.brand}>
            <Logo />
            <p>{SITE.summary}</p>
          </div>
          {FOOTER_NAV.map((group) => (
            <nav key={group.title} aria-label={group.title} className={group.wide ? s.wide : undefined}>
              <h2>{group.title}</h2>
              <ul>
                {group.links.map((link) => <li key={link.label}><NavAnchor link={link} /></li>)}
              </ul>
            </nav>
          ))}
          <div className={s.contact}>
            <h2>Contact</h2>
            <a href={SITE.phoneHref} className={s.phone}>{SITE.phone}</a>
            <p>{SITE.contactName}, {SITE.contactRole}</p>
            <p>{SITE.city}, {SITE.state}</p>
            <p>Serving {SITE.coverage}</p>
          </div>
        </div>
        <p className={s.legal}>© {new Date().getFullYear()} {SITE.name}. All rights reserved.</p>
      </div>
    </footer>
  );
}
