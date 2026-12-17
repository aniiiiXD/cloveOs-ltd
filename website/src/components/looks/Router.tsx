import s from "./looks.module.css";

export default function Router() {
  return (
    <div className={s.tree} aria-label="Illustrative router">
      <div className={s.routerCard}><span className={s.mono}>router_01</span><span className={s.chip}>Illustrative</span></div>
      <div className={s.stem} aria-hidden="true" />
      <div className={s.leaves}>
        {["Preset A", "Preset B", "Preset C"].map(p => (
          <div key={p} className={s.leaf}>{p}</div>
        ))}
      </div>
    </div>
  );
}
