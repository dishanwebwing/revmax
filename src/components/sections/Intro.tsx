import Image from "next/image";
import s from "./Intro.module.css";

export function Intro() {
  return (
    <section id="intro" className={`section ${s.intro}`}>
      <div className={`wrap ${s.grid}`}>
        <h2 className={`h-section ${s.head}`} data-reveal>
          Your hotel is busy.
          <br />
          Is it profitable?
        </h2>
        <div className={s.art} data-reveal>
          <Image src="/art/02-demand.webp" alt="" width={497} height={519} sizes="(min-width: 48rem) 540px, 78vw" quality={90} className="float h-auto w-full" />
        </div>
        <div className={s.body}>
          <p className={s.lead} data-reveal>
            Many owners watch occupancy go up while the bank balance stays flat.
          </p>
          <p className="muted" data-reveal>
            Occupancy counts the rooms you sold. Profit is what is left after underpriced weekends, OTA commission, kitchen losses and
            billing errors. Those losses rarely show on a standard balance sheet, so we go looking for them where they happen.
          </p>
        </div>
      </div>
    </section>
  );
}
