# Clove OS Lab

Model experiments and their saved results. Each project keeps its own README,
commands and reports; this page says what each one is and where its result is.

Most of this work was done under the earlier SOVA name, so folder, package and
job names still say `sova`. Figures below are copied from the linked reports.
Read the report for scope and limits before quoting one.

## Projects

| Project | Question | Result so far |
| --- | --- | --- |
| [sova-sys1](#sova-sys1) | Can a small open-weight model make one-pass contract decisions well enough to be useful? | LoRA on Qwen3-4B scored 86.0% on the scored ContractNLI development examples against a 60.3% baseline |
| [decision models](decision%20models/README.md) | Can a decision model check that a cited passage supports a financial claim? How do Vega and Rune compare on ContractNLI? | Finance verifier prototype with six replay cases; Rune 81.09% and Vega 65.13% on full ContractNLI |
| [kv-cache-transfer](kv-cache-transfer/README.md) | Can a small model's cache be mapped into a larger model to cut prefill time without losing answer quality? | Did not pass: mapped accuracy 50.82% against native 59.11%, with no cold speedup |
| [sova-frontier-baselines](sova-frontier-baselines/README.md) | How do hosted vision models score on a ParseBench 2 sample? | 117-request pilot across three Fireworks models completed 14 November 2026 |

## sova-sys1

One Python project with a package per step. Start with the
[model connector](sova-sys1/sova_model/README.md).

| Package | Purpose |
| --- | --- |
| [sova_data](sova-sys1/sova_data/README.md) | ContractNLI data loader |
| [sova_model](sova-sys1/sova_model/README.md) | One-forward-pass decision connector for Qwen3-4B |
| [sova_eval](sova-sys1/sova_eval/README.md) | Baseline evaluation on the ContractNLI development set |
| [sova_train](sova-sys1/sova_train/README.md) | Rank-8 LoRA training on the decision task |
| [sova_bench](sova-sys1/sova_bench/README.md) | Accuracy and latency benchmark of baseline and adapter |
| [sova_student](sova-sys1/sova_student/README.md) | Attention-free Mamba-2 student models |
| [sova_fincalc](sova-sys1/sova_fincalc/README.md) | Zero-shot finance transfer test of the legal student |
| [sova_laya](sova-sys1/sova_laya/README.md) | Stock Laya checkpoint on finance NLI and CSQA2 |
| [sova_question](sova-sys1/sova_question/README.md) | Question-first yes/no baseline |

Reports, in `sova-sys1/reports/`:

- [Legal LoRA run](sova-sys1/reports/legal-lora-current-run.md): the 60.3% to
  86.0% development comparison and its coverage limits.
- [Legal benchmark](sova-sys1/reports/legal-benchmark-current-run.md): accuracy
  and latency of the baseline and adapter on the same decisions.
- [Attention-free students](sova-sys1/reports/legal-student-current-run.md):
  the Mamba-2 student training run.
- [Jev comparison](sova-sys1/reports/jev-contractnli-comparison.md): the
  students against a published model on the same 510 development decisions.
- [Stock Laya on the M5 Mac](sova-sys1/reports/laya-m5-20261111/RESULTS.md):
  finance NLI and CSQA2 accuracy near the majority-class reference.

## decision models

Beyond the [finance claim verifier](decision%20models/README.md), this folder
holds the 25 November 2026 ContractNLI comparisons:

- [Rune versus Vega on full ContractNLI](decision%20models/CONTRACTNLI_FULL_COMPARISON.md)
- [Rune on the development set](decision%20models/rune-dev-20261125/RESULTS.md)
- [Vega continual learning](decision%20models/vega-continual/README.md), with a
  [human-gold versus GLM feedback comparison](decision%20models/vega-continual/results-gold-a01/COMPARISON.md)
- [Laya HighwayEnv smoke test](decision%20models/laya-highway/README.md), an
  integration check and not a performance evaluation

`vega-3d-walkthrough/` and `vega-math-visual/` are explainer visuals, not
experiments. The README in `vega-3d-walkthrough/` is the unedited Remotion
template.

## kv-cache-transfer

The largest set of notes in the Lab. Read in this order:

1. [README](kv-cache-transfer/README.md): the verification protocol and the
   headline results.
2. [Final results](kv-cache-transfer/reports/sova-kv-full-20261118-132341-7daf/RESULTS.md)
   and the [failure analysis](kv-cache-transfer/research/failure-analysis-v2.md).
3. [Research index](kv-cache-transfer/research/README.md) for the plans,
   audits and the thesis drafts.

[HANDOFF.md](kv-cache-transfer/HANDOFF.md) documents a separate, working piece:
an installable same-model cache handoff module with an offline demo.

## Dataset scripts

Three scripts at this level fetch and check evaluation datasets. Raw files stay
outside Git; manifests record revisions, byte counts and SHA-256 hashes.

| Script | Purpose |
| --- | --- |
| `fetch_domain_datasets.py` | Download original dataset artifacts without running upstream code |
| `retry_finben.py` | Retry incomplete FinBen snapshots at their pinned revisions |
| `verify_domain_datasets.py` | Check downloads, unpack release archives safely and summarize |

## Rules

- Measured claims live here. The website and the `startup/` material cite
  them; they do not restate them without the scope and date.
- Follow the compute policy in each project's README: show the exact command,
  machine, estimated duration and cost, and output, and get approval before a
  paid run.
- Benchmark test splits are for evaluation only and stay out of training data.
