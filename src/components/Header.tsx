"use client";

import { ChevronDown, Menu, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { Arrow } from "@/components/ui/Arrow";
import { Logo } from "@/components/ui/Logo";
import { NAV } from "@/lib/site";
import s from "./Header.module.css";

export function Header() {
  const [open, setOpen] = useState<string | null>(null);
  const [expanded, setExpanded] = useState<string | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const nav = useRef<HTMLElement>(null);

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

  useEffect(() => {
    // A menu left open while the window grows past the breakpoint would trap the page.
    const wide = window.matchMedia("(min-width: 80rem)");
    const close = () => wide.matches && dialog.current?.close();
    wide.addEventListener("change", close);
    return () => wide.removeEventListener("change", close);
  }, []);

  const openMenu = () => {
    dialog.current?.showModal();
    document.documentElement.style.overflow = "hidden";
  };
  const closeMenu = () => dialog.current?.close();

  return (
    <header className={`${s.header} on-dark`}>
      <div className={s.bar}>
        <a href="#home" className="justify-self-start">
          <Logo />
        </a>

        <nav ref={nav} aria-label="Main" className={s.nav}>
          <ul className={s.list}>
            {NAV.map((item) =>
              item.children ? (
                <li
                  key={item.label}
                  className={s.item}
                  data-open={open === item.label.replace(/\s/g, "")}
                  onPointerEnter={(e) => e.pointerType === "mouse" && setOpen(item.label.replace(/\s/g, ""))}
                  onPointerLeave={(e) => e.pointerType === "mouse" && setOpen(null)}
                  onBlur={(e) => !e.currentTarget.contains(e.relatedTarget) && setOpen(null)}
                >
                  <button
                    type="button"
                    className={s.link}
                    aria-expanded={open === item.label.replace(/\s/g, "")}
                    aria-controls={`menu-${item.label.replace(/\s/g, "")}`}
                    onClick={(e) => {
                      const id = item.label.replace(/\s/g, "");
                      // Hover has already opened it for mouse users, so only keyboard and touch toggle.
                      const byMouse = (e.nativeEvent as PointerEvent).pointerType === "mouse";
                      setOpen(open === id && !byMouse ? null : id);
                    }}
                  >
                    {item.label}
                    <ChevronDown className={s.chev} strokeWidth={2.5} aria-hidden="true" />
                  </button>
                  <ul id={`menu-${item.label.replace(/\s/g, "")}`} className={s.menu}>
                    {item.children.map((child) => (
                      <li key={child.href}>
                        <a href={child.href} onClick={() => setOpen(null)}>
                          {child.label}
                        </a>
                      </li>
                    ))}
                  </ul>
                </li>
              ) : (
                <li key={item.label} className={s.item}>
                  <a href={item.href} className={s.link}>
                    {item.label}
                  </a>
                </li>
              ),
            )}
          </ul>
        </nav>

        <div className={s.actions}>
          <a href="#revenue-calculator" className="btn btn-sm btn-lime-line">
            Revenue calculator
          </a>
          <a href="#snapshot" className="btn btn-sm btn-lime">
            Get free snapshot
          </a>
        </div>

        <button type="button" className={s.toggle} aria-label="Open menu" aria-haspopup="dialog" onClick={openMenu}>
          <Menu size={28} aria-hidden="true" />
        </button>
      </div>

      <dialog
        ref={dialog}
        className={s.dialog}
        aria-label="Menu"
        onClose={() => {
          document.documentElement.style.overflow = "";
        }}
      >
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
                <li key={item.label}>
                  <button
                    type="button"
                    className={s.mobileLink}
                    aria-expanded={expanded === item.label}
                    onClick={() => setExpanded(expanded === item.label ? null : item.label)}
                  >
                    {item.label}
                    <ChevronDown size={24} aria-hidden="true" />
                  </button>
                  <div className={s.sub} data-open={expanded === item.label}>
                    <ul>
                      {item.children.map((child) => (
                        <li key={child.href}>
                          <a href={child.href} onClick={closeMenu}>
                            {child.label}
                          </a>
                        </li>
                      ))}
                    </ul>
                  </div>
                </li>
              ) : (
                <li key={item.label}>
                  <a href={item.href} className={s.mobileLink} onClick={closeMenu}>
                    {item.label}
                  </a>
                </li>
              ),
            )}
          </ul>
        </nav>
        <div className={s.dialogActions}>
          <a href="#revenue-calculator" className="btn btn-lime-line" onClick={closeMenu}>
            Revenue calculator <Arrow />
          </a>
          <a href="#snapshot" className="btn btn-lime" onClick={closeMenu}>
            Get free snapshot <Arrow />
          </a>
        </div>
      </dialog>
    </header>
  );
}
