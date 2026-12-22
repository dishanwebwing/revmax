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
          <Image src="/art/02-demand.webp" alt="" width={497} height={519} sizes="(min-width: 48rem) 480px, 58vw" quality={90} className="float h-auto w-full" />
        </div>
        <div className={s.body}>
          <p className={s.lead} data-reveal>Higher occupancy does not always translate into higher profits.</p>
          <p className="muted" data-reveal>
            Underpriced rooms, excessive commissions, inventory discrepancies and billing errors can quietly reduce your margins. RevMax
            identifies these gaps and helps you take corrective action.
          </p>
          <p className="muted" data-reveal>
            Occupancy measures the percentage of available rooms sold. Profitability depends on the revenue those rooms earn and the
            expenses involved in running your hotel.
          </p>
        </div>
      </div>
    </section>
  );
}
