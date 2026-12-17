import type { Metadata } from "next";
import Link from "next/link";
import Button from "@/components/site/Button";
import PageHeader from "@/components/site/PageHeader";
import SiteFooter from "@/components/site/SiteFooter";
import SiteHeader from "@/components/site/SiteHeader";
import st from "@/components/site/site.module.css";
import { BOOKING_URL, CONTACT_EMAIL, CONTACT_MAILTO } from "@/lib/site";
import { MODEL_CATALOG } from "@/lib/model-catalog";
import CodeBlock from "./code-block";

// The public model catalog. The data lives in src/lib/model-catalog.ts, the
// same source the inference API validates against, so the page can never
// drift from what the endpoint actually accepts.
export const metadata: Metadata = {
  title: "API catalog | Clove OS",
  description: "Task-specialised presets behind one OpenAI-compatible endpoint.",
  robots: { index: false },
};

const ENDPOINT = "https://your-host.example/api/v1/chat/completions";

// One worked example prompt per catalog entry, keyed by model id.
const SAMPLE_PROMPTS: Record<string, string> = {
  "sova-finance": "Why does a card payment take two days to settle?",
  "sova-code": "What edge cases should a retry with exponential backoff handle?",
  "sova-reason": "A portfolio returns 8 percent, then loses 8 percent. What is the net return?",
  "qwen3-4b": "Draft a two-line follow-up for a late invoice.",
};

// String.raw keeps the shell line continuations literal.
function curlFor(model: string): string {
  const prompt = SAMPLE_PROMPTS[model] ?? "Introduce yourself in one sentence.";
  return String.raw`curl ${ENDPOINT} \
  -H "Authorization: Bearer $CLOVE_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{
    "model": "${model}",
    "messages": [
      { "role": "user", "content": "${prompt}" }
    ],
    "max_tokens": 256
  }'`;
}

export default function ModelsPage() {
  return (
    <>
      <SiteHeader />
      <main id="main-content">
        <PageHeader
          eyebrow="Inference API · catalog"
          title="The API catalog."
          lede="Task-specialised presets behind one OpenAI-compatible endpoint."
        />
        <div className={st.wrap}>
          <p className="mono mt-6 text-sm text-[var(--faint)]">POST /api/v1/chat/completions · metered per key</p>
        </div>

        <section className={`${st.wrap} ${st.section}`}>
          <div className="grid gap-5 lg:grid-cols-2">
            {MODEL_CATALOG.map((entry, i) => (
              <article
                key={entry.id}
                className="flex h-full min-w-0 flex-col rounded-xl border border-[var(--line)] bg-[var(--panel)] p-5 sm:p-6"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="mono text-[0.9rem] text-[var(--ink)]">Preset 0{i + 1}</p>
                  <span className="mono rounded-md border border-[var(--line-2)] px-2 py-0.5 text-[0.7rem] uppercase tracking-[0.08em] text-[var(--faint)]">
                    Preset
                  </span>
                </div>
                <h2 className="mt-4 text-xl font-semibold text-[var(--ink)]">{entry.label}</h2>
                <p className="mt-2 text-[0.95rem] leading-relaxed text-[var(--muted)]">{entry.blurb}</p>
                <div aria-hidden className="flex-1" />
                <div className="min-w-0">
                  <CodeBlock lang="bash" label="curl · preset" code={curlFor(entry.id)} />
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className={`${st.wrap} ${st.section}`}>
          <div className={st.panel}>
            <h2 className={st.h3}>Need something that is not listed?</h2>
            <p className={`${st.body} mt-3`}>
              Tell us the workload. If a small model trained on your work is the better answer, we will say so.
            </p>
            <div className={st.actions}>
              <Button href={CONTACT_MAILTO}>Email {CONTACT_EMAIL}</Button>
              <Button href={BOOKING_URL} variant="secondary">Book a call</Button>
            </div>
          </div>
          <p className={`${st.caption} mt-6`}>
            Every call is metered per key. Totals and per-model stats are in the{" "}
            <Link href="/portal" className="underline">portal</Link>.
          </p>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
