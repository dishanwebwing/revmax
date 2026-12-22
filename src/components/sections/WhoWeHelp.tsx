import Image from "next/image";
import type { CSSProperties } from "react";
import { EnquiryLink } from "@/components/EnquiryLink";
import { Arrow } from "@/components/ui/Arrow";
import { AUDIENCES } from "@/lib/site";
import s from "./WhoWeHelp.module.css";

export function WhoWeHelp() {
  return (
    <section id="who-we-help" className={`section on-dark ${s.who}`}>
      <Image src="/art/10-section.svg" alt="" width={2000} height={1200} unoptimized className={s.bg} />
      <div className="wrap">
        <h2 className={`h-section ${s.head}`} data-reveal>Who we help</h2>
        <ul className={s.list}>
          {AUDIENCES.map((audience, i) => (
            <li key={audience.slug} id={audience.slug} className={s.item} data-reveal style={{ "--i": i, "--d": `${i * -2.6}s` } as CSSProperties}>
              <div className={`${s.art} float`}>
                <Image src={audience.art} alt="" width={audience.width} height={audience.height} quality={90} sizes="(min-width: 48rem) 320px, 120px" />
              </div>
              <h3>{audience.title}</h3>
              <p>{audience.text}</p>
              <EnquiryLink property={audience.propertyType} className={`btn btn-lime-line ${s.cta}`}>
                {audience.cta} <Arrow />
              </EnquiryLink>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
