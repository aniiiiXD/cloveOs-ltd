# Stock Laya on the M5 Mac

Completed 11 November 2026. Runtime: 9m 17s. No training or cloud resources.

| Evaluation | Examples | Accuracy | Majority-class reference | Warm SDK p50 | Warm SDK p95 |
| --- | ---: | ---: | ---: | ---: | ---: |
| Synthetic finance NLI | 4,000 | 48.80% | 46.33% | 96.24 ms | 137.09 ms |
| CSQA2 question-only dev | 2,541 | 50.02% | 51.79% | 59.20 ms | 75.38 ms |

All 6,541 cases were scored. No truncation, context skips, CPU fallback or model-call errors occurred.

The 421,293,827-parameter English checkpoint ran batch-one FP32 on Apple M5 MPS with 24GB unified memory. Sampled peak MPS tensor allocation: 1.69 GB. Sampled peak MPS driver allocation: 2.17 GB. Process peak RSS: 1.98 GB. These counters use different memory accounting and must not be added together.

## What the results support

Laya runs locally with modest memory and short decision latency. The stock checkpoint does not meet a useful quality bar on these particular finance and question-only tasks: finance is only 2.475 percentage points above the majority reference, and CSQA2 is 1.77 points below it.

The finance model predicted Contradiction 2,829 times, Entailment 705 times, and NotMentioned 466 times. Recall was 78.14%, 25.33%, and 19.06%, respectively. This is a strong contradiction bias, not an all-one-class parser collapse.

Compared with the earlier legal-distilled Mamba student's 15.875% on the identical finance rows, Laya improved by 32.925 points. This is a checkpoint-and-prompt comparison across different hardware. It does not isolate architecture, and the Mac and A10G latency numbers must not be treated as a speed contest.

## Finance breakdown

| Case type | Correct / cases | Accuracy |
| --- | ---: | ---: |
| absent_subject | 27 / 209 | 12.9% |
| correct | 153 / 1135 | 13.5% |
| covenant_correct | 72 / 135 | 53.3% |
| covenant_flipped | 82 / 194 | 42.3% |
| inverted | 113 / 157 | 72.0% |
| lookup | 158 / 242 | 65.3% |
| missing_input | 94 / 426 | 22.1% |
| numeric_swap | 245 / 256 | 95.7% |
| slip | 512 / 680 | 75.3% |
| unit | 92 / 118 | 78.0% |
| wrong_entity | 404 / 448 | 90.2% |

## Calibration and timing scope

Finance multiclass Brier: 0.6649; top-label ECE: 11.13%. CSQA2 multiclass Brier: 0.6005; top-label ECE: 18.41%. Binary multiclass Brier sums both classes; divide by two before comparing with the Qwen runner's yes-only Brier. Upstream RLCD training does not establish calibration on these inputs.

Timing is a warmed, synchronized public Agent.predict call, including observation of unrounded logits. It excludes model loading, HTTP/network and separate preflight tokenization. Including preflight, local decision p50/p95 were 96.80/138.29 ms for finance and 59.67/75.95 ms for CSQA2. Memory is sampled after calls rather than a transient GPU high-water mark.

## Reproducibility and limits

- Model: convaiinnovations/laya, revision 85cc74ddae6109077ebe2853a9b3077fb6606a78. English 512-token checkpoint; no router or typed-decisions checkpoint used.
- Native choice for three-way finance; native noul with false→no and true→yes for CSQA2. No prompt tuning or evaluation-set calibration.
- Finance is a synthetic diagnostic. Neutral uses the comparison ID NotMentioned, whose old legal-model semantics may differ.
- CSQA2 uses one frozen question-as-state template and a general-knowledge yes/no instruction. Public-data pretraining exposure is unknown. This is not a claim about the best score possible with another template or a domain-specific fine-tune.
- Full prediction alignment, probability validation, metric recomputation and source hashes passed; see verification.json.
- Native Laya0.4.31 installed without dependencies. Existing Torch2.15.0 and Transformers4.52.4 were preserved; unrelated Vega and signed-policy dependencies remain intentionally absent.
- The SDK warned about clamping the checkpoint's unused choice:11+ temperature. This run used three-way choice and binary noul; their shipped temperature entries were unchanged.
- This experiment left no model process or inference service running. Model weights remain cached for reuse.

The next useful experiment is a domain-specific adaptation with independent held-out evaluation, or a stronger general-model baseline. These measurements do not justify serving the unchanged checkpoint for these tasks.
