"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { CONTACT_EMAIL, CONTACT_MAILTO } from "@/lib/site";
import s from "./looks.module.css";

const COLS: { h: string; l: [string, string][] }[] = [
  { h: "Product", l: [["How it works", "/#how"], ["Demo", "/demo"], ["API catalog", "/models"]] },
  { h: "Services", l: [["Advise", "/consult"], ["Build", "/consult"], ["Run", "/consult"]] },
  { h: "Company", l: [["About", "/about"], ["Careers", "/careers"]] },
  { h: "Docs", l: [["Quickstart", "/docs/quickstart"], ["API reference", "/docs"]] },
];

/** Link columns: accordions on phones, always open from 720px. */
export default function FooterCols() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 720px)");
    const sync = () => ref.current?.querySelectorAll("details").forEach(d => (d.open = mq.matches));
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);
  return (
    <div ref={ref} className={s.footCols}>
      {COLS.map(c => (
        <details key={c.h} className={s.footCol}>
          <summary className={s.mono}>{c.h}</summary>
          <ul>
            {c.l.map(([label, href]) => (
              <li key={label}><Link href={href}>{label}</Link></li>
            ))}
          </ul>
        </details>
      ))}
      <p className={`${s.mono} ${s.footMail}`}><a href={CONTACT_MAILTO}>{CONTACT_EMAIL}</a></p>
    </div>
  );
}
