import type { ReactNode } from "react";
import s from "./site.module.css";

/** Section with the shared top padding and the headline-left, paragraph-right head. */
export default function Section({
  id,
  title,
  lede,
  children,
  className = "",
}: {
  id?: string;
  title?: ReactNode;
  lede?: ReactNode;
  children?: ReactNode;
  className?: string;
}) {
  return (
    <section id={id} className={`${s.section} ${className}`}>
      <div className={s.wrap}>
        {title ? (
          <div className={s.head}>
            <h2 className={s.h2}>{title}</h2>
            {lede ? <p className={s.body}>{lede}</p> : null}
          </div>
        ) : null}
        {children}
      </div>
    </section>
  );
}
