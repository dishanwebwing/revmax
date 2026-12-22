"use client";

import { ChevronDown, Menu, X } from "lucide-react";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, type MouseEvent } from "react";
import { EnquiryLink } from "@/components/EnquiryLink";
import { NavAnchor } from "@/components/NavAnchor";
import { Arrow } from "@/components/ui/Arrow";
import { Logo } from "@/components/ui/Logo";
import { NAV, type NavItem } from "@/lib/site";
import s from "./Header.module.css";

const HOME = { label: "Home", href: "/", home: "#home" };
const CALCULATOR = { label: "Revenue calculator", href: "/#revenue-calculator", home: "#revenue-calculator" };

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState<string | null>(null);
  const [expanded, setExpanded] = useState<string | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const nav = useRef<HTMLElement>(null);

  const isCurrent = (item: NavItem) =>
    item.children ? item.children.some((c) => !c.href.includes("#") && c.href === pathname) || (item.id === "services" && pathname.startsWith("/services/")) : item.href === pathname;

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      if (nav.current?.contains(document.activeElement)) {
        nav.current.querySelector<HTMLButtonElement>(`[aria-controls="menu-${open}"]`)?.focus();
      }
      setOpen(null);
    };
    const onDown = (event: PointerEvent) => {
      if (!nav.current?.contains(event.target as Node)) setOpen(null);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onDown);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onDown);
    };
  }, [open]);

  const unlock = () => {
    document.documentElement.style.overflow = "";
  };
  const openMenu = (event: MouseEvent<HTMLButtonElement>) => {
    // Safari does not focus a clicked button, so without this the dialog could not hand focus back to it.
    event.currentTarget.focus({ preventScroll: true });
    dialog.current?.showModal();
    document.documentElement.style.overflow = "hidden";
  };
  // Unlocked at once, not on the later close event, so a link can start scrolling the page straight away.
  const closeMenu = () => {
    unlock();
    dialog.current?.close();
  };

  useEffect(() => {
    // A menu left open while the window grows past the breakpoint would trap the page.
    const wide = window.matchMedia("(min-width: 80rem)");
    const close = () => {
      if (wide.matches) dialog.current?.close();
    };
    wide.addEventListener("change", close);
    return () => {
      wide.removeEventListener("change", close);
      unlock();
    };
  }, []);

  return (
    <header className={`${s.header} on-dark`}>
      <div className={s.bar}>
        <NavAnchor link={HOME} className="justify-self-start"><Logo /></NavAnchor>

        <nav ref={nav} aria-label="Main" className={s.nav}>
          <ul className={s.list}>
            {NAV.map((item) =>
              item.children ? (
                <li
                  key={item.id}
                  className={s.item}
                  data-open={open === item.id}
                  onPointerEnter={(e) => e.pointerType === "mouse" && setOpen(item.id)}
                  onPointerLeave={(e) => e.pointerType === "mouse" && setOpen(null)}
                  onBlur={(e) => !e.currentTarget.contains(e.relatedTarget) && setOpen(null)}
                >
                  <button
                    type="button"
                    className={s.link}
                    data-current={isCurrent(item)}
                    aria-expanded={open === item.id}
                    aria-controls={`menu-${item.id}`}
                    onClick={(e) => {
                      // Hover has already opened it for mouse users, so only keyboard and touch toggle.
                      const byMouse = (e.nativeEvent as PointerEvent).pointerType === "mouse";
                      setOpen(open === item.id && !byMouse ? null : item.id);
                    }}
                  >
                    {item.label}
                    <ChevronDown className={s.chev} strokeWidth={2.5} aria-hidden="true" />
                  </button>
                  <ul id={`menu-${item.id}`} className={s.menu}>
                    {item.children.map((child) => (
                      <li key={child.label}><NavAnchor link={child} onClick={() => setOpen(null)} /></li>
                    ))}
                  </ul>
                </li>
              ) : (
                <li key={item.id} className={s.item} data-current={isCurrent(item)}>
                  <NavAnchor link={item} className={s.link} />
                </li>
              ),
            )}
          </ul>
        </nav>

        <div className={s.actions}>
          <NavAnchor link={CALCULATOR} className="btn btn-sm btn-lime-line" />
          <EnquiryLink className="btn btn-sm btn-lime">Free snapshot</EnquiryLink>
        </div>

        <button type="button" className={s.toggle} aria-label="Open menu" aria-haspopup="dialog" onClick={openMenu}>
          <Menu size={28} aria-hidden="true" />
        </button>
      </div>

      <dialog ref={dialog} className={s.dialog} aria-label="Menu" onClose={unlock}>
        <div className={s.dialogBar}>
          <Logo />
          <button type="button" className={s.toggle} aria-label="Close menu" onClick={closeMenu}>
            <X size={28} aria-hidden="true" />
          </button>
        </div>
        <nav aria-label="Mobile">
          <ul className={s.mobileList}>
            {NAV.map((item) =>
              item.children ? (
                <li key={item.id}>
                  <button
                    type="button"
                    className={s.mobileLink}
                    aria-expanded={expanded === item.id}
                    aria-controls={`mobile-${item.id}`}
                    onClick={() => setExpanded(expanded === item.id ? null : item.id)}
                  >
                    {item.label}
                    <ChevronDown size={24} aria-hidden="true" />
                  </button>
                  <div id={`mobile-${item.id}`} className={s.sub} data-open={expanded === item.id}>
                    <ul>
                      {item.children.map((child) => (
                        <li key={child.label}><NavAnchor link={child} onClick={closeMenu} /></li>
                      ))}
                    </ul>
                  </div>
                </li>
              ) : (
                <li key={item.id}><NavAnchor link={item} className={s.mobileLink} onClick={closeMenu} /></li>
              ),
            )}
          </ul>
        </nav>
        <div className={s.dialogActions}>
          <NavAnchor link={CALCULATOR} className="btn btn-lime-line" onClick={closeMenu}>Revenue calculator <Arrow /></NavAnchor>
          <EnquiryLink className="btn btn-lime" onClick={closeMenu}>Get your free snapshot <Arrow /></EnquiryLink>
        </div>
      </dialog>
    </header>
  );
}
