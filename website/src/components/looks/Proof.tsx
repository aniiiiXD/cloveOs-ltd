import s from "./looks.module.css";

const ATTEMPTS: [string, boolean][] = [["attempt_0001", true], ["attempt_0002", true], ["attempt_0003", false], ["attempt_0004", true], ["attempt_0005", false]];

/** Two white cards on a light gradient plate: incoming work, and the verifier. */
export default function Proof() {
  return (
    <figure className={s.plate}>
      <div className={s.plateCards}>
        <div className={s.pcard}>
          <div className={s.cardHead}><span className={s.mono}>Incoming work</span><span className={s.chip}>Illustrative</span></div>
          <p className={s.mono}>run_0001</p>
          <p className={s.cardText}>Check this invoice against its purchase order.</p>
          <div className={s.lines} aria-hidden="true"><i /><i /><i /></div>
        </div>
        <div className={s.pcard}>
          <div className={s.cardHead}><span className={s.mono}>Verifier</span><span className={s.chip}>Illustrative</span></div>
          <ul className={s.attempts}>
            {ATTEMPTS.map(([id, ok]) => (
              <li key={id}><span className={s.mono}>{id}</span><span className={ok ? s.tickOk : s.tickNo}>{ok ? "✓ accepted" : "× rejected"}</span></li>
            ))}
          </ul>
          <svg viewBox="0 0 200 60" preserveAspectRatio="none" className={s.curve} role="img" aria-label="Shape only: a curve that settles">
            <path d="M0 8 C 40 10, 70 38, 110 46 S 170 52, 200 52" />
          </svg>
        </div>
      </div>
      <figcaption className={s.mono}>Illustrative. Shape only. Not a measurement.</figcaption>
    </figure>
  );
}
