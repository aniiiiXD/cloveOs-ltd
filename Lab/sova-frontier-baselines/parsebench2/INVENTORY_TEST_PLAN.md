# All-model availability pass

Prepared 14 November 2026. **Completed after approval:** all 16 new requests succeeded; see [availability results](AVAILABILITY_RESULTS.md). The text below preserves the approved scope. This is the first access/compatibility step before expanding quality benchmarks.

## Scope

- All 19 `/models/` IDs in the authenticated saved listing receive an outcome row.
- Reuse successful existing ParseBench calls for Kimi K3, Qwen 3.8 Max and DeepSeek V4.1 Flash 1017. No repeat charges for those three.
- At most 16 new requests, one per other model ID; no alternate routes, retry loops, protocol fallback calls or deployments.
- Seven untested vision models get a small synthetic report image and one percentage-growth question. Six text models get the same synthetic facts as text. Correct answer: 25%.
- Qwen Embedding gets one batch of a query and three passages, checked for finite equal-sized vectors and retrieval of the relevant passage. Qwen Reranker gets one query/three-passage request.
- Rune uses the documented `/systemone` endpoint, with a multiple-choice growth question and a yes/no increase question in one request. Chat/completions is not used for Rune.
- A provider rejection is reported as a rejection, not replaced by a different model or a new deployment. Account authentication/billing errors stop further submissions. Model-specific failures are retained without retries.

These tiny fixtures are availability/sanity checks, not evidence of general quality, calibration, production readiness, or a stable latency distribution. Different roles have separate checks. No smoke score is merged into ParseBench quality scores. A full ParseBench expansion is outside this run's scope.

## Exact command

Working directory: `Lab/sova-frontier-baselines/parsebench2` (relative to the repository root)

```bash
python3 probe_inventory.py --execute --budget-usd 5
```

The script defaults to printing its offline plan unless `--execute` is present. It does not install packages or change training environments.

## Machines, time, cost and outputs

- Model inference runs on **Fireworks serverless**. The laptop orchestrates HTTP, renders one tiny synthetic PDF with its existing Poppler tool and writes results. No laptop GPU, local model or AWS compute.
- Estimated duration: **5–20 minutes**. Two requests in flight; 120-second request timeout; 20-minute submission deadline. An already running request can continue to its timeout after the deadline.
- Estimated new Fireworks cost: **$0.20–$3**. An application estimate guard stops new submissions near **$5**; it is not a provider-enforced dollar cap. Unknown/failed requests consume a $0.25 reservation in the guard, which is not measured usage or a guarantee of final billing.
- Known token cost uses Standard uncached rates. Reasoning tokens are already included in completion usage and are not added again. Unknown pricing/usage stays unknown. Prices for Inkling and the standalone Qwen3.8 2.4T endpoint are not assumed from a related model.
- Output: `output/access-probe-<UTC>/results.html`, `summary.json`, request/response files, a call ledger, synthetic fixture, source hash and frozen inventory/plan. API keys are read locally and never written into artifacts.

## Next stage

Once working access is established, freeze a separate quality-evaluation scope for the additional vision parsers on the original 39-page ParseBench sample. Text, retrieval and decision models need their own appropriate quality datasets. Availability results alone do not rank them.

## Compute policy

The local ask-before-compute skill requires approval for this exact new paid run after showing command, machines, duration, estimated cost and outputs. No paid calls have been made while preparing this plan. This run creates no persistent deployment or server that needs teardown.

## Primary sources

- [Fireworks Standard pricing](https://docs.fireworks.ai/serverless/pricing.md)
- [Embedding and reranking request shapes](https://docs.fireworks.ai/guides/querying-embeddings-models)
- [System One API and Rune request/response schema](https://docs.fireworks.ai/api-reference/post-systemone.md)
- [Saved authenticated inventory and parameter sources](MODEL_ACCESS.md)
