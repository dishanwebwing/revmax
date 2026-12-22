"use client";

import { Plus } from "lucide-react";
import Image from "next/image";
import { useState } from "react";
import s from "./Leakage.module.css";

const LEAKS = [
  {
    title: "Underpriced rooms",
    text: "Weekend rooms can sell out early at a fixed rate while comparable hotels charge more for the same dates.",
    check: "We compare your rate history with demand on each date.",
    art: "/art/01-room-pricing.webp", width: 479, height: 511,
  },
  {
    title: "Kitchen and inventory gaps",
    text: "Food may be prepared without a matching point of sale (POS) bill, or stock may leave the store without a record.",
    check: "We match kitchen order tickets, POS bills and stock records.",
    art: "/art/06-cost-control.webp", width: 434, height: 485,
  },
  {
    title: "High OTA commission",
    text: "Guests who would have booked direct may use MakeMyTrip or Booking.com because it is easier.",
    check: "We review your channel mix and your direct booking process.",
    art: "/art/02-demand.webp", width: 497, height: 519,
  },
  {
    title: "Billing discrepancies",
    text: "Vendor invoices can show higher quantities than those delivered, and manual entries can hide the difference.",
    check: "We check vendor invoices against goods received.",
    art: "/art/03-auditing.webp", width: 451, height: 525,
  },
  {
    title: "Unauthorised cancellations",
    text: "Bills may be cancelled after payment without a manager’s approval.",
    check: "We trace each cancelled bill to a recorded reason and an approval.",
    art: "/art/08-room-access.webp", width: 487, height: 495,
  },
  {
    title: "Operational inefficiencies",
    text: "Informal petty cash, stores and shift handover routines can allow small losses to recur every day.",
    check: "We review the daily controls in each department.",
    art: "/art/04-boutique-hotel.webp", width: 392, height: 507,
  },
];

export function Leakage() {
  const [active, setActive] = useState(0);
  // The panel keeps showing the last topic when every row is closed.
  const [shown, setShown] = useState(0);

  return (
    <section id="revenue-leakage" className={`section ${s.leakage}`}>
      <div className={`wrap ${s.grid}`}>
        <div>
          <h2 className={`h-section ${s.head}`} data-reveal>
            Where is your hotel
            <br /> losing money?
          </h2>
          <div className="mt-6 lg:mt-0">
            {LEAKS.map((leak, i) => (
              <div key={leak.title} className={s.item}>
                <h3>
                  <button
                    type="button"
                    id={`leak-${i}`}
                    className={`${s.trigger} h-card`}
                    aria-expanded={active === i}
                    aria-controls={`leak-panel-${i}`}
                    onClick={() => {
                      setActive(active === i ? -1 : i);
                      setShown(i);
                    }}
                  >
                    {leak.title}
                    <Plus size={26} strokeWidth={1.75} aria-hidden="true" />
                  </button>
                </h3>
                <div id={`leak-panel-${i}`} role="region" aria-labelledby={`leak-${i}`} className={s.region} data-open={active === i}>
                  <div className={s.inner}>
                    <p className="muted">{leak.text}</p>
                    <span className={s.check}>{leak.check}</span>
                    <div className={s.inlineArt}>
                      <Image src={leak.art} alt="" width={leak.width} height={leak.height} quality={90} sizes="220px" />
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className={s.panel} aria-hidden="true">
          {LEAKS.map((leak, i) => (
            <div key={leak.art} className={s.picture} data-shown={shown === i}>
              <Image src={leak.art} alt="" width={leak.width} height={leak.height} quality={90} sizes="400px" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
