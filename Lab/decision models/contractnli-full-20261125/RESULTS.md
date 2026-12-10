# ContractNLI baseline on 100 contracts

The run stopped after the first 100 contracts in the original training split, at the user's request. All 1,700 decisions were scored by both models.

| Model | Correct | Accuracy |
| --- | ---: | ---: |
| Laya 0.4.31, English 421M | 618 / 1,700 | 36.35% |
| Hyde GLM 5.3 Flash | 1,363 / 1,700 | 80.18% |
| Always choose Entailment, the most frequent label in this sample | 838 / 1,700 | 49.29% |

| Gold label | Count | Laya correct | GLM correct |
| --- | ---: | ---: | ---: |
| Entailment | 838 | 95 (11.34%) | 745 (88.90%) |
| Contradiction | 219 | 39 (17.81%) | 82 (37.44%) |
| NotMentioned | 643 | 484 (75.27%) | 536 (83.36%) |

Laya predicted NotMentioned 1,233 times. The models' inputs cover the full contract, but the inference methods differ. Laya's `predict_long` uses overlapping windows and selects the most confident window's answer. GLM receives the full contract and all 17 statements together in a single request. Both use the same three labels. This is a model-plus-inference-method comparison. Laya's most-confident-window approach may not establish whether a statement is absent from the whole contract.

These are the first 100 training contracts in dataset order. They are a convenience sample; their scores are not held-out test performance and may be affected by prior model exposure. There were no missing predictions among the 100 saved contracts. One additional contract began processing before the interrupt and is excluded.

GLM reported 227,126 input tokens and 11,135 output tokens for the 100 saved contracts. The dollar cost was not available from the API. See `predictions.jsonl` for each paired decision and `glm_documents.jsonl` for document-level responses and usage.
