"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

/** Adds data-in once the element scrolls into view (CSS does the animation). */
export default function Reveal({ children, className, as: Tag = "div" }: { children: ReactNode; className?: string; as?: "div" | "section" }) {
  const ref = useRef<HTMLDivElement>(null);
  const [on, setOn] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      e => {
        if (e.some(x => x.isIntersecting)) {
          setOn(true);
          io.disconnect();
        }
      },
      { threshold: 0.25 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <Tag ref={ref as never} className={className} data-in={on ? "1" : "0"}>
      {children}
    </Tag>
  );
}
