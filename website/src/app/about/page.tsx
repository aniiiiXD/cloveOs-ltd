import type { Metadata } from "next";
import Link from "next/link";
import PageHeader from "@/components/site/PageHeader";
import Section from "@/components/site/Section";
import SiteFooter from "@/components/site/SiteFooter";
import SiteHeader from "@/components/site/SiteHeader";
import { CONTACT_EMAIL } from "@/lib/site";
import t from "./team.module.css";

export const metadata: Metadata = {
  title: "Team | Clove OS",
  description: "The team behind Clove OS: a small group of engineers, from model maths to forward-deployed work.",
};

// Add a person here and a card appears. Keep it to facts the person has approved.
const TEAM = [
  { name: "Aniruddh Sharma", role: "Founder", email: CONTACT_EMAIL },
];

const BEATS = [
  {
    n: "01",
    title: "A small team of crazy engineers.",
    body: "From the maths inside the machine to forward-deployed engineers who learn your business, the people you talk to are the people who build it.",
  },
  {
    n: "02",
    title: "Fun with work.",
    body: "We like the problems. Teaching a model a hard task and watching it get better is a good way to spend a day, and good work comes from people who enjoy it.",
  },
  {
    n: "03",
    title: "Merit over anything.",
    body: "A company is the vector sum of its people. We hire for what you have built, not where you have been, and the best idea wins whoever had it.",
  },
];

const initials = (n: string) => n.split(" ").map(w => w[0]).join("").slice(0, 2);

export default function AboutPage() {
  return (
    <>
      <SiteHeader />
      <main id="main-content">
        <PageHeader eyebrow="Team" title="The people behind it." />

        <Section id="beats">
          <div className={t.beats}>
            {BEATS.map((b, i) => (
              <div key={b.n} className={`${t.beat} ${i % 2 ? t.flip : ""}`}>
                <div className={t.beatHead}>
                  <span className={t.idx}>{b.n}</span>
                  <h2 className={t.beatTitle}>{b.title}</h2>
                </div>
                <p className={t.beatBody}>{b.body}</p>
              </div>
            ))}
          </div>
        </Section>

        <Section id="team">
          <ul className={t.grid}>
            {TEAM.map(p => (
              <li key={p.name} className={t.card}>
                <span className={t.avatar} aria-hidden="true">{initials(p.name)}</span>
                <h3 className={t.name}>{p.name}</h3>
                <p className={t.role}>{p.role}</p>
                <a className={t.link} href={`mailto:${p.email}`}>{p.email}</a>
              </li>
            ))}
            <li className={`${t.card} ${t.join}`}>
              <span className={t.avatar} aria-hidden="true">+</span>
              <h3 className={t.name}>You?</h3>
              <p className={t.role}>Founding engineers and a GTM intern</p>
              <Link className={t.link} href="/careers">See open roles →</Link>
            </li>
          </ul>
        </Section>

      </main>
      <SiteFooter />
    </>
  );
}
