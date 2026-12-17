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
  description: "We are a small team and we hire slowly. Engineers who can own work end to end are welcome to write.",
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
          lede="We are a small team and we hire slowly. Everyone here scopes a problem, builds it and runs it, so we look for engineers who can own work end to end."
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

        <Section id="roles" title="No formal openings right now.">
          <p className={s.body}>
            We still talk to exceptional engineers. Send what you have built and what you want to build next.
          </p>
          <div className={s.actions}>
            <Button href={`mailto:${CONTACT_EMAIL}?subject=Careers`}>Email {CONTACT_EMAIL}</Button>
            <Button href={BOOKING_URL} variant="secondary">Book a call</Button>
          </div>
        </Section>
      </main>
      <SiteFooter />
    </>
  );
}
