import Link from "next/link";
import { BOOKING_URL, BRAND_NAME, CONTACT_EMAIL, CONTACT_MAILTO } from "@/lib/site";
import HeroStack from "./HeroStack";
import HeroWords from "./HeroWords";
import Marquee from "./Marquee";
import { ChromeFooter, ChromeHeader } from "./SiteChrome";
import Proof from "./Proof";
import Reveal from "./Reveal";
import Router from "./Router";
import { display, mono, sans, serif } from "./fonts";
import s from "./looks.module.css";

const TRIO = [
  { t: "Advise", b: "We find where your team is blocked on inference or AI integration and rank the workloads worth moving.", plate: "peach" },
  { t: "Build", b: "A verifier grades each answer. Only accepted answers train the small model.", plate: "sage" },
  { t: "Run", b: "An OpenAI-compatible endpoint you control, on hardware you choose.", plate: "rose" },
] as const;

const TABLE = [
  ["Your cloud account", "Logs you already keep", "Your editor"],
  ["Your own servers", "Spreadsheets", "Your scripts"],
  ["A provider you pick", "Ticket exports", "Your endpoint"],
];

function Eyebrow({ children }: { children: string }) {
  return <p className={s.tag}>| · {children} · |</p>;
}

function Split({ tag, title, body }: { tag: string; title: React.ReactNode; body?: string }) {
  return (
    <div className={s.split}>
      <div>
        <Eyebrow>{tag}</Eyebrow>
        <h2 className={s.h2}>{title}</h2>
      </div>
      {body ? <p className={s.splitBody}>{body}</p> : null}
    </div>
  );
}

function Plate({ kind, children }: { kind: string; children: React.ReactNode }) {
  return <div className={`${s.tplate} ${s["plate_" + kind]}`}>{children}</div>;
}

export default function LooksPage() {
  return (
    <div className={`${s.root} ${sans.variable} ${serif.variable} ${mono.variable} ${display.variable}`}>
      <ChromeHeader />
      <main id="main-content">
        {/* 1 Hero */}
        <section className={s.hero}>
            <div className={`${s.wrap} ${s.heroGrid}`}>
              <div className={s.heroTop}>
                <p className={s.tag}>| · EARLY STAGE · |</p>
                <h1 className={s.h1}>
                  <HeroWords />
                </h1>
              </div>
              <HeroStack />
              <div className={s.heroBottom}>
                <p className={s.lede}>{BRAND_NAME} turns one of your workflows into a training environment that scores every attempt. We train a small open-weight model against it, tune the harness around it, and serve it where you choose. You keep the weights and the environment.</p>
                <div className={s.actions}>
                  <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer" className={`${s.pill} ${s.pillOchre}`}>Book a call</a>
                  <a href="#how" className={`${s.pill} ${s.pillOutline}`}>See how it works</a>
                </div>
              </div>
            </div>
            <div className={s.wrap}><Marquee /></div>
        </section>

        {/* 2 Statement */}
        <Reveal className={s.section}>
          <div className={s.wrap}>
            <div className={s.split}>
              <h2 className={`${s.h2} ${s.big}`}>
                Most AI work is rented.
                <span className={s.swap}><span className={s.swapOld}>&nbsp;</span><span className={s.swapNew}>Ours is owned.</span></span>
              </h2>
              <p className={s.splitBody}>You pay per request, the model is not yours, and what you teach it leaves with the vendor. We build the other version: a small model that is yours.</p>
            </div>
          </div>
        </Reveal>

        {/* 3 Proof */}
        <section id="how" className={s.section}>
          <div className={s.wrap}>
            <Split tag="PROOF" title="Graded before it ships." body="A rule, a check against your records or a reviewer grades each answer. Only accepted answers train the small model." />
            <Proof />
          </div>
        </section>

        <>
            {/* 4 Platform trio */}
            <section className={s.section}>
              <div className={s.wrap}>
                <Split tag="SERVICES" title="Start with the part you need." />
                <div className={s.trio}>
                  {TRIO.map(x => (
                    <div key={x.t}>
                      <Plate kind={x.plate}>
                        {x.t === "Advise" ? (
                          <div className={s.mini}>
                            {["Workload A", "Workload B", "Workload C"].map((w, i) => (
                              <div key={w} className={s.miniRow}><span className={s.mono}>{w}</span><i style={{ width: `${70 - i * 18}%` }} /></div>
                            ))}
                          </div>
                        ) : x.t === "Build" ? (
                          <div className={s.mini}>
                            {["check_a", "check_b", "check_c"].map((c, i) => (
                              <div key={c} className={s.miniRow}><span className={s.mono}>{c}</span><span className={i === 2 ? s.tickNo : s.tickOk}>{i === 2 ? "×" : "✓"}</span></div>
                            ))}
                          </div>
                        ) : (
                          <div className={`${s.mini} ${s.code}`}>
                            <div className={s.dots}><i /><i /><i /></div>
                            <pre>{`POST /v1/chat/completions\nbase_url  https://your-host.example/v1\napi_key   sk-YOUR-KEY\nmodel     your-model`}</pre>
                          </div>
                        )}
                      </Plate>
                      <h3 className={s.h3}><Link href="/consult">{x.t} <span aria-hidden="true">→</span></Link></h3>
                      <p className={s.muted}>{x.b}</p>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* 5 Bento */}
            <Reveal className={s.section}>
              <div className={s.wrap}>
                <Split tag="WHAT YOU GET" title="Yours to keep, yours to run." />
                <div className={s.bento}>
                  <div className={`${s.bcard} ${s.b1}`}>
                    <svg className={s.key} viewBox="0 0 64 64" aria-hidden="true"><circle cx="22" cy="32" r="10" /><path d="M32 32h24M48 32v8M56 32v6" /><path className={s.shackle} d="M14 22v-6a8 8 0 0 1 16 0v6" /></svg>
                    <h3 className={s.h3}>Own the weights</h3>
                    <p className={s.muted}>You get the weights as files. If you stop working with us, the model keeps working.</p>
                  </div>
                  <div className={`${s.bcard} ${s.b2}`}>
                    <svg className={s.glyph} viewBox="0 0 64 64" aria-hidden="true"><rect x="14" y="14" width="36" height="36" rx="6" /><path d="M24 28h16M24 36h10" /></svg>
                    <h3 className={s.h3}>Open-weight base</h3>
                    <p className={s.muted}>We start from an open-weight model, so nothing is locked in.</p>
                  </div>
                  <div className={`${s.bcard} ${s.b3}`}>
                    <svg className={s.glyph} viewBox="0 0 64 64" aria-hidden="true"><rect x="12" y="14" width="40" height="12" rx="4" /><rect x="12" y="32" width="40" height="12" rx="4" /><circle cx="20" cy="20" r="1.5" /><circle cx="20" cy="38" r="1.5" /></svg>
                    <h3 className={s.h3}>Your hardware</h3>
                    <p className={s.muted}>Run it in your cloud, on your own machines or with a provider you pick.</p>
                  </div>
                  <div className={`${s.bcard} ${s.b4}`}>
                    <div><h3 className={s.h3}>A router for easy work</h3>
                    <p className={s.muted}>Small model for the common work, larger model for the rest.</p></div>
                    <Router />
                  </div>
                  <div className={`${s.bcard} ${s.b5}`}>
                    <h3 className={s.h3}>Honest about what is early</h3>
                    <p className={s.muted}>We are doing discovery with teams now. We will show you what we have measured, when we have measured it.</p>
                  </div>
                </div>
              </div>
            </Reveal>

            {/* 6 Stack table */}
            <section className={s.section}>
              <div className={s.wrap}>
                <Split tag="FITS" title="Plugs into where you run it." />
                <div className={s.table} role="table">
                  <div className={s.trow} role="row">
                    {["Your cloud", "Your traces", "Your tools"].map(h => <span key={h} className={s.mono} role="columnheader">{h}</span>)}
                  </div>
                  {TABLE.map((r, i) => (
                    <div key={i} className={`${s.trow} ${s.tbody}`} role="row">
                      {r.map(c => <span key={c} role="cell">{c}</span>)}
                    </div>
                  ))}
                </div>
              </div>
            </section>
          </>

        {/* 7 Close */}
        <section className={`${s.section} ${s.closeBand}`}>
          <div className={`${s.wrap} ${s.closeGrid}`}>
            <div className={s.closeInner}>
              <Eyebrow>NEXT STEP</Eyebrow>
              <h2 className={s.h2}>Start with one workflow.</h2>
              <p className={s.splitBody}>Thirty minutes. Tell us the workflow and what a good answer looks like. You will leave knowing whether a small model is worth testing.</p>
              <div className={s.actions}>
                <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer" className={`${s.pill} ${s.pillOchre}`}>Book a call</a>
                <a href={CONTACT_MAILTO} className={`${s.pill} ${s.pillOutline}`}>Email {CONTACT_EMAIL}</a>
              </div>
            </div>
            <ul className={s.ruled}>
              {[["01", "The workflow", "What your team repeats and where it is blocked."], ["02", "Where it runs today", "The model, vendor or hardware you use now."], ["03", "A good answer", "How we would grade it, so there is a score to beat."]].map(([n, t, b]) => (
                <li key={n}><span className={s.mono}>{n}</span><h3 className={s.h3}>{t}</h3><p className={s.muted}>{b}</p></li>
              ))}
            </ul>
          </div>
        </section>
      </main>

      <ChromeFooter />
    </div>
  );
}
