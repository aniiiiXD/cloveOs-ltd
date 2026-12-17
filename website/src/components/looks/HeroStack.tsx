"use client";

import { useEffect, useRef } from "react";
import s from "./looks.module.css";

/** Daylight Stack: three frosted-glass cards over a warm bloom. Pointer parallax only. */
export default function HeroStack() {
  const root = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = root.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    let vis = true;
    let nx = 0;
    let ny = 0;
    const io = new IntersectionObserver(e => (vis = e[e.length - 1].isIntersecting));
    io.observe(el);
    const apply = () => {
      raf = 0;
      el.style.setProperty("--px", nx.toFixed(3));
      el.style.setProperty("--py", ny.toFixed(3));
    };
    const move = (e: PointerEvent) => {
      if (!vis || raf) return;
      nx = (e.clientX / window.innerWidth - 0.5) * 2;
      ny = (e.clientY / window.innerHeight - 0.5) * 2;
      raf = requestAnimationFrame(apply);
    };
    window.addEventListener("pointermove", move, { passive: true });
    return () => {
      window.removeEventListener("pointermove", move);
      io.disconnect();
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div ref={root} className={s.stack} aria-label="Illustrative product cards">
      <div className={s.bloom} aria-hidden="true" />
      <div className={s.floor} aria-hidden="true" />
      <div className={s.group}>
      <div className={`${s.glass} ${s.c1}`}>
        <div className={s.cardHead}><span className={s.mono}>Request</span><span className={s.chip}>Queued</span></div>
        <p className={s.mono}>req_0001</p>
        <p className={s.cardText}>Review this clause against our policy.</p>
      </div>
      <div className={`${s.glass} ${s.c2}`}>
        <div className={s.cardHead}><span className={s.mono}>Verifier</span><span className={s.chip}>Checks</span></div>
        <ul className={s.tickList}>
          {[["check_a", true], ["check_b", true], ["check_c", false], ["check_d", true]].map(([n, ok], i) => (
            <li key={n as string} className={i > 1 ? s.rowCD : undefined} style={{ ["--i" as string]: i }}>
              <span className={s.mono}>{n as string}</span>
              <span className={ok ? s.tickOk : s.tickNo}>{ok ? "✓" : "×"}</span>
            </li>
          ))}
        </ul>
      </div>
      <div className={`${s.glass} ${s.c3}`}>
        <div className={s.cardHead}><span className={s.mono}>Your model</span><span className={s.chipOn}>Illustrative</span></div>
        <i className={s.modelSq} />
        <dl className={s.kv}>
          <div><dt>weights</dt><dd>yours</dd></div>
          <div><dt>hosting</dt><dd>your choice</dd></div>
          <div><dt>status</dt><dd>training</dd></div>
        </dl>
      </div>
      </div>
    </div>
  );
}
