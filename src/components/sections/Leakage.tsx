"use client";

import { Plus } from "lucide-react";
import { AnimatePresence, domAnimation, LazyMotion, MotionConfig } from "motion/react";
import * as m from "motion/react-m";
import Image from "next/image";
import { useState } from "react";
import s from "./Leakage.module.css";

const LEAKS = [
  {
    title: "Underpriced rooms",
    text: "Weekend rooms sell out early at a flat rate while nearby hotels charge more for the same dates.",
    check: "We compare your rate history with demand on each date.",
    art: "/art/01-room-pricing.webp", width: 479, height: 511,
  },
  {
    title: "Kitchen and inventory gaps",
    text: "Food leaves the kitchen on a ticket that never becomes a bill, or stock leaves the store with no record.",
    check: "We match kitchen tickets, POS bills and store stock.",
    art: "/art/06-cost-control.webp", width: 434, height: 485,
  },
  {
    title: "High OTA commission",
    text: "Guests who would have booked direct go through MMT or Booking.com because your own booking path is harder.",
    check: "We review your channel mix and your direct booking journey.",
    art: "/art/02-demand.webp", width: 497, height: 519,
  },
  {
    title: "Billing discrepancies",
    text: "Vendors bill for more than they delivered, and manual entries hide the difference.",
    check: "We check vendor invoices against goods received.",
    art: "/art/03-auditing.webp", width: 451, height: 525,
  },
  {
    title: "Unauthorized cancellations",
    text: "Bills are cancelled after the guest has paid, with nobody asked to approve it.",
    check: "We trace every cancelled bill to a reason and a sign-off.",
    art: "/art/08-room-access.webp", width: 487, height: 495,
  },
  {
    title: "Operational inefficiencies",
    text: "Petty cash, stores and shift handovers run on habit, so small losses repeat every day.",
    check: "We review daily controls in each department.",
    art: "/art/04-boutique-hotel.webp", width: 392, height: 507,
  },
];

export function Leakage() {
  const [active, setActive] = useState(0);
  // The panel keeps showing the last topic when every row is closed.
  const [shown, setShown] = useState(0);
  const current = LEAKS[shown];

  return (
    <section id="revenue-leakage" className={`section ${s.leakage}`}>
      <div className={`wrap ${s.grid}`}>
        <div>
          <h2 className={`h-section ${s.head}`} data-reveal>
            Where is your hotel
            <br /> losing money?
          </h2>
          <div className="mt-9 lg:mt-0">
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
          <MotionConfig reducedMotion="user">
            <LazyMotion features={domAnimation} strict>
              <AnimatePresence initial={false}>
                <m.div
                  key={current.art}
                  initial={{ opacity: 0, y: 48, rotate: 4 }}
                  animate={{ opacity: 1, y: 0, rotate: 0 }}
                  exit={{ opacity: 0, y: -36, rotate: -3 }}
                  transition={{ duration: 0.55, ease: [0.22, 0.8, 0.24, 1] }}
                >
                  <Image src={current.art} alt="" width={current.width} height={current.height} quality={90} sizes="440px" />
                </m.div>
              </AnimatePresence>
            </LazyMotion>
          </MotionConfig>
        </div>
      </div>
    </section>
  );
}
