"use client";

import { useEffect, useState } from "react";
import s from "./looks.module.css";

// Each beat is set in its own typeface; the last one stays.
const BEATS = [
  { text: "Agents get better in environments.", cls: s.fSans },
  { text: "Models are intelligent.", cls: s.fSerif },
  { text: "Intelligence becomes yours.", cls: s.fDisplay },
  { text: "It learns your domain. You teach it.", cls: s.fMono },
] as const;

const HOLD_MS = 2300;

export default function HeroWords() {
  const [i, setI] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setI(BEATS.length - 1);
      return;
    }
    if (i >= BEATS.length - 1) return;
    const t = setTimeout(() => setI(n => n + 1), HOLD_MS);
    return () => clearTimeout(t);
  }, [i]);

  return (
    <span className={s.beats} aria-live="off">
      {BEATS.map((b, n) => (
        <span key={b.text} className={`${s.beat} ${b.cls}`} data-on={n === i ? "1" : "0"} aria-hidden={n === i ? undefined : true}>
          {b.text}
        </span>
      ))}
    </span>
  );
}
