import Image from "next/image";
import Link from "next/link";
import { Destinations } from "@/components/Destinations";
import { Arrow } from "@/components/ui/Arrow";
import { CREDENTIALS, SITE } from "@/lib/site";
import s from "./About.module.css";

export function ExperienceArch() {
  return (
    <div className={s.arch} data-reveal>
      <Image src="/art/09-hero-mobile.svg" alt="" width={900} height={900} unoptimized />
      <span className={s.years}>15+</span>
      <p>years of hotel experience, from the front desk to General Manager</p>
    </div>
  );
}

export function Credentials() {
  return (
    <dl className={s.creds} data-reveal>
      {CREDENTIALS.map((item) => (
        <div key={item.title}>
          <dt>{item.title}</dt>
          <dd className="muted">{item.text}</dd>
        </div>
      ))}
    </dl>
  );
}

export function About() {
  return (
    <section id="about" className={`section ${s.about}`}>
      <div className="wrap">
        <div className={s.grid}>
          <ExperienceArch />
          <div>
            <h2 className="h-section" data-reveal>Advice grounded in hotel operations.</h2>
            <div className={s.body} data-reveal>
              <p>
                Our founder has managed front office, food and beverage, housekeeping and procurement teams, and has been accountable to
                hotel owners for profit and loss.
              </p>
              <p className="muted">
                RevMax combines that experience with financial and marketing expertise, so our recommendations reflect how a hotel runs as
                well as what its accounts show.
              </p>
            </div>
            <Credentials />
            <Link href="/about/" className={`btn btn-line ${s.more}`}>About RevMax <Arrow /></Link>
          </div>
        </div>
        <div className={s.places} data-reveal>
          <p className="h-sub font-display">Based in {SITE.city}, working with hotels in {SITE.coverage}.</p>
          <Destinations />
        </div>
      </div>
    </section>
  );
}
