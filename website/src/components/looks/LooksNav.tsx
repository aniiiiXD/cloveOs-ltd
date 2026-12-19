"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import CloveMark from "@/components/clove/CloveMark";
import { BOOKING_URL, BRAND_NAME } from "@/lib/site";
import s from "./looks.module.css";

const LINKS = [
  { label: "Services", href: "/consult" },
  { label: "How it works", href: "/#how" },
  { label: "Demo", href: "/demo" },
  { label: "Team", href: "/about" },
];

// The phone menu also carries the two links that live as buttons on desktop.
const MENU_LINKS = [...LINKS, { label: "Careers", href: "/careers" }, { label: "Docs", href: "/docs" }];

export default function LooksNav() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 8);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  return (
    <header className={`${s.nav} ${scrolled ? s.navScrolled : ""}`}>
      <div className={s.navRow}>
        <Link href="/" className={s.brand} aria-label={`${BRAND_NAME} home`}>
          <CloveMark size={20} />
          <span>{BRAND_NAME}</span>
        </Link>
        <nav className={s.seg} aria-label="Main navigation">
          {LINKS.map(l => (
            <Link key={l.href} href={l.href}>{l.label}</Link>
          ))}
        </nav>
        <div className={s.navRight}>
          <Link href="/careers" className={`${s.pill} ${s.pillGrey} ${s.hideSm}`}>Careers</Link>
          <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer" className={`${s.pill} ${s.pillInk} ${s.hideSm}`}>Book a call</a>
          <details className={s.menu}>
            <summary className={`${s.pill} ${s.pillGrey}`}>Menu</summary>
            <div className={s.menuSheet}>
              {MENU_LINKS.map(l => <Link key={l.href} href={l.href}>{l.label}</Link>)}
              <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer" className={s.menuCta}>Book a call</a>
            </div>
          </details>
        </div>
      </div>
    </header>
  );
}
