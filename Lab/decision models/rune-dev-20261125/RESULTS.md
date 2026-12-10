# Fireworks Rune on ContractNLI development set

Run on the same 61 development contracts and 1,037 decisions used in the Vega continual-learning experiments. Fireworks `accounts/fireworks/routers/rune` received each complete contract and all 17 typed choice questions in one request, with up to four concurrent requests. The question wording and answer descriptions match the Vega evaluation. No requests failed.

| Model | Overall | Entailment recall | Contradiction recall | NotMentioned recall |
|---|---:|---:|---:|---:|
| Rune | 811/1,037 (78.21%) | 485/519 (93.45%) | 76/95 (80.00%) | 250/423 (59.10%) |
| Vega, gold feedback | 613/1,037 (59.11%) | 353/519 (68.02%) | 14/95 (14.74%) | 246/423 (58.16%) |
| Vega, GLM feedback | 618/1,037 (59.59%) | 404/519 (77.84%) | 0/95 (0.00%) | 214/423 (50.59%) |

Rune returned 61 responses in 20.2 seconds wall-clock, four parallel requests, 1.27 seconds mean elapsed per request. Reported usage was 288,640 input tokens including 2,071 cached input tokens, zero output tokens. The exact dollar charge is not provided by the API; check Fireworks billing for the router's applicable price. Runtime and concurrency vary with the provider and task.

Vega received question-by-question feature extraction internally; Rune used a multi-question request. This is a practical model-and-serving-system comparison, not an isolated model-only or latency comparison. Vega accuracy includes its top choice for answers that abstained: the gold-feedback model had 295 engine abstentions. These have not been assessed as safe-to-automate rates. Both use the same dev contracts, which were used in experiment iteration; the unseen test set is untouched. Decision IDs and gold labels were checked to match across both runs. Against the gold-feedback Vega run, Rune alone was right on 289 decisions, Vega alone on 91, both on 522, and neither on 135.

See `documents.jsonl` for each response and `metrics.json` for aggregate counts and usage.
