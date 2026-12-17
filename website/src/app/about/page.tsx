import type { Metadata } from "next";
import PageHeader from "@/components/site/PageHeader";
import Section from "@/components/site/Section";
import SiteFooter from "@/components/site/SiteFooter";
import SiteHeader from "@/components/site/SiteHeader";
import s from "@/components/site/site.module.css";

export const metadata: Metadata = {
  title: "About | Clove OS",
  description:
    "Clove OS is a small team building AI you can own: models trained on your own work, tested against what you use today.",
};

const WAYS = [
  {
    n: "01",
    title: "Measured before promised",
    body: "Every project starts with a test on examples you trust. We continue only if the result beats what you use today.",
  },
  {
    n: "02",
    title: "The people who scope it build it",
    body: "No hand-off to a junior team. The engineers you talk to are the ones doing the work.",
  },
  {
    n: "03",
    title: "You keep what we build",
    body: "Weights, verifiers, prompts and data stay yours. Nothing you share trains anyone else's model.",
  },
];

export default function AboutPage() {
  return (
    <>
      <SiteHeader />
      <main id="main-content">
        <PageHeader
          eyebrow="About Clove OS"
          title="A small team that builds AI you can own."
          lede="Clove OS is early. We are a small team of engineers talking with teams to find where a small model, trained on their own work, can replace a large one they rent today."
        />

        <Section id="why" title="A demo is not a deployment.">
          <div className={s.narrow}>
            <p className={s.body}>
              A good AI demo rarely reaches production: the cost is hard to predict, the data leaves the building and the model belongs to someone else. We build the other version, a model trained on your work and kept by you.
            </p>
          </div>
        </Section>

        <Section id="how" title="How we work.">
          <div className={`${s.grid3} ${s.gridWide}`}>
            {WAYS.map((w, i) => (
              <div key={w.n} className={`${s.panel} ${i === 0 ? s.panelPeach : ""}`}>
                <span className={s.num}>{w.n}</span>
                <h3 className={s.h3}>{w.title}</h3>
                <p className={s.panelBody}>{w.body}</p>
                {i === 0 ? <div className={s.plateMock} aria-hidden="true">{["scope", "build", "run"].map(x => <span key={x}>{x}</span>)}<span>Illustrative</span></div> : null}
              </div>
            ))}
          </div>
        </Section>

        <Section id="where" title="Where we are.">
          <div className={s.narrow}>
            <p className={s.body}>
              We are doing discovery. We are talking to teams that are blocked on inference or AI integration,
              learning what blocks them and testing the approach on real workloads. We have no public benchmarks yet.
              We will publish numbers when they are measured on a workload we can describe.
            </p>
          </div>
        </Section>
      </main>
      <SiteFooter />
    </>
  );
}
