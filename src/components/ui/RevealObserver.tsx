"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

/**
 * Fades [data-reveal] elements in as they scroll into view.
 * Nothing is hidden until this has run, so the page stays readable if the script never loads.
 */
export function RevealObserver() {
  const pathname = usePathname();
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.setAttribute("data-shown", "");
          observer.unobserve(entry.target);
        }
      },
      { rootMargin: "0px 0px -6% 0px", threshold: 0.05 },
    );
    document.querySelectorAll("[data-reveal]:not([data-shown])").forEach((el) => {
      // Whatever is already on screen, or above it, never flickers.
      if (el.getBoundingClientRect().top < window.innerHeight) el.setAttribute("data-shown", "");
      else observer.observe(el);
    });
    document.documentElement.setAttribute("data-reveal-ready", "");
    return () => observer.disconnect();
  }, [pathname]);
  return null;
}
