"use client";

import { useEffect, useRef, type RefObject } from "react";

export type FrameInfo = {
  /** Seconds since the loop (re)started while visible. */
  t: number;
  /** Seconds since the previous frame, capped. */
  dt: number;
  /** CSS pixel size of the canvas. */
  w: number;
  h: number;
  reduced: boolean;
};

type Options = {
  /** Fraction of the canvas that must be visible before the loop runs. */
  threshold?: number;
  /** Restart t from 0 every time the canvas becomes visible again. */
  restartOnEnter?: boolean;
  /** t to draw for the single static frame under reduced motion. */
  staticT?: number;
};

/**
 * One rAF loop per canvas. It runs only while the canvas is at least
 * `threshold` visible and the tab is visible. DPR is capped at 2. Under
 * prefers-reduced-motion it draws one static frame and never starts a loop.
 */
export function useCanvasLoop(
  ref: RefObject<HTMLCanvasElement | null>,
  draw: (ctx: CanvasRenderingContext2D, f: FrameInfo) => void,
  { threshold = 0.15, restartOnEnter = false, staticT = 0 }: Options = {},
) {
  const drawRef = useRef(draw);
  useEffect(() => {
    drawRef.current = draw;
  });

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    let reduced = mq.matches;
    let w = 0;
    let h = 0;
    let raf = 0;
    let visible = false;
    let last = 0;
    let t = 0;

    const size = () => {
      const r = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = r.width;
      h = r.height;
      canvas.width = Math.max(1, Math.round(w * dpr));
      canvas.height = Math.max(1, Math.round(h * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const paint = (dt: number, at: number) => {
      ctx.clearRect(0, 0, w, h);
      drawRef.current(ctx, { t: at, dt, w, h, reduced });
    };

    const stop = () => {
      if (raf) cancelAnimationFrame(raf);
      raf = 0;
    };

    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      t += dt;
      paint(dt, t);
      raf = requestAnimationFrame(tick);
    };

    const sync = () => {
      const run = visible && !document.hidden && !reduced;
      if (run && !raf) {
        last = performance.now();
        raf = requestAnimationFrame(tick);
      } else if (!run) {
        stop();
      }
    };

    size();
    if (reduced) paint(0, staticT);

    const ro = new ResizeObserver(() => {
      size();
      if (!raf) paint(0, reduced ? staticT : t);
    });
    ro.observe(canvas);

    const io = new IntersectionObserver(
      entries => {
        const now = entries[entries.length - 1].intersectionRatio >= threshold;
        if (now && !visible && restartOnEnter) t = 0;
        visible = now;
        sync();
      },
      { threshold: [0, threshold, 1] },
    );
    io.observe(canvas);

    const onVis = () => sync();
    const onMotion = () => {
      reduced = mq.matches;
      if (reduced) stop();
      size();
      paint(0, reduced ? staticT : t);
      sync();
    };
    document.addEventListener("visibilitychange", onVis);
    mq.addEventListener("change", onMotion);

    return () => {
      stop();
      ro.disconnect();
      io.disconnect();
      document.removeEventListener("visibilitychange", onVis);
      mq.removeEventListener("change", onMotion);
    };
  }, [ref, threshold, restartOnEnter, staticT]);
}
