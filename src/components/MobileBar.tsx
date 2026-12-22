"use client";

import { Phone } from "lucide-react";
import { useEffect, useState } from "react";
import { Arrow } from "@/components/ui/Arrow";
import { SITE } from "@/lib/site";

/** Phone-only enquiry bar. Hidden wherever the page already shows the same action. */
export function MobileBar() {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const seen = new Set<Element>();
    const targets = ["home", "revenue-calculator", "snapshot", "contact"].flatMap((id) => document.getElementById(id) ?? []);
    const cta = document.querySelector('[aria-labelledby="closing-title"]');
    if (cta) targets.push(cta as HTMLElement);
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) seen.add(entry.target);
        else seen.delete(entry.target);
      }
      setVisible(seen.size === 0);
    });
    targets.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <div
      inert={!visible}
      className={`fixed inset-x-0 bottom-0 z-40 flex gap-2 border-t border-white/10 bg-midnight px-[18px] pt-2.5 pb-[calc(10px+env(safe-area-inset-bottom))] transition-transform duration-300 md:hidden ${visible ? "translate-y-0" : "translate-y-full"}`}
    >
      <a href="#snapshot" className="btn btn-sm btn-lime flex-1">Get free snapshot <Arrow /></a>
      <a href={SITE.phoneHref} aria-label={`Call ${SITE.phone}`} className="btn btn-sm btn-lime-line on-dark w-[52px] justify-center px-0">
        <Phone size={20} aria-hidden="true" />
      </a>
    </div>
  );
}
