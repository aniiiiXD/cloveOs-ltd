import type { Metadata } from "next";
import Button from "@/components/site/Button";
import PageHeader from "@/components/site/PageHeader";
import Section from "@/components/site/Section";
import SiteFooter from "@/components/site/SiteFooter";
import SiteHeader from "@/components/site/SiteHeader";
import st from "@/components/site/site.module.css";
import StepDemo from "@/components/story/StepDemo";
import { BOOKING_URL, BRAND_NAME } from "@/lib/site";

const CONSULT_TITLE = `Services | ${BRAND_NAME}`;
const CONSULT_DESCRIPTION =
  "Clove OS is an AI consultancy that also trains the model. We build a small model for work your team repeats and run it on infrastructure you control.";

export const metadata: Metadata = {
  title: CONSULT_TITLE,
  description: CONSULT_DESCRIPTION,
  alternates: { canonical: "/consult" },
  openGraph: { url: "/consult", siteName: BRAND_NAME, type: "website", title: CONSULT_TITLE, description: CONSULT_DESCRIPTION },
};

const WORKLOADS = [
  { title: "Customer support", body: "Answer, route and escalate tickets the way your best agent would." },
  { title: "Contract and document review", body: "Read agreements, flag the clauses that matter and check them against your policies." },
  { title: "Finance checks", body: "Match invoices, verify claims and mark the entries that need a person." },
  { title: "Compliance and risk", body: "Screen requests and records against your rules, with a reason for every flag." },
  { title: "Intake and triage", body: "Sort incoming emails, forms and requests to the right team." },
  { title: "Internal knowledge", body: "Answer staff questions from your own documents and policies." },
];

const SERVICES = [
  { tag: "01 / ADVISE", title: "Advise", body: "We find where your team is blocked on inference or AI integration and which workloads are worth moving. You get a ranked list of workloads, a definition of a good answer for the first one, and a plain recommendation, including “not yet” when that is the honest answer." },
  { tag: "02 / BUILD", title: "Build", body: "We turn your own work into examples, set up the verifier and train a small model you own. You get the verifier, the weights as files and a test you can rerun." },
  { tag: "03 / RUN", title: "Run", body: "We help you serve the model where you choose and tune it against your traffic. You get a measured serving setup, the settings behind it and a way to keep checking quality as the work changes." },
];

const LEVERS = [
  { title: "Engine settings", body: "How the software that runs your model uses the hardware." },
  { title: "Batching", body: "How many requests are handled together." },
  { title: "Caching", body: "Reusing work on text your requests have in common." },
  { title: "Model size", body: "Whether a smaller model still passes your test." },
];

const MEASURES = ["Requests answered per second", "Time until the first word comes back", "Cost per thousand requests"];

const DECISIONS = [
  { n: "01", title: "Talk", body: "A 30-minute call: the workload, what you run it on today and what a good answer looks like." },
  { n: "02", title: "Test", body: "One workload, one test on examples you trust, so there is a score to beat." },
  { n: "03", title: "Decide", body: "You continue only if the small model beats the score. If it does not, we say so." },
];

export default function Consult() {
  return (
    <>
      <SiteHeader />
      <main id="main-content">
        <PageHeader
          eyebrow="Services"
          title="AI that takes on your workloads."
          lede={`${BRAND_NAME} is an AI consultancy that also trains the model. We take work your team repeats every day, build a small model that does it to your standard and run it on infrastructure you control. You own what we build.`}
          actions={
            <>
              <Button href={BOOKING_URL}>Book a call</Button>
              <Button href="#how-we-work" variant="secondary">See how we work</Button>
            </>
          }
        />

        <Section id="workloads" title="Work we take on. You keep what we build." lede="These are examples, not a limit. If your team does it thousands of times, it is a candidate.">
          <ol className={st.list}>
            {WORKLOADS.map((w, i) => (
              <li key={w.title}>
                <span>0{i + 1}</span>
                <div>
                  <h3 className={st.h3}>{w.title}</h3>
                  <p className={`${st.body} mt-1`}>{w.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </Section>

        <Section id="services" title="Start with the part you need.">
          <div className={st.grid3}>
            {SERVICES.map(v => (
              <div key={v.title} className={st.panel}>
                <span className={st.num}>{v.tag}</span>
                <h3 className={st.h3}>{v.title}</h3>
                <p className={st.panelBody}>{v.body}</p>
              </div>
            ))}
          </div>
          <p className={`${st.caption} mt-6`}>We are early. Today this starts with a conversation.</p>
        </Section>

        <Section id="how-we-work" title="One task, followed for a week." lede="An illustrative example of the loop. The task is invented. The shape is what we build.">
          <StepDemo mode="sticky" />
        </Section>

        <Section id="running" title="Keep it fast and affordable." lede="A model only pays off if it answers quickly and costs little for each request. We tune the machines and software that run it, change one thing at a time and keep only what measures better.">
          <ul className={st.list}>
            {LEVERS.map((l, i) => (
              <li key={l.title}>
                <span>0{i + 1}</span>
                <div>
                  <h3 className={st.h3}>{l.title}</h3>
                  <p className={`${st.body} mt-1`}>{l.body}</p>
                </div>
              </li>
            ))}
          </ul>
          <div className={`${st.panel} mt-8`}>
            <h3 className={st.h3}>What we measure</h3>
            <p className={`${st.panelBody} mt-2`}>On your hardware, with your traffic, before and after each change: {MEASURES.join("; ").toLowerCase()}. We do not quote a speed-up in advance. The numbers that count are the ones measured on your stack.</p>
          </div>
        </Section>

        <Section id="start" title="A project in three decisions.">
          <div className={st.grid3}>
            {DECISIONS.map(d => (
              <div key={d.title} className={st.panel}>
                <span className={st.num}>{d.n}</span>
                <h3 className={st.h3}>{d.title}</h3>
                <p className={st.panelBody}>{d.body}</p>
              </div>
            ))}
          </div>
        </Section>
      </main>
      <SiteFooter />
    </>
  );
}
