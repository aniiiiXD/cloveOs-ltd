import type { Metadata } from "next";
import Button from "@/components/site/Button";
import PageHeader from "@/components/site/PageHeader";
import Section from "@/components/site/Section";
import SiteFooter from "@/components/site/SiteFooter";
import SiteHeader from "@/components/site/SiteHeader";
import s from "@/components/site/site.module.css";
import { CONTACT_EMAIL } from "@/lib/site";
import OpenRoles, { type Role } from "./OpenRoles";

export const metadata: Metadata = {
  title: "Careers | Clove OS",
  description: "Open roles: founding engineers and a GTM intern. Send us three things you have built.",
};

const mail = (subject: string) => `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}`;

const OPEN: Role[] = [
  {
    title: "Founding engineer",
    team: "Engineering",
    meta: "2 openings",
    blurb: "Own work end to end: scope a problem for a team, build the model, the verifier and the harness around it, and run it in production.",
    href: mail("Founding engineer"),
  },
  {
    title: "GTM intern",
    team: "Go to market",
    meta: "1 opening",
    blurb: "Find the teams blocked on AI, run discovery calls and help turn each conversation into a small first project.",
    href: mail("GTM intern"),
  },
];

const PROOF = [
  { n: "01", body: "Agents you designed and put in front of real users." },
  { n: "02", body: "Models you quantized, tuned or served, and how you knew they worked." },
  { n: "03", body: "Work close to GPUs: kernels, inference, training runs." },
  { n: "04", body: "For GTM: campaigns you ran, and what came back." },
];

export default function CareersPage() {
  return (
    <>
      <SiteHeader />
      <main id="main-content">
        <PageHeader eyebrow="Careers" title="Build AI that ships." lede="A small team that hires slowly. Pick a role below, then show us what you have built." />

        <Section id="roles">
          <OpenRoles roles={OPEN} />
        </Section>

        <Section id="send" title="Send us what you have made.">
          <p className={s.body} style={{ marginBottom: 28 }}>
            Skip the CV. Send us three projects, as GitHub or live links: public repos with real stars, products people use. Three that matter beat ten that do not.
          </p>
          <ol className={s.list}>
            {PROOF.map(x => (
              <li key={x.n}>
                <span>{x.n}</span>
                <span>{x.body}</span>
              </li>
            ))}
          </ol>
          <div className={s.actions} style={{ marginBottom: 72 }}>
            <Button href={`${mail("Here is what I have made")}&body=${encodeURIComponent("Role:\n\nThree links (GitHub or live):\n1.\n2.\n3.\n\nOne line on what you did in each:\n")}`}>Write to us</Button>
            <span className={s.body} style={{ alignSelf: "center" }}>{CONTACT_EMAIL}</span>
          </div>
        </Section>
      </main>
      <SiteFooter />
    </>
  );
}
