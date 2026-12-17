import type { ReactNode } from "react";
import Eyebrow from "./Eyebrow";
import s from "./site.module.css";

export default function PageHeader({
  eyebrow,
  title,
  lede,
  actions,
  glow = true,
}: {
  eyebrow: string;
  title: ReactNode;
  lede?: ReactNode;
  actions?: ReactNode;
  glow?: boolean;
}) {
  return (
    <header className={s.pageHeader}>
      {glow ? <div className={s.glow} aria-hidden="true" /> : null}
      <div className={s.wrap}>
        <Eyebrow>{eyebrow}</Eyebrow>
        <h1 className={s.h1}>{title}</h1>
        {lede ? <p className={s.lede}>{lede}</p> : null}
        {actions ? <div className={s.actions}>{actions}</div> : null}
      </div>
    </header>
  );
}
