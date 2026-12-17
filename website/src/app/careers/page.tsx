import type { Metadata } from "next";
import Button from "@/components/site/Button";
import PageHeader from "@/components/site/PageHeader";
import Section from "@/components/site/Section";
import SiteFooter from "@/components/site/SiteFooter";
import SiteHeader from "@/components/site/SiteHeader";
import s from "@/components/site/site.module.css";
import { BOOKING_URL, CONTACT_EMAIL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Careers | Clove OS",
  description: "Three open roles: two founding engineers and one GTM intern. Send us what you have made.",
};

const LOOK_FOR = [
  {
    n: "01",
    title: "Range over titles",
    body: "You can move from a data pipeline to a prompt to a frontend without flinching.",
  },
  {
    n: "02",
    title: "Production instinct",
    body: "You care about what happens after the demo: evals, reliability, and cost.",
  },
  {
    n: "03",
    title: "Direct and kind",
    body: "You say what you think, write clearly, and make the people around you better.",
  },
];

const ROLES = [
  {
    title: "Founding engineer",
    count: "2 openings",
    body: "You own work end to end: scope a problem for a team, build the model, the verifier and the harness around it, and run it in production.",
    subject: "Founding engineer",
  },
  {
    title: "GTM intern",
    count: "1 opening",
    body: "You find the teams that are blocked on AI, run discovery calls, learn what they need and help turn each conversation into a small first project.",
    subject: "GTM intern",
  },
];

const SEND = [
  { n: "01", title: "Models", body: "A model you trained or tuned, and how you knew it worked." },
  { n: "02", title: "An exceptional harness", body: "An agent, eval or tool-use harness that made a model do real work reliably." },
  { n: "03", title: "A product", body: "Something you shipped that people used, even if it is small." },
  { n: "04", title: "GTM", body: "A market you opened, an outreach loop, a launch or a sale you made happen." },
  { n: "05", title: "Applied research", body: "A result, a write-up or a reproduction that changed how someone builds." },
];

const WORK = [
  "Training small models on a team's own work",
  "Building the verifiers that grade their answers",
  "Serving those models fast and cheaply",
  "Explaining honestly what worked and what did not",
];

export default function CareersPage() {
  return (
    <>
      <SiteHeader />
      <main id="main-content">
        <PageHeader
          eyebrow="Careers"
          title="Build AI that ships."
          lede="We are a small team and we hire slowly. Everyone here scopes a problem, builds it and runs it. We have three open roles, and the best way in is to show us something you made."
        />

        <Section id="look-for" title="What we look for.">
          <div className={`${s.grid3} ${s.gridWide}`}>
            {LOOK_FOR.map((w, i) => (
              <div key={w.n} className={`${s.panel} ${i === 0 ? s.panelSage : ""}`}>
                <span className={s.num}>{w.n}</span>
                <h3 className={s.h3}>{w.title}</h3>
                <p className={s.panelBody}>{w.body}</p>
                {i === 0 ? <div className={s.plateMock} aria-hidden="true">{["own the problem", "ship it", "run it"].map(x => <span key={x}>{x}</span>)}<span>Illustrative</span></div> : null}
              </div>
            ))}
          </div>
        </Section>

        <Section id="work" title="What you would work on.">
          <ol className={s.list}>
            {WORK.map((w, i) => (
              <li key={w}>
                <span>0{i + 1}</span>
                <span>{w}</span>
              </li>
            ))}
          </ol>
        </Section>

        <Section id="roles" title="Three open roles.">
          <div className={s.grid3} style={{ gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))" }}>
            {ROLES.map((r, i) => (
              <div key={r.title} className={`${s.panel} ${i === 0 ? s.panelSage : ""}`}>
                <span className={s.num}>{r.count}</span>
                <h3 className={s.h3}>{r.title}</h3>
                <p className={s.panelBody}>{r.body}</p>
                <div className={s.actions}>
                  <Button href={`mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(r.subject)}`}>Apply by email</Button>
                </div>
              </div>
            ))}
          </div>
        </Section>

        <Section id="send" title="Send us what you have made.">
          <p className={s.body}>
            We care less about a CV than about the work. Email {CONTACT_EMAIL} with a link and a few lines on what it is and what you did. Any of these counts:
          </p>
          <ol className={s.list}>
            {SEND.map((x) => (
              <li key={x.n}>
                <span>{x.n}</span>
                <span><strong>{x.title}.</strong> {x.body}</span>
              </li>
            ))}
          </ol>
          <div className={s.actions} style={{ marginBottom: 72 }}>
            <Button href={`mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent("Here is what I have made")}`}>Email {CONTACT_EMAIL}</Button>
            <Button href={BOOKING_URL} variant="secondary">Book a call</Button>
          </div>
        </Section>
      </main>
      <SiteFooter />
    </>
  );
}
