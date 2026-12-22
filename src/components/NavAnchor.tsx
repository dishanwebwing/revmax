"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import type { NavLink } from "@/lib/site";

type Props = { link: NavLink; className?: string; onClick?: () => void; children?: ReactNode };

/** Uses the matching homepage section when the visitor is already on the homepage, and the full page otherwise. */
export function NavAnchor({ link, className, onClick, children }: Props) {
  const pathname = usePathname();
  const label = children ?? link.label;
  if (pathname === "/" && link.home) return <a href={link.home} className={className} onClick={onClick}>{label}</a>;
  const current = !link.href.includes("#") && link.href !== "/" && pathname.replace(/\/?$/, "/") === link.href;
  return <Link href={link.href} className={className} onClick={onClick} aria-current={current ? "page" : undefined}>{label}</Link>;
}
