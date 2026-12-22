"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { MouseEvent, ReactNode } from "react";
import { DEFAULT_SERVICE, type EnquiryService, type PropertyType } from "@/lib/enquiry";

export const ENQUIRY_EVENT = "revmax:enquiry";
export type EnquiryRequest = { service?: string; property?: string };

/** Pages that contain the enquiry form themselves. Everywhere else the link opens the contact page. */
const HAS_FORM = /^\/(?:contact\/?|services\/[^/]+\/?)?$/;

type Props = {
  service?: EnquiryService;
  property?: PropertyType;
  className?: string;
  draggable?: boolean;
  onClick?: () => void;
  children: ReactNode;
};

/** Opens the enquiry form with the right service or property type selected, and keeps whatever was already typed. */
export function EnquiryLink({ service, property, onClick, children, ...rest }: Props) {
  const pathname = usePathname();
  const chosen = service ?? (property ? undefined : DEFAULT_SERVICE);
  const params = new URLSearchParams();
  if (chosen) params.set("service", chosen);
  if (property) params.set("property", property);
  const target = `?${params}#enquiry`;

  if (!HAS_FORM.test(pathname)) {
    return <Link href={`/contact/${target}`} onClick={onClick} {...rest}>{children}</Link>;
  }

  const open = (event: MouseEvent<HTMLAnchorElement>) => {
    onClick?.();
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    const form = document.getElementById("enquiry");
    if (!form) return;
    event.preventDefault();
    if (location.search + location.hash !== target) history.pushState(null, "", location.pathname + target);
    window.dispatchEvent(new CustomEvent<EnquiryRequest>(ENQUIRY_EVENT, { detail: { service: chosen, property } }));
    // CSS decides between smooth and instant, so reduced-motion settings are respected.
    form.scrollIntoView();
    // Focusing the heading, not a field, tells screen readers where they are without opening a phone keyboard.
    form.querySelector<HTMLElement>("[data-enquiry-heading]")?.focus({ preventScroll: true });
  };

  return <a href={target} onClick={open} {...rest}>{children}</a>;
}
