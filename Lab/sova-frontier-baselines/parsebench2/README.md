# ParseBench 2 — direct Fireworks pilot

**Completed, 14 November 2026.** [Results and limitations](RESULTS.md), [verified summary](verified-summary.json), [CSV](results.csv). All 117 planned requests and offline scoring are finished; no worker remains running. Known token-cost estimate: $6.6886, excluding unknown usage on two failed requests and one cancelled duplicate attempt.

[Interactive HTML report](results.html): self-contained offline dashboard with quality/latency and quality/cost plots, six-dimension scores, CSV/JSON downloads and a print stylesheet. Its embedded data matches the verified summary. No API calls or new inference are made when opening it.

Updated 14 November with published parameter counts, architecture notes and a searchable authenticated [model inventory](MODEL_ACCESS.md). The saved [inventory JSON](model-access.json) contains 31 endpoint IDs: 19 model IDs and 12 routes/aliases. Listing and inference evidence are distinguished; only the three pilot entrants were tested. Other-provider access, fine-tuning entitlement and deployment readiness were not tested.

[Completed all-model availability pass](AVAILABILITY_RESULTS.md): all 16 new role-specific requests returned HTTP 200 and passed their synthetic fixture checks, with the existing three pilot entrants reused. All 19 model IDs now have inference evidence; only the original three have ParseBench quality scores. Known new token estimate is $0.00791655, excluding Inkling and standalone Qwen3.8 whose prices remain unverified. The standalone Qwen endpoint identified its response model as Qwen 3.8 Max; distinct served weights were not verified. [Original prepared scope](INVENTORY_TEST_PLAN.md). No job remains running.

Prepared 13 November 2026. No AWS resources, local models, PyTorch or GPU are used by this run. Inference runs on Fireworks. The laptop renders PDFs, sends HTTP requests, saves results and runs the official CPU scorers.

## Frozen scope

39 PDF/test-case pairs: three from each of the 13 upstream subsets, selected by a seeded path hash before inference. The manifest pins the dataset revision, source revision and every downloaded input hash. All six dimensions are covered: text, formatting, tables, charts, visual grounding and forms. This is a pilot, not the full 4,317-case benchmark; its aggregate must not be reported as a full benchmark score.

Models: Kimi K3, Qwen 3.8 Max and DeepSeek V4.1 Flash 1017, the image-capable members of our original six-model matrix. The runner verifies the capability metadata again before making paid calls. Total: **117 page parses**.

Use upstream layout prompts, 150-DPI page images, a shared 16,384-token completion allowance, temperature zero, provider-default reasoning settings, and concurrency two. Use the pinned, unmodified severity-aware scoring code. A small adapter changes only the OpenAI-compatible endpoint, token-limit field name, usage accounting and response recording. No judge model is needed.

## Command

From the repository root:

```bash
bash Lab/sova-frontier-baselines/parsebench2/run.sh
```

The launcher uses an isolated uv environment with Python 3.12 and the pinned source's OpenAI-compatible provider dependencies. It does not change existing training environments. The Fireworks key is read from the existing SOVA environment file and never printed or saved to this folder.

## Cost and duration

Original planning estimate: **$5–$25**, **15–45 minutes**, including dependency setup, API responses and CPU scoring. Actual execution and recovery exceeded that duration; measured latency and cost are in the results report. A usage-estimate guard stops new calls near $30, reserving $1 per in-flight request; it is not a provider-enforced account limit. Failed requests with uncertain billing consume their reservation in that guard. No SDK retries or per-file timeout retries. The original fail-closed behavior was revised as documented below; no model or inference parameters were substituted.

Prices used for estimates, USD per million input/output tokens: Kimi K3 $3/$15; Qwen 3.8 Max $2/$6; DeepSeek V4.1 Flash 1017 $0.30/$1.20. Cached input is conservatively charged at the fresh-input rate. Completion usage already includes reasoning; never add it twice. Compare these estimates with actual provider billing before calling them invoiced cost.

## Outputs

Continuation note: the original pilot stopped after 15 requests because one Kimi table response hit its completion limit. The continuation keeps the same inputs, prompts, parameters and cost guard. It reuses completed parsing results, replays that saved partial response locally through the unmodified normalizer/scorer, and requests only previously unattempted pages. Partial responses retain explicit truncation flags and their original billed usage; they are scored as actually emitted, not silently regenerated or dropped. `local-replays.jsonl` records the recovery without adding another API charge.

The first recovery attempt failed to match the upstream randomized filename and issued one duplicate request, which was cancelled without a response. Its token usage and billing are unknown and recorded separately in `cancelled-attempts.json`; the usage guard reserves $1 for it. Recovery now uses PDF-content hashes and was verified in a mode that prohibits inference API calls. Use original API-ledger latency for comparisons, including truncated responses. The local replay's normalization time is not model-serving latency.

Transport-failure handling was revised after a Kimi HTTP 400: preserve each failed request as an endpoint failure and continue the originally planned unattempted cases. Previously rejected inputs are replayed as local failure records, never resent. No synthetic model response or fabricated zero-quality output is created. Credential/usage failures still stop the job. Both SDK and upstream provider retry loops are disabled. A quality score over fewer than 39 normalized outputs is conditional on available outputs and must be labeled as such; use the common scored-case intersection for a fair final quality comparison, alongside all-case endpoint failure rates. This handling change was made after observing failures and is part of the pilot's limitations.

Scoring audit clarified the preceding conditional-score concern: the pinned upstream evaluator explicitly synthesizes blank predictions for missing parse results and scores them as zero. Its report therefore retains three documents per subset, including the rejected insurance page. Final comparisons use all 39 frozen cases with that official failure handling, rather than discarding failures or using a common-success intersection.

The initial scoring process lacked the optional `llama-cloud` type dependency used by the layout adapters and did not register the inherited OpenAI layout adapter under `sova_fireworks`. Its aggregate was correctly null, not a complete score. `score_saved.py` fixes only this offline integration: install the declared `llamaparse` extra and register the existing OpenAI adapter for the identical output schema. It loads no model credentials and makes no inference calls. Use `scores_validated/<model>/_next_score.json` for validated six-dimension scores. The scorer implementation and all model outputs remain unchanged.

Offline scoring command (model ID example):

```bash
uv run --no-project --python 3.12 \
  --with './vendor/ParseBench-eb9270011e1bed1bcb9c43015f443c16060d16f5[openai,llamaparse]' \
  python score_saved.py --run 20261113-182603 --model fw_kimi-k3
```

`output/<timestamp>/` contains the frozen manifest, provider model inventory, raw API responses, usage/latency ledger, normalized parsing artifacts, official per-dimension scores and a summary. An incomplete model must not receive a headline score that conceals missing pages. Preserve API errors and completion-limit events separately from parsing-quality failures.

## Compute policy

Run only after approval of this exact command, scope, machines, duration, estimated cost and outputs. The laptop uses CPU for PDF rendering and deterministic scoring only; model work stays on Fireworks. No background server or cloud worker remains after completion. A failed run or expanded/full evaluation requires a separately scoped run.

## Sources

- https://benchmarkrouter.newmeasure.ai/benchmarks/parsebench
- https://github.com/run-llama/ParseBench
- https://huggingface.co/datasets/llamaindex/ParseBench-2
- https://fireworks.ai/pricing

Downloaded benchmark content and labels are evaluation-only and excluded from Git by default.
