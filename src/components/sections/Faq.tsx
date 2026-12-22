"use client";

import { Plus } from "lucide-react";
import { useState } from "react";
import { FAQS, SITE } from "@/lib/site";
import s from "./Faq.module.css";

export function Faq() {
  const [open, setOpen] = useState(0);
  return (
    <section id="faq" className="section">
      <div className={`wrap ${s.grid}`}>
        <div className={s.aside}>
          <h2 className="h-section" data-reveal>Frequently asked questions</h2>
          <p className="muted mt-4" data-reveal>
            Have another question? Call{" "}
            <a href={SITE.phoneHref} className="whitespace-nowrap font-semibold text-midnight underline decoration-olive decoration-2 underline-offset-4">
              {SITE.phone}
            </a>
          </p>
        </div>
        <div>
          {FAQS.map((faq, i) => (
            <div key={faq.q} className={s.item}>
              <h3>
                <button type="button" id={`faq-${i}`} aria-expanded={open === i} aria-controls={`faq-panel-${i}`} onClick={() => setOpen(open === i ? -1 : i)}>
                  {faq.q}
                  <Plus size={24} strokeWidth={1.75} aria-hidden="true" />
                </button>
              </h3>
              <div id={`faq-panel-${i}`} role="region" aria-labelledby={`faq-${i}`} className={s.region} data-open={open === i}>
                <div><p className="muted">{faq.a}</p></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
