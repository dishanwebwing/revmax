import Image from "next/image";
import type { CSSProperties } from "react";
import { Arrow } from "@/components/ui/Arrow";
import { SITE } from "@/lib/site";
import s from "./Hero.module.css";

const i = (n: number) => ({ "--i": n }) as CSSProperties;

export function Hero() {
  return (
    <section id="home" className={`${s.hero} on-dark`}>
      <Image src="/art/09-hero.svg" alt="" width={1500} height={1300} unoptimized loading="eager" className={`${s.art} ${s.artDesktop}`} />
      <Image src="/art/09-hero-mobile.svg" alt="" width={900} height={900} unoptimized loading="eager" className={`${s.art} ${s.artMobile}`} />
      <div className={`wrap ${s.copy}`}>
        <h1 className="h-hero">
          <span className={s.line} style={i(0)}>Better decisions.</span>{" "}
          <span className={s.line} style={i(1)}>
            Stronger <span className={s.accent}>hotel&nbsp;profits.</span>
          </span>
        </h1>
        <p className={`${s.lede} ${s.after}`} style={i(1)}>
          Expert hotel auditing, revenue management and cost control for independent hotels, boutique resorts and hotel groups.
        </p>
        <div className={`${s.actions} ${s.after}`} style={i(2)}>
          <a href="#snapshot" className="btn btn-lime">
            Get free revenue snapshot <Arrow />
          </a>
          <a href="#services" className="btn btn-lime-line">
            Explore our services <Arrow />
          </a>
        </div>
      </div>
      <div className={s.strip}>
        <div className="wrap">
          <span>
            Based in Hubballi<span className={s.stripHide}>, serving hotels across Karnataka, Goa and Maharashtra</span>
          </span>
          <a href={SITE.phoneHref}>{SITE.phone}</a>
        </div>
      </div>
    </section>
  );
}
