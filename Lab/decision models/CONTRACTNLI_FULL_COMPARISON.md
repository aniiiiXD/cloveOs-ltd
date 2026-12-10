# Full ContractNLI: Fireworks Rune versus Vega

All 607 contracts, 10,319 decisions, were scored by Fireworks `accounts/fireworks/routers/rune` and Vega 0.20.0 with the saved version-2 human-gold-feedback learner. The IDs and gold labels match for every decision. Rune received one complete contract plus 17 typed questions per request; three independent split runners used up to four concurrent requests each. Vega was restored and evaluated on one SageMaker `ml.g5.2xlarge` GPU. Its scores include the top answer even when the base engine abstained, so this does not measure auto-approval accuracy.

| Split | Decisions | Rune correct | Rune accuracy | Vega correct | Vega accuracy |
|---|---:|---:|---:|---:|---:|
| All | 10,319 | 8,368 | 81.09% | 6,721 | 65.13% |
| Train | 7,191 | 5,883 | 81.81% | 4,847 | 67.40% |
| Development | 1,037 | 812 | 78.30% | 613 | 59.11% |
| Test | 2,091 | 1,673 | 80.01% | 1,261 | 60.31% |
| Training contracts used as feedback (100) | 1,700 | 1,403 | 82.53% | 1,471 | 86.53% |
| Other training contracts (323) | 5,491 | 4,480 | 81.59% | 3,376 | 61.48% |

Vega received gold labels for the 100 seen training contracts. The seen score is in-sample, not a generalization estimate. The 123-contract test split was not used for Vega's feedback. Prior model pretraining exposure to this public benchmark is unknown. Development results had already informed experimentation. On test, Rune correctly predicted 158/220 contradictions (71.82%), versus Vega's 51/220 (23.18%). For the matched test decisions, both were correct on 1,099, Rune alone on 574, Vega alone on 162, and neither on 256.

Rune's three split runners reported 2,792,064 input tokens total, zero output tokens, no failed requests; the longest runner completed in 79.2 seconds. The actual provider charge was not returned by the API. SageMaker reported 2,111 billable seconds (35m11s), approximately $0.89 at the illustrative $1.515/hour rate, excluding storage and other costs; final billing is authoritative. Queue time is separate. These are different models and serving paths; run times are not a controlled model-only speed comparison.

Artifacts: `rune-full-20261125-{train,dev,test}/` and `vega-continual/results-vega-all-a01/results/`.
