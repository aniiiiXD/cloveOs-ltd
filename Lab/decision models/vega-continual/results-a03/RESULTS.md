# Vega continual-learning experiment on ContractNLI

SageMaker job `sova-vega-contractnli-20261125-a03` completed. Vega 0.20.0 with vegaml-learn 0.20.0 was evaluated on all 61 ContractNLI development contracts (1,037 decisions), then given the saved GLM 5.3 Flash predictions for 100 separate training contracts (1,700 teacher labels), then evaluated again on the same development contracts. No dev gold labels were used as feedback. Training used two batches of 50 contracts. The learner held no batches.

| Measure | Before | After |
|---|---:|---:|
| Accuracy, including the top answer even if the engine abstained | 411/1,037 (39.63%) | 618/1,037 (59.59%) |
| Entailment recall | 265/519 (51.06%) | 404/519 (77.84%) |
| Contradiction recall | 1/95 (1.05%) | 0/95 (0%) |
| NotMentioned recall | 145/423 (34.28%) | 214/423 (50.59%) |
| Engine abstentions | 1,016 | 299 |

A simple classifier that always predicts Entailment would score 519/1,037 (50.05%) on this dev set. Across the paired decisions, 305 switched from incorrect to correct and 98 from correct to incorrect. After training, heads answered 732 decisions across 12 questions and the base engine answered 305. The head's confidence is not a calibrated abstention signal; do not interpret the reduction in engine abstentions as proof of safe autonomous coverage. This experiment scores the engine's top choice even when it abstains.

The initial `learner_report` in metrics.json describes the starting state, not the final per-question training outcomes. The final per-decision readout is in `after.jsonl` and the learned state is in `learner-state`. The prior GLM and Laya 100-contract baseline used training contracts, not these dev contracts; it is not a paired comparison.

Training ran for 1,296 billable seconds (21m 36s). At the indicative $1.515/hour instance rate, compute is approximately $0.55 excluding storage and other costs; AWS billing is authoritative. Two earlier failed startup attempts used 244 and 315 billable seconds, about $0.24 combined at that illustrative rate. Results are development-set findings, not a final test-set estimate; the test split was not evaluated.
