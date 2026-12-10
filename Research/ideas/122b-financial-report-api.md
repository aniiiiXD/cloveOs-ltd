# Research idea: SOVA Financial Report API with a post-trained 122B model

Recorded: 11 November 2026.

Status: proposed customer demo. No training, RL or hosting job has been launched for this proposal.

## Product and customers

Build an API for financial software companies and analyst teams that answers questions about uploaded financial reports with supporting evidence and checked calculations.

Example question: “Why did operating margin fall, and which figures explain it?”

Reports are ingested once into a customer's workspace. A subsequent API request can contain only the question and workspace identifier; retrieval happens on the server. Responses contain the answer, figures, units, reporting periods, supporting passages, calculation expression and verification status, or an abstention when evidence is insufficient.

The proposed commercial offer is a paid pilot on a customer's reports and representative questions, followed by a private deployment and usage or hosting fees. Customer demand and willingness to pay still need validation.

## Model

Use **Qwen3.5-122B-A10B**: 122B total parameters, with 10B active per token, released under Apache 2.0. This is a mixture-of-experts model; its active parameter count does not determine the memory needed to hold all weights.

Start with LoRA supervised fine-tuning of the existing model. The full large model remains behind the endpoint. Its official model card documents vLLM and SGLang serving.

Source: [Qwen model card](https://huggingface.co/Qwen/Qwen3.5-122B-A10B).

## Dataset

- Use TAT-QA as a seed: **13,215 training questions** across financial tables and text, including numerical derivations.
- Add verified examples from reports we have permission to use, including customer-authorized documents when available.
- Prepare records with evidence, question, operands, calculation, answer, units and period. Add abstention examples and checks for unsupported answers.
- Freeze a separate report/company-held-out evaluation before selecting training recipes. Do not assume the dataset's original context-level split provides company independence.
- Preserve the exact dataset release, licence and document provenance. The current author page states CC BY 4.0; the original paper used noncommercial wording, so record the permission attached to the actual release used.

Sources: [TAT-QA paper](https://aclanthology.org/2021.acl-long.254.pdf), [author project and licence](https://nextplusplus.github.io/TAT-QA/#contact).

## Build sequence

**Reports → verified training records → unchanged-model baseline → 122B LoRA SFT → evaluation → capped GRPO experiment → evaluation → inference optimization → customer API → paid pilot.**

1. Establish the unchanged model's accuracy and serving cost using the same evidence the adapted model will receive.
2. Fine-tune for evidence selection, calculation expressions, correct units, concise structured answers and abstention.
3. Test GRPO using verifiable calculation rewards. Check evidence support separately: correct arithmetic and valid citation IDs do not prove the answer is grounded.
4. Export the trained adapter/checkpoint and serve through vLLM or SGLang. Test quantization, batching and caching, then profile expensive kernels and optimize measured bottlenecks.
5. Demonstrate unchanged, post-trained and optimized versions side by side. Keep retrieval and hardware conditions controlled when attributing gains.

Kernel optimization and model post-training are separate workstreams. Neither accuracy gains nor serving speedups are established yet.

## Demo acceptance evidence

Measure numerical accuracy, units and period correctness, evidence support, abstention and coverage, p50/p95 end-to-end latency, time to first token, throughput under concurrency, and cost per correct answer.

Separate document ingestion time from query latency. A candidate advances only when its measured quality/cost tradeoff improves the intended customer workflow. Do not promise 100ms responses or a specific accuracy gain before measurement.

## Budget

**Planning envelope: $1,000–$3,000 for the first demo**, covering SFT, a capped RL experiment, evaluation and temporary serving. This is an experimental spending envelope, not a provider quote or a measured total. It excludes ongoing hosting and founder/engineering labour. Scope RL and serving duration to the agreed cap before launching jobs.

At the price checked on 11 November 2026, Together lists Qwen3.5-122B-A10B LoRA SFT at **$4.20 per million processed tokens**, with a $10 minimum charge.

Illustrative SFT calculation:

**10,000 examples × 2,000 tokens/example × 2 epochs = 40 million processed tokens → $168.**

That example covers training tokens only. Validation tokens, data generation/preparation, RL rollouts and updates, evaluation inference, storage and serving are additional. Neither the assumed example count nor average token length is a measured property of a prepared training set.

Ongoing hosting must be priced after selecting hardware, quantization, context limits, concurrency and utilization. The $1,000–$3,000 envelope is not a monthly production hosting estimate.

Sources: [Together pricing](https://www.together.ai/pricing), [supported fine-tuning models](https://docs.together.ai/docs/fine-tuning/supported-models).

## First milestone

A frozen evaluation set, a verified training manifest, an unchanged-model baseline specification and a scoped SFT job configuration. The eventual sales demo must show actual outputs and measured quality, latency and cost from the trained endpoint.
