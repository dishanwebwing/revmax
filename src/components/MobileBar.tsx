"use client";

import { Phone } from "lucide-react";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { EnquiryLink } from "@/components/EnquiryLink";
import { Arrow } from "@/components/ui/Arrow";
import { SITE } from "@/lib/site";

/** Phone-only enquiry bar. Anything marked data-hides-bar already offers the same action, so the bar steps aside. */
export function MobileBar() {
  const pathname = usePathname();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const seen = new Set<Element>();
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) seen.add(entry.target);
        else seen.delete(entry.target);
      }
      setVisible(seen.size === 0);
    });
    document.querySelectorAll("[data-hides-bar]").forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [pathname]);

  return (
    <nav aria-label="Quick actions"
      inert={!visible}
      data-mobile-bar
      className={`fixed inset-x-0 bottom-0 z-40 flex gap-2 border-t border-white/10 bg-midnight px-[18px] pt-2.5 pb-[calc(10px+env(safe-area-inset-bottom))] transition-transform duration-300 md:hidden print:hidden ${visible ? "translate-y-0" : "translate-y-full"}`}
    >
      <EnquiryLink className="btn btn-sm btn-lime flex-1">Get your free snapshot <Arrow /></EnquiryLink>
      <a href={SITE.phoneHref} aria-label={`Call ${SITE.phone}`} className="btn btn-sm btn-lime-line on-dark w-[52px] justify-center px-0">
        <Phone size={20} aria-hidden="true" />
      </a>
    </nav>
  );
}
