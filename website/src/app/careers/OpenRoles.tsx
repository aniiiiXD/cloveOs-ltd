"use client";

import { useState } from "react";
import s from "./roles.module.css";

export type Role = { title: string; team: string; meta: string; blurb?: string; href: string };

export default function OpenRoles({ roles }: { roles: Role[] }) {
  const teams = Array.from(new Set(roles.map(r => r.team)));
  const [tab, setTab] = useState("All");
  const shown = teams.filter(t => tab === "All" || t === tab);

  return (
    <div className={s.wrap}>
      <h2 className={s.title}>Open roles</h2>

      <div className={s.tabs} role="tablist" aria-label="Filter roles by team">
        {["All", ...teams].map(t => {
          const n = t === "All" ? roles.length : roles.filter(r => r.team === t).length;
          return (
            <button key={t} type="button" role="tab" aria-selected={tab === t} className={s.tab} data-on={tab === t ? "1" : "0"} onClick={() => setTab(t)}>
              {t} <span className={s.count}>[{n}]</span>
            </button>
          );
        })}
      </div>

      {shown.map(t => (
        <section key={t} className={s.group}>
          <p className={s.label}>{t}</p>
          <ul className={s.list}>
            {roles.filter(r => r.team === t).map(r => (
              <li key={r.title}>
                <a className={s.row} href={r.href}>
                  <span className={s.role}>{r.title}{r.blurb ? <span className={s.blurb}>{r.blurb}</span> : null}</span>
                  <span className={s.meta}>{r.meta}</span>
                  <span className={s.apply}>Apply <span aria-hidden="true">→</span></span>
                </a>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}
