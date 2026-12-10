# ParseBench 2: Fireworks vision-model pilot

Completed 14 November 2026 (Asia/Kolkata). Run: `20261113-182603` (UTC identifier).

**117 planned requests completed: the same 39 page cases across three models.** This is a stratified pilot, not a full 4,317-case ParseBench 2 score. No SOVA model was trained or optimized in this experiment.

## Results

| Fireworks model | Pilot score /100 | Median API latency | P95 API latency | Known token-cost estimate, 39 attempts | Truncated | API failures |
|---|---:|---:|---:|---:|---:|---:|
| Kimi K3 | 67.55 | 91.6s | 212.7s | $4.434 | 4 | 1 |
| Qwen 3.8 Max | 65.08 | 67.4s | 177.9s | $1.871 | 3 | 1 |
| DeepSeek V4.1 Flash 1017 | 52.01 | 21.8s | 53.2s | $0.383 | 9 | 0 |

The score is a weighted parsing-quality measure, not percentage accuracy. It uses the official six-dimension aggregate. Missing parser responses are counted as blank-output zeros by the upstream evaluator, so all 39 cases remain in every score. Truncated responses are scored as actually emitted and flagged separately.

Latency covers API upload/request, server work, generation and response receipt for the 38/38/39 returned responses respectively, including truncated ones. It excludes local PDF rendering and scoring; it is not time to first token. The locally replayed response uses its original API-ledger latency, not its offline normalization time.

**Known token-cost estimate: $6.6886 total.** Cached input is conservatively priced at the uncached rate. Two failed planned requests and one cancelled duplicate request had no returned usage; their billing is unknown. This is not a provider invoice.

## Dimension scores

| Model | Text | Formatting | Tables | Charts | Layout | Forms |
|---|---:|---:|---:|---:|---:|---:|
| Kimi K3 | 89.00 | 85.99 | 73.56 | 21.60 | 84.21 | 50.92 |
| Qwen 3.8 Max | 87.00 | 89.72 | 72.30 | 20.14 | 64.98 | 56.34 |
| DeepSeek V4.1 Flash 1017 | 82.80 | 87.25 | 65.44 | 0.00 | 28.61 | 47.95 |

## Interpretation

- Kimi has the highest observed pilot quality score. Qwen trades a small score decrease for lower token cost and median latency in this configuration.
- DeepSeek is the fastest and cheapest of these three here, with substantially lower parsing quality, especially on this pilot’s charts and layout pages.
- Charts and forms are clear areas to investigate. Do not infer a universal model ranking from three cases per subset.

## Protocol

Three PDF/test pairs from each of 13 subsets, selected by a fixed hash seed before inference. All 39 PDFs are distinct and single-page. Inputs, prompts, 150-DPI rendering, 16,384-token completion ceiling, temperature zero and concurrency two were shared. Provider-default reasoning was retained, so reasoning compute was not matched across models. Models were run sequentially on Fireworks serverless; this does not isolate architecture or hardware effects.

Use the pinned upstream severity-aware scorer and its dataset-specific weights, followed by the unweighted mean of six dimensions. This pilot has different sampling and deployment conditions from published full-benchmark leaderboards. Benchmark examples are evaluation-only and must stay out of training corpora.

## Execution and recovery audit

All model work ran on Fireworks. The laptop performed PDF rendering, HTTP orchestration, file collection and deterministic scoring. The earlier AWS path was cancelled before any instance launched; its temporary credential object, bundle and empty role were removed.

The controller initially stopped on a Kimi completion-limit event. Its original partial response was preserved and replayed locally through the unmodified normalizer. A filename-matching bug during recovery caused one duplicate request; that attempt was cancelled without receiving usage and is separately recorded. Recovery was then verified using PDF hashes with inference prohibited. Completed requests were not otherwise regenerated.

Transport failures were retained and subsequent unattempted cases continued. SDK and provider retry loops were disabled. Model prompts, token ceiling and sampling parameters were unchanged. Failures were one Kimi HTTP 400 and one Qwen connection error.

The initial scorer lacked a layout type dependency and provider registration. Offline re-scoring added the declared SDK dependency and registered the inherited OpenAI-compatible layout adapter for the identical output schema; no model outputs or metric implementations changed and no inference calls were needed. Only the validated six-dimension scores are reported here.

## Verification and evidence

Verified 117 unique planned request records, 39 per model; unchanged hashes for all 78 PDF/test inputs; exact normalized-output content lineage to 115 returned API responses; response usage and token-cost arithmetic; all 39 cases retained per model; six populated dimensions and no scorer errors.

- [Machine-readable summary](verified-summary.json)
- [CSV comparison](results.csv)
- [Verification](verification.json)
- [Frozen sample manifest](manifest.json)
- [Raw run artifacts](output/20261113-182603/)
- [Controller and protocol](README.md)

Dataset revision: `a12c9785cd8cd015b5284e0ad0d74722091762f2`. Scorer source revision: `eb9270011e1bed1bcb9c43015f443c16060d16f5`. Fireworks model IDs and their capability inventory were saved; served weight revisions behind those IDs are not pinned.

Sources: [ParseBench code](https://github.com/run-llama/ParseBench), [ParseBench 2 dataset](https://huggingface.co/datasets/llamaindex/ParseBench-2), [benchmark catalog entry](https://benchmarkrouter.newmeasure.ai/benchmarks/parsebench), [Fireworks pricing](https://fireworks.ai/pricing).
