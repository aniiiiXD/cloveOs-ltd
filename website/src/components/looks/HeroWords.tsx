"use client";

import { useEffect, useState } from "react";
import s from "./looks.module.css";

// Same typeface as the original hero: sans, with the serif-italic accent word.
const BEATS = [
  ["Agents get better in ", "environments."],
  ["Models are ", "intelligent."],
  ["Intelligence becomes ", "yours."],
  ["It learns your ", "domain. You teach it."],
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
    <span className={s.beats}>
      {BEATS.map(([a, b], n) => (
        <span key={a} className={s.beat} data-on={n === i ? "1" : "0"} aria-hidden={n === i ? undefined : true}>
          {a}<em>{b}</em>
        </span>
      ))}
    </span>
  );
}
