# ContractNLI: human-gold versus GLM feedback

Both experiments used a fresh Vega 0.20.0 learner, the same 100 ContractNLI training contracts, the same two 50-contract update batches, and the same 61 development contracts (1,037 decisions). The only intended difference was the feedback label source. The 100 training contracts have 1,700 labels; the saved GLM predictions disagree with the human gold on 337. Baseline predictions matched exactly across runs. The test set remains untouched.

| Result | GLM feedback | Human-gold feedback |
|---|---:|---:|
| Overall accuracy | 618/1,037 (59.59%) | 613/1,037 (59.11%) |
| Entailment recall | 404/519 (77.84%) | 353/519 (68.02%) |
| Contradiction recall | 0/95 (0.00%) | 14/95 (14.74%) |
| NotMentioned recall | 214/423 (50.59%) | 246/423 (58.16%) |
| Decisions from learned heads | 732 | 732 |
| Engine abstentions | 299 | 295 |

Across the matched decisions, 491 were correct in both runs, 297 incorrect in both, 127 correct only with GLM feedback, and 122 correct only with gold feedback. Each run used learned heads for 12 of 17 questions, but the particular questions were not identical. No batches were held. The accuracy measure scores the top answer even for decisions where the engine abstained; head probabilities are not necessarily calibrated. The reduction in engine abstentions should not be read as validated autonomous coverage.

Gold feedback improves contradiction recall from zero but still misses 81 of 95 contradiction examples. Aggregate accuracy is 0.48 percentage points lower; this one development set does not establish a meaningful overall advantage for either feedback source. This dev set has now informed experimentation, so reserve the untouched test set for a final comparison.

The gold-feedback SageMaker job `sova-vega-gold-contractnli-20261125-a01` used 1,111 billable seconds. At the illustrative $1.515/hour rate, compute is about $0.47, excluding storage and other charges; AWS billing is authoritative. Predictions and learned state are in `results/`, and the separate GLM-feedback results are in `../results-a03/`.
