"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import CostShape from "./CostShape";
import s from "./story.module.css";

const STEPS = [
  { n: "01", title: "Task in", chip: "Received" },
  { n: "02", title: "A large model answers", chip: "Large model" },
  { n: "03", title: "The verifier grades it", chip: "Accepted" },
  { n: "04", title: "The small model is trained", chip: "Trained" },
  { n: "05", title: "Same task next week", chip: "Accepted" },
];

const CHECKS = ["Compares total with purchase order", "Gives a reason", "Hands off to a person"];
const REPLY = "Totals differ from the purchase order. Hold for a person.";
const TYPE_MS = 24;
const DONE = 1e9;

const typed = (text: string, ms: number, start = 0) =>
  text.slice(0, Math.max(0, Math.floor((ms - start) / TYPE_MS)));

/** ms since `key` changed; rAF runs only while `run` and stops after 6.5 s. */
function useElapsed(key: number, run: boolean) {
  const [st, setSt] = useState({ key: -1, ms: 0 });
  useEffect(() => {
    if (!run) return;
    const t0 = performance.now();
    let id = 0;
    let lastPaint = 0;
    const tick = (now: number) => {
      const el = now - t0;
      if (el > 6500) {
        setSt({ key, ms: DONE });
        return;
      }
      if (now - lastPaint > 33) {
        lastPaint = now;
        setSt({ key, ms: el });
      }
      id = requestAnimationFrame(tick);
    };
    id = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(id);
  }, [key, run]);
  return run ? (st.key === key ? st.ms : 0) : DONE;
}

function Invoice({ ms }: { ms: number }) {
  const rows: [string, string][] = [
    ["Invoice", "INV-A"],
    ["Vendor", "Example Supply Co."],
    ["Total", "A"],
    ["PO says", "B"],
  ];
  let at = 0;
  return (
    <div className={s.invoice}>
      {rows.map(([k, v]) => {
        const start = at;
        at += (v.length + 2) * TYPE_MS * 0.6;
        return (
          <div key={k} className={s.invoiceRow}>
            <span className={s.mono}>{k}</span>
            <span>{typed(v, ms, start) || " "}</span>
          </div>
        );
      })}
    </div>
  );
}

function Reply({ ms, meta, start = 300, owned = false }: { ms: number; meta: string; start?: number; owned?: boolean }) {
  return (
    <div className={`${s.replyBlock} ${owned ? s.replyOwned : ""}`}>
      <div className={s.bubble}>
        {typed(REPLY, ms, start) || " "}
        {ms < DONE ? <span className={s.caret} /> : null}
      </div>
      <p className={s.mono}>{meta}</p>
    </div>
  );
}

function Verifier({ ms }: { ms: number }) {
  const shown = CHECKS.filter((_, k) => ms > 600 + k * 350).length;
  return (
    <div className={`${s.verifierBox} ${ms > 200 ? s.verifierBoxOn : ""}`}>
      <span className={`${s.mono} ${s.verifierTag}`}>Verifier</span>
      <ul className={s.checks}>
        {CHECKS.map((k, n) => (
          <li key={k} className={n < shown ? s.checkIn : s.checkOut}>
            <span>{k}</span>
            <span className={s.ok}>✓</span>
          </li>
        ))}
      </ul>
      <p className={`${s.mono} ${s.gold} ${ms > 2000 ? s.fadeIn : s.fadeOut}`}>Accepted → Sent to training</p>
    </div>
  );
}

function Training({ ms, withRow = true }: { ms: number; withRow?: boolean }) {
  const n = Math.min(24, Math.floor(ms / 60));
  const done = ms > 24 * 60 + 300;
  return (
    <div className={s.trainBlock}>
      {withRow ? (
        <>
          <p className={s.mono}>Training on accepted examples</p>
          <div className={s.cellRow}>
            {Array.from({ length: 24 }, (_, k) => (
              <i key={k} className={k < n ? s.cellOn : s.cellOff} />
            ))}
          </div>
        </>
      ) : null}
      <div className={`${s.modelBlock} ${done ? s.modelBlockOn : ""}`}>
        <i className={s.modelSq} />
        <div>
          <strong>Small model · yours</strong>
          <span className={s.mono}>Ready to take the task</span>
        </div>
      </div>
    </div>
  );
}

type Item = (ms: number) => ReactNode;

const ITEMS: Record<string, Item> = {
  A: ms => <Invoice ms={ms} />,
  B: ms => <Reply ms={ms} meta="Large model · time: slow · cost: high" />,
  C: ms => <Verifier ms={ms} />,
  D: ms => <Training ms={ms} />,
  A2: ms => <Invoice ms={ms >= DONE ? ms : ms * 4} />,
  D2: ms => <Training ms={ms} withRow={false} />,
  B2: ms => <Reply ms={ms} start={900} owned meta="Small model · yours · time: fast · cost: low" />,
  E: () => (
    <div className={s.spark}>
      <CostShape active compact />
    </div>
  ),
};

// Step 5 shows the identical reply under the small model block.
const PLAN: string[][] = [
  ["A", "B", "C", "D"],
  ["A", "B", "C", "D"],
  ["A", "B", "C", "D"],
  ["A", "B", "C", "D"],
  ["A2", "D2", "B2", "E"],
];

export default function StepDemo({ mode = "compact" }: { mode?: "sticky" | "compact" }) {
  const wrap = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const [mobile, setMobile] = useState(false);
  const [reduced, setReduced] = useState(false);
  const [inView, setInView] = useState(false);
  const [nonce, setNonce] = useState(0);
  const sticky = mode === "sticky" && !mobile && !reduced;
  const split = !mobile;

  useEffect(() => {
    const m1 = window.matchMedia("(max-width: 720px)");
    const m2 = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => {
      setMobile(m1.matches);
      setReduced(m2.matches);
    };
    sync();
    m1.addEventListener("change", sync);
    m2.addEventListener("change", sync);
    return () => {
      m1.removeEventListener("change", sync);
      m2.removeEventListener("change", sync);
    };
  }, []);

  // Sticky: scroll progress through the tall wrapper picks the step.
  useEffect(() => {
    const el = wrap.current;
    if (!el || !sticky) return;
    let raf = 0;
    const calc = () => {
      raf = 0;
      const r = el.getBoundingClientRect();
      const span = r.height - window.innerHeight * 0.9;
      const p = Math.min(0.9999, Math.max(0, (90 - r.top) / Math.max(1, span)));
      setActive(Math.floor(p * 5));
      setInView(r.top < window.innerHeight && r.bottom > 0);
    };
    const on = () => {
      if (!raf) raf = requestAnimationFrame(calc);
    };
    calc();
    window.addEventListener("scroll", on, { passive: true });
    window.addEventListener("resize", on);
    return () => {
      window.removeEventListener("scroll", on);
      window.removeEventListener("resize", on);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [sticky]);

  // Compact: visibility only; steps advance on a timer.
  useEffect(() => {
    const el = wrap.current;
    if (!el || sticky || reduced) return;
    const io = new IntersectionObserver(e => setInView(e[e.length - 1].isIntersecting), { threshold: 0.3 });
    io.observe(el);
    return () => io.disconnect();
  }, [sticky, reduced]);

  useEffect(() => {
    if (sticky || reduced || !inView) return;
    const id = window.setInterval(() => setActive(a => (a + 1) % 5), 5000);
    return () => clearInterval(id);
  }, [sticky, reduced, inView, active, nonce]);

  const chipList = useRef<HTMLOListElement>(null);
  useEffect(() => {
    const ol = chipList.current;
    const el = ol?.children[active] as HTMLElement | undefined;
    if (ol && el && mobile) ol.scrollTo({ left: el.offsetLeft - 16, behavior: "smooth" });
  }, [active, mobile]);

  const running = !reduced && inView;
  const ms = useElapsed(active + nonce * 10, running);
  const chip = reduced ? "Accepted" : STEPS[active].chip;
  const later = active === 4;
  const gold = active === 2 || active === 4;

  const renderItems = (step: number, full: boolean) =>
    PLAN[step].map((id, idx) => {
      let state = "now";
      if (!full) {
        if (step === 4) state = "now";
        else state = idx < step ? "past" : idx === step ? "now" : "ghost";
      }
      const t = !full && state === "now" && id !== "D2" ? ms : DONE;
      const cls = state === "now" ? s.blkNow : state === "past" ? s.blkPast : s.blkGhost;
      return (
        <div key={`${id}-${state === "now" ? active : 0}`} className={`${s.blk} ${cls} ${id === "D2" ? s.blkOwned : ""}`}>
          {ITEMS[id](t)}
        </div>
      );
    });

  const select = (i: number) => {
    setNonce(n => n + 1);
    setActive(i);
  };

  return (
    <div ref={wrap} className={`${s.demoWrap} ${sticky ? s.demoSticky : ""}`}>
      <div className={`${s.demoStick} ${split ? s.demoSplit : s.demoStack} ${sticky ? s.demoPin : ""}`}>
        <ol ref={chipList} className={split ? s.steps : s.chips} aria-label="Steps">
          {STEPS.map((st, i) => (
            <li key={st.n} className={`${split ? s.step : s.chipItem} ${!reduced && i === active ? s.stepOn : ""}`}>
              <button type="button" className={split ? s.stepBtn : s.chipBtn} onClick={() => select(i)} aria-current={i === active ? "step" : undefined}>
                <span className={s.mono}>{st.n}</span>
                <span className={split ? s.stepTitle : s.chipTitle}>{st.title}</span>
              </button>
              {split ? <span className={s.stepLine} /> : <span className={s.chipLine} />}
            </li>
          ))}
        </ol>

        <div className={s.console}>
          <div className={`${s.mono} ${s.consoleHead}`}>
            <span>{later && !reduced ? "One week later" : "Task · Invoice check"}</span>
            <span className={`${s.chip} ${gold ? s.chipGold : ""}`}>{chip}</span>
          </div>
          <div className={s.consoleBody}>
            {reduced ? (
              <>
                {renderItems(3, true)}
                <p className={s.mono}>One week later</p>
                {renderItems(4, true)}
              </>
            ) : (
              renderItems(active, false)
            )}
          </div>
          <p className={`${s.mono} ${s.consoleFoot}`}>Illustrative example. Not a real customer, not real data.</p>
        </div>
      </div>
    </div>
  );
}
