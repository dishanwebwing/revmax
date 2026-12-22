import type { CSSProperties } from "react";
import { EnquiryLink } from "@/components/EnquiryLink";
import { Arrow } from "@/components/ui/Arrow";
import { SITE } from "@/lib/site";
import s from "./Hero.module.css";

const i = (n: number) => ({ "--i": n }) as CSSProperties;

export function Hero() {
  return (
    <section id="home" className={`${s.hero} on-dark`} data-hides-bar>
      {/* One picture element, so each device downloads only the artwork it shows. */}
      <picture>
        <source media="(min-width: 64rem), (max-height: 500px) and (orientation: landscape)" srcSet="/art/09-hero.svg" width={1500} height={1300} />
        <img src="/art/09-hero-mobile.svg" alt="" width={900} height={900} fetchPriority="high" className={s.art} />
      </picture>
      <div className={`wrap ${s.copy}`}>
        <h1 className={`h-hero ${s.title}`}>
          <span className={s.line} style={i(0)}>Better decisions.</span>{" "}
          <span className={s.line} style={i(1)}>
            Stronger <span className={s.accent}>hotel&nbsp;profits.</span>
          </span>
        </h1>
        <p className={`${s.lede} ${s.after}`} style={i(1)}>{SITE.summary}</p>
        <div className={`${s.actions} ${s.after}`} style={i(2)}>
          <EnquiryLink className="btn btn-lime">
            <span>Get your free <span className="max-sm:hidden">revenue </span>snapshot</span> <Arrow />
          </EnquiryLink>
          <a href="#services" className="btn btn-lime-line">
            Explore our services <Arrow />
          </a>
        </div>
      </div>
      <div className={s.strip}>
        <div className="wrap">
          <span>
            Based in {SITE.city}<span className={s.stripHide}>, serving hotels in {SITE.coverage}</span>
          </span>
          <a href={SITE.phoneHref}>{SITE.phone}</a>
        </div>
      </div>
    </section>
  );
}
