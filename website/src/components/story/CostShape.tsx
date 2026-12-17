import s from "./story.module.css";

/**
 * Two stepped curves over an unlabelled time axis. A shape, not data: no
 * y-axis, no unit. The curves stretch to the width they are given; labels are
 * HTML so they never distort.
 */
export default function CostShape({
  active,
  compact = false,
  note,
}: {
  active: boolean;
  compact?: boolean;
  note?: string;
}) {
  return (
    <figure className={`${s.cost} ${compact ? s.costCompact : ""} ${active ? s.costOn : ""}`}>
      <div className={s.costMain}>
        <p className={s.mono}>Cost per task</p>
        <div className={s.costPlot}>
          <svg
            viewBox="0 0 800 110"
            preserveAspectRatio="none"
            role="img"
            aria-label="Cost per task: flat for a large model, steps down after training for a small model. Shape only."
          >
            <line x1="0" y1="108" x2="800" y2="108" className={s.costAxis} />
            <line x1="400" y1="8" x2="400" y2="108" className={s.costMark} />
            <path d="M0 24 H800" className={s.costLarge} />
            <path d="M0 36 H400 V88 H800" pathLength={1} className={s.costSmall} />
          </svg>
          <span className={`${s.mono} ${s.costTag}`} style={{ right: 0, top: -2 }}>Large model</span>
          <span className={`${s.mono} ${s.costTag} ${s.costTagGold}`} style={{ right: 0, top: "68%" }}>Small model</span>
        </div>
        <div className={`${s.mono} ${s.costAxisLabels}`}>
          <span>Today</span>
          <span>After training</span>
          <span />
        </div>
      </div>
      {note ? <p className={s.costNote}>{note}</p> : null}
      <figcaption className={s.mono}>Shape only. Not a measurement.</figcaption>
    </figure>
  );
}
