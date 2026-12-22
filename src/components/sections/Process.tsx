import Image from "next/image";
import type { CSSProperties } from "react";
import s from "./Process.module.css";

const STEPS = [
  { title: "Understand your property", text: "We understand your property, including its rooms, outlets, seasons and priorities.", art: "/art/04-boutique-hotel.webp", width: 392, height: 507 },
  { title: "Review your data", text: "We review OTA data, room rate history, bills and daily ledgers.", art: "/art/03-auditing.webp", width: 451, height: 525 },
  { title: "Identify opportunities", text: "We show you where margins are under pressure and which actions matter most.", art: "/art/02-demand.webp", width: 497, height: 519 },
  { title: "Implement improvements", text: "We support your team in updating rates, controls and booking channels.", art: "/art/07-growth.webp", width: 437, height: 481 },
];

export function Process() {
  return (
    <section id="how-it-works" className={`section ${s.process}`}>
      <div className="wrap">
        <h2 className={`h-section ${s.head}`} data-reveal>
          From insight
          <br /> to action.
        </h2>
        <ol className={s.steps}>
          {STEPS.map((step, i) => (
            <li key={step.title} className={s.step} data-reveal style={{ "--i": i } as CSSProperties}>
              <div className={s.art}>
                <Image src={step.art} alt="" width={step.width} height={step.height} quality={90} sizes="(min-width: 64rem) 300px, 104px" />
              </div>
              <span className={s.tread} aria-hidden="true" />
              <div className={s.copy}>
                <span className={s.num} aria-hidden="true">0{i + 1}</span>
                <h3 className="h-card">{step.title}</h3>
                <p className="muted">{step.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
