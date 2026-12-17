import CloveMark from "@/components/clove/CloveMark";
import { BOOKING_URL, BRAND_NAME } from "@/lib/site";
import FooterCols from "./FooterCols";
import LooksNav from "./LooksNav";
import { mono, sans, serif } from "./fonts";
import s from "./looks.module.css";

const vars = `${s.scope} ${sans.variable} ${serif.variable} ${mono.variable}`;

/** Announcement bar plus the segmented mono nav, shared by every page. */
export function ChromeHeader() {
  return (
    <div className={vars}>
      <p className={s.announce}>
        <span>Early stage. Doing discovery with teams now.</span>
        <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer" className={s.mono}>Talk to us →</a>
      </p>
      <LooksNav />
    </div>
  );
}

/** Light footer with the big pale wordmark, shared by every page. */
export function ChromeFooter() {
  return (
    <div className={vars}>
      <footer className={s.footer}>
        <div className={s.wrap}>
          <div className={s.footTop}>
            <div>
              <p className={s.footBrand}>{BRAND_NAME}</p>
              <p className={s.muted}>A small team that builds AI you can own.</p>
              <p className={`${s.mono} ${s.status}`}><i /> Early stage. Doing discovery with teams now.</p>
            </div>
            <FooterCols />
          </div>
          <p className={`${s.mono} ${s.legal}`}><CloveMark size={14} /> {BRAND_NAME} · © 2026</p>
        </div>
        <p className={s.bigWord} aria-hidden="true">Clove</p>
      </footer>
    </div>
  );
}
