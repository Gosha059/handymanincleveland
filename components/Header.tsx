"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Menu, X, Phone } from "lucide-react";
import { displayPhone, phone } from "../lib/business";
import { Brand, SocialLinks } from "./Brand";

const routes = [
  ["Home", "/"],
  ["Services", "/services/"],
  ["Prices", "/prices/"],
  ["Blog", "/blog/"],
  ["Contact", "/contact/"],
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  const header = useRef<HTMLElement>(null);
  const pathname = usePathname();

  useEffect(() => {
    if (!open) return;
    const desktop = window.matchMedia("(min-width: 901px)");
    function close() { setOpen(false); }
    function outside(event: Event) {
      if (!(event.target instanceof Node)) return;
      if (!header.current?.contains(event.target)) close();
    }
    function escape(event: KeyboardEvent) {
      if (event.key === "Escape") {
        close();
        toggle.current?.focus();
      }
    }
    desktop.addEventListener("change", close);
    document.addEventListener("keydown", escape);
    document.addEventListener("pointerdown", outside);
    document.addEventListener("focusin", outside);
    return () => {
      desktop.removeEventListener("change", close);
      document.removeEventListener("keydown", escape);
      document.removeEventListener("pointerdown", outside);
      document.removeEventListener("focusin", outside);
    };
  }, [open]);

  return (
    <header className="site-header" ref={header} onClick={event => {
      if (event.target instanceof Element && event.target.closest("a")) setOpen(false);
    }}>
      <div className="wrap header-row">
        <Brand />
        <button className="burger" type="button" ref={toggle} aria-controls="main-nav"
          aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open}
          onClick={() => setOpen(!open)}>
          {open ? <X /> : <Menu />}
        </button>
        <nav id="main-nav" data-open={open} aria-label="Main navigation">
          {routes.map(([title, href]) => (
            <Link key={href} href={href} aria-current={pathname === href ? "page" : undefined}>
              {title}
            </Link>
          ))}
          <div className="mobile-contact">
            <a href={"tel:" + phone}>{displayPhone}</a>
            <SocialLinks />
          </div>
        </nav>
        <div className="header-actions">
          <a className="phone-link" href={"tel:" + phone} aria-label={"Call " + displayPhone}>
            <Phone size={18} strokeWidth={2.3} /><span>{displayPhone}</span>
          </a>
          <SocialLinks />
        </div>
      </div>
    </header>
  );
}
