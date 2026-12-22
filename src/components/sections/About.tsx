import Image from "next/image";
import { PLACES } from "@/lib/site";
import s from "./About.module.css";

const CREDENTIALS = [
  { title: "Hotel operations", text: "Over 15 years in hotels, rising to General Manager with full profit and loss responsibility." },
  { title: "B.Com", text: "Ledger reconciliation, internal controls, petty cash checks and GST and TDS compliance." },
  { title: "MBA in Marketing", text: "Room pricing, OTA channels, ad spend and the cost of winning each guest." },
];

export function About() {
  return (
    <section id="about" className={`section ${s.about}`}>
      <div className="wrap">
        <div className={s.grid}>
          <div className={s.arch} data-reveal>
            <Image src="/art/09-hero-mobile.svg" alt="" width={900} height={900} unoptimized />
            <span className={s.years}>15+</span>
            <p>years of hotel experience, from the front desk to General Manager</p>
          </div>
          <div>
            <h2 className="h-section" data-reveal>
              Advice from people who have run hotels.
            </h2>
            <div className={s.body} data-reveal>
              <p>
                Our founder has managed front office, F&amp;B, housekeeping and procurement, and has answered to hotel owners for the
                results. That is how we know where bills get altered, where stock goes missing and how food costs creep up.
              </p>
              <p className="muted">
                Traditional accountants understand books. We started RevMax because independent owners also need someone who understands
                how a hotel runs. Our aim is to give them the financial discipline that global hotel chains rely on.
              </p>
            </div>
            <dl className={s.creds} data-reveal>
              {CREDENTIALS.map((item) => (
                <div key={item.title}>
                  <dt>{item.title}</dt>
                  <dd className="muted">{item.text}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
        <div className={s.places} data-reveal>
          <p className="muted">Based in Hubballi, working with hotels in and around these destinations.</p>
          <p>{PLACES.join(", ")}</p>
        </div>
      </div>
    </section>
  );
}
