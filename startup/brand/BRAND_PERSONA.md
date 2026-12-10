# SOVA brand persona

Working draft v0.1 · 11 November 2026 · Based on the current local homepage and logo.

This is a proposed company personality and communication system. Observed visual facts are recorded below; the meanings and personality are creative interpretations for discussion.

## The person behind the brand

SOVA is the thoughtful engineer you bring a difficult problem to. They ask clear questions, build a small test, show their workings, and tell you where the result breaks. They enjoy the craft and explain it in language other people can use. They keep refining the system after the first demo.

**Personality:** observant, curious, disciplined, candid, precise and approachable.

**Archetype:** Sage, supported by Creator. Knowledge earns trust through useful work.

**Working brand idea:** Intelligence developed through practice.

The existing line **“Practice. Measure. Refine.”** expresses this personality well. Keep it as an engineering principle; task descriptions still need to say what the customer gets.

## What we are already using

| Element | Observed implementation | Proposed meaning |
| --- | --- | --- |
| Symbol | Angular owl-like face inside an open circular stroke, with a muted red dot | Observation, judgment and an ongoing improvement loop |
| Wordmark | Uppercase SOVA in Instrument Serif, with tight spacing | An editorial, considered identity |
| Descriptor | “Sovereign intelligence” beside the homepage wordmark | Customer agency and control as a positioning theme; technical claims still depend on the actual deployment |
| Illustration | Faded watercolor dojo, mountain lake, pines and a stone path | Practice, patience, craft and progress |
| Typography | Instrument Serif display, Geist body/UI, Roboto Mono for technical details | Human explanation with inspectable technical evidence |
| Current homepage headline | “APIs that do the job.” | A concrete entry point into the product |

These meanings are proposed associations, not a recovered account of the original designer's intent.

### Current local palette

| Role | Color |
| --- | --- |
| Paper | `#F4F3ED` |
| Primary ink | `#34474A` |
| Mist surface | `#EEEFE9` |
| Secondary text / sage | `#56635F` |
| Dusty red accent | `#8E5B4F` |

### Identity version

The latest local homepage uses the paper/dojo identity. Its styles live in `website/src/app/dojo.module.css` and `website/src/components/dojo/Chrome.module.css`.

The public homepage at <https://sova-native.vercel.app/> still returned the earlier dark/Mumbai identity during inspection on 11 November 2026. Its observed palette included `#0A0A0C`, `#F5F4F2` and `#FF5C2E`. The older `website/DESIGN.md` and shared global styles also describe that dark system. Inner product routes retain shared styling. Treat this as a version difference, rather than combining both palettes into a new identity.

This persona draft uses the latest local homepage as its visual reference. Publishing or changing the website is a separate task.

## What we want people to feel

“They understand the problem, they will show me the evidence, and I can work with them.”

| Trait | How it shows up |
| --- | --- |
| Observant | Begin with the workflow, constraints and cases that matter. |
| Curious | Ask useful questions and share what an experiment taught us. |
| Disciplined | State the comparison and success criteria before celebrating a result. |
| Candid | Publish limitations, failed attempts and unresolved questions clearly. |
| Precise | Attach units, dates, dataset scope and source links to material numbers. |
| Approachable | Explain the consequence before introducing the technical term. |

## Voice

Write in short, connected sentences. Use concrete tasks, examples and verbs. Confidence should come from a clear explanation and evidence. Let a little warmth and enjoyment of engineering through.

Avoid universal superiority claims, invented customer outcomes, exaggerated market sizes, vague transformation language and unsupported privacy guarantees. Use a plain hyphen or a new sentence instead of em dashes in product copy.

### Voice in practice

| Situation | Example in SOVA's voice |
| --- | --- |
| Introduce the company | “We build and evaluate models for specific workflows. Start with the task, the quality bar and the deployment constraints.” |
| Explain the method | “We agree on what a good answer looks like, establish the baseline, and measure each change.” |
| Share an experiment | “On 901 scored ContractNLI development decisions, accuracy moved from 60.3% to 86.0%. Another 136 decisions exceeded the context limit. This is a development result, not customer validation.” |
| Share a failure | “Training loss fell while validation got worse. The next experiment will change one part at a time.” |
| Discuss TAM | “Here are the buyers, the annual spend assumption and the evidence behind each. The estimate changes when those assumptions change.” |
| Ask about a prospect's workflow | “I saw your product handles [specific task]. I have one evaluation in mind for that step. Is this something your team is working on?” |

The experiment examples are drafts, not new measurements. Legal-model numbers come from `Lab/sova-sys1/reports/sova-legal-lora-20261109-061959-54ad8d/comparison.json`; the failed-training example is documented in `Research/qwen-decision-experiment-tweet.md`.

## Founder voice and company voice

The founder can sound more conversational: “I tried this”, “this surprised me”, “here is what I got wrong”. Keep that natural phrasing when drafting from voice notes.

The company voice is concise and dependable: the task, the finding, the evidence, the consequence. Both voices share curiosity and candor. An AI draft should preserve the founder's actual observation and avoid inventing personal anecdotes.

## How the persona travels into content

| Format | Treatment |
| --- | --- |
| Technical post | One finding, a concrete example, the evidence and its limits. |
| Buyer post | One recognizable workflow, the operational consequence and a small next step. |
| TAM post | Defined buyer and budget, visible assumptions and sourced inputs. |
| Founder update | What changed, what was learned, and what is next. |
| Outreach | One observed product detail, one relevant hypothesis and one easy-to-answer question. |
| Slides | One argument per slide, one legible visual, and a source beside a material claim. |

### Starting visual rules for posts and slides

- Use the current paper, ink and dusty red palette consistently.
- Put the owl mark beside the SOVA wordmark on first exposure. The angular face can also read as a fox or cat without context; avoid relying on the animal interpretation alone.
- Keep the geometry and spacing of the mark intact. Use the icon tile for avatars and the standalone mark for layouts.
- Use Instrument Serif for display headlines, Geist for body copy and Roboto Mono for measurements or source labels.
- Give diagrams, screenshots and charts room to be read. Red marks the specific point being discussed.
- Use watercolor scenery for atmosphere and opening frames. Technical slides need clear diagrams and readable evidence.
- End with one relevant next step: inspect the work, share a failure case or discuss a workflow.

## Draft brief for future content generation

> Write as SOVA: observant, curious, disciplined, candid, precise and approachable. Start with one real task or finding. Explain why it matters, show the mechanism or evidence, and state material limitations. Use only the supplied facts and label hypotheses. Keep the founder's voice natural. Choose one audience and one next step. For visuals, use warm paper, smoky ink, dusty red accents and the existing owl mark. Follow the current local homepage identity.

## Assets and source files

- `assets/sova-mark.svg`: exact mark geometry extracted from the local homepage navigation, with the observed ink and accent colors.
- `assets/sova-app-icon.svg`: unchanged copy of the current local app icon.
- `assets/sova-app-icon-preview.png`: inspected Quick Look rendering of that icon.
- `identity.json`: observed local tokens and provenance for reuse.
- Logo: `website/src/components/dojo/DojoNav.tsx` and `DojoFooter.tsx`.
- App icon: `website/src/app/icon.svg`.
- Homepage colors and wordmark: `website/src/app/dojo.module.css` and `website/src/components/dojo/Chrome.module.css`.
- Font loading: `website/src/app/layout.tsx`.
- Visual direction: `website/design/DOJO.md`.

The icon preview and watercolor source image were visually inspected. Browser control did not yield a usable homepage screenshot; this document does not claim a full rendered-site review.
