"use client";

import { useEffect, useRef, useState } from "react";
import s from "./looks.module.css";

const WORDS = ["Advise", "Build", "Run", "Own the weights", "Open-weight", "Your hardware", "Your endpoint", "Verifiers"];

/** Rounded capability strip; CSS scroll, paused while off-screen. */
export default function Marquee() {
  const ref = useRef<HTMLDivElement>(null);
  const [vis, setVis] = useState(true);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(e => setVis(e[e.length - 1].isIntersecting));
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <div ref={ref} className={s.marquee}>
      <span className={`${s.mono} ${s.marqueeLabel}`}>What we handle</span>
      <div className={s.marqueeTrack} aria-hidden="true">
        <div className={s.marqueeRun} style={{ animationPlayState: vis ? "running" : "paused" }}>
          {[...WORDS, ...WORDS].map((w, i) => (
            <span key={i} className={s.mono}>{w}</span>
          ))}
        </div>
      </div>
      <p className={s.srOnly}>{WORDS.join(", ")}</p>
    </div>
  );
}
