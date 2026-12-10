# SOVA question-first baseline

The first experiment asks: can a general pretrained model answer a standalone
question or judge an assertion in one forward pass, and does improvement
transfer to a different question set? The input is one natural-language
request; callers do not supply candidate answers. This initial experiment's
output is **yes/no only**. It does not yet handle arbitrary answer types,
customer workflows, missing facts, or an abstention label.

## Data and separation

| Data | Local rows | Purpose | Source status |
| --- | ---: | --- | --- |
| CommonsenseQA 2.0 train | 9,264 | Fine-tuning candidate after exact-overlap filtering | Published training split; yes/no questions and assertions |
| CommonsenseQA 2.0 dev | 2,541 | Development accuracy and error analysis | Published dev split retained unchanged |
| StrategyQA original train | 2,290 | Question-only, out-of-domain evaluation | Original authors' 2,061/229 train/dev subdivision combined; **not** the official hidden test |
| FinCalc-NLI test | 4,000 | Existing finance diagnostic, in `sova_fincalc` | Synthetic evidence + statement, three labels; already evaluated on our older legal student |

CommonsenseQA 2.0 is from [AllenAI](https://github.com/allenai/csqa2),
whose repository provides the dataset and a CC BY 4.0 notice. StrategyQA is
from the [authors' repository](https://github.com/eladsegal/strategyqa): its
repository has an MIT license; the original data also include references to
Wikipedia evidence. Preserve attribution and check underlying rights before
redistribution or commercial use. Both source files and license notices are
downloaded under `datasets/raw/question-first/` and are git-ignored; the
tracked fetcher recreates them from pinned revisions and checks SHA-256.

Before emitting training data, `prepare` removes exact question matches with
either evaluation set and quarantines conflicting or repeated training
questions, preserving all evaluation rows. The output manifest records the
source revisions, checksums, label counts and removed-row totals. **Near
duplicates are not detected.** Published research has identified similar or
overlapping items in CommonsenseQA 2.0; a separate similarity audit is needed
before calling its development score leakage-free. See the
[GEM 2022 analysis](https://aclanthology.org/2022.gem-1.pdf).

StrategyQA must not be used for training or prompt tuning in this experiment.
Some examples depend on historical or changing facts, and model pretraining
may already include these public datasets. The OOD score is a research
diagnostic, not an untouched customer test. Reserve new customer-like
questions with independent human-reviewed answers for the later demo.

### Finance candidate, not included in training

[Sujet Finance Instruct](https://huggingface.co/datasets/sujet-ai/Sujet-Finance-Instruct-177k)
reports 20,547 finance yes/no items from the Headline task. The separately
published [FinBen Headline](https://huggingface.co/datasets/TheFinAI/en-headlines)
test split also has 20,547 items. This equality suggests possible test-set
reuse but does not prove identical records. Do not add the Sujet rows to
training until source-level split and overlap checks are complete. The FinBen
dataset is gated, and the current Hugging Face identity received access denied
when checked. The Sujet collection also aggregates 18 sources; its top-level
Apache tag alone does not establish the rights to every underlying record.

## Baselines and measures

1. Constant majority-label baseline chosen **from the cleaned training set**.
2. Untuned `Qwen/Qwen3-4B`, pinned revision, one forward pass.
3. Untuned `Qwen/Qwen3-32B`, pinned revision, same input and labels.
4. Future adapters can be evaluated by the same runner using `--adapter`.

The runner uses the model's next-token logits for the fixed internal Yes/No
output, with thinking mode disabled. No text is autoregressively generated;
the model still uses its original Transformer attention. This is an untuned
LM-head baseline, not a newly trained decision head. It never gives the gold
label or options to the user question. It checks token boundaries, rejects
overlong inputs rather than silently truncating, and records every result.

Each report contains total and scored accuracy, coverage, majority accuracy,
macro-F1, per-class recall and confusion counts, binary Brier score, ECE,
warm batch-one forward p50/p95, and peak CUDA allocated/reserved memory. The
Yes/No-normalized scores are **uncalibrated**, and latency excludes tokenizer,
model loading, HTTP and networking. Use identical splits, prompt, precision,
GPU and token limit for direct comparisons. A capped smoke run is a prefix,
not a representative benchmark. A 100 ms latency target is a hypothesis;
it is not established by this code.

Predictions are streamed to the output directory as the run progresses.
Treat a directory without `report.json` as incomplete. The runner does not
resume partial evaluations or automatically persist a local folder from a
managed cloud job: mount or upload its output to persistent storage.

The 80B-A3B model is intentionally not enabled in this runner: it is a
different Qwen architecture that needs a newer compatible Transformers stack
and more GPU memory. Validate that stack separately before reporting results.

## Reproduce the data

From `Lab/sova-sys1`:

```sh
python3 -m sova_question fetch
python3 -m sova_question prepare
```

`fetch` verifies existing files or downloads the small pinned sources and
notices. `prepare` writes `datasets/processed/question-first/v1/` and refuses
to overwrite an existing version. It emits `train.jsonl`, `dev.jsonl`,
`strategyqa_ood.jsonl` and `manifest.json`. Data and reports may contain
benchmark labels: never feed an evaluation JSONL to training.

Synthetic fixture tests, no network or model download:

```sh
python3 -B -m unittest discover -s tests -p test_question_first.py -v
```

## SageMaker worker jobs

The existing SOVA account and S3 bucket can run the first 4B experiment as
two separate SageMaker training jobs, including inference-only evaluation.
The submitter defaults to **prepare only**: it packages a minimal, hashed
bundle in a temporary directory and prints the job request without contacting
AWS. It requires the prepared `v1` dataset first. Explicit approval is needed
for each actual submit command.

| Job | Instance and precision | Hard runtime cap | Compute at $1.515/hour |
| --- | --- | ---: | ---: |
| 4B baseline on CommonsenseQA dev | One `ml.g5.2xlarge` A10G, FP16 | 1 hour | Up to ~$1.52 |
| 4B LoRA trial | Same | 2 hours | Up to ~$3.03 |

The price uses the Ohio on-demand rate observed on 2026-11-10; S3, worker
storage, transfer and taxes are extra. SageMaker stops the workers after the
job or the runtime cap. No persistent inference endpoint is created. The
training bundle contains only the training split; the baseline bundle has
the development and training splits (the latter verifies the majority
baseline). Neither contains StrategyQA held-out rows.

```sh
# Inspect only; no AWS call or job submission.
python3 -m sova_question.submit_sagemaker --mode baseline
python3 -m sova_question.submit_sagemaker --mode train

# Submit only after separate per-job approval.
python3 -m sova_question.submit_sagemaker --mode baseline --submit
python3 -m sova_question.submit_sagemaker --mode train --submit

# After a job reports Completed, collect and verify its own saved artifact.
python3 -m sova_question.collect_sagemaker JOB_NAME
```

The baseline's collector matches every row against the local frozen dev split
and recomputes the reported metrics. The training collector verifies the
adapter, training data and code hashes. Training is capped at 100 optimizer
steps and uploads adapter-only snapshots to S3; those snapshots do not contain
optimizer state. The submitter, worker and collector are written but have not
yet been exercised on SageMaker for this experiment. The 32B and 80B models
need a separate memory, runtime and quota check; this worker is 4B only.

## Portable CUDA handoff

The baseline runner also works as standalone CUDA code on one compatible GPU.
The exact provider, driver, runtime image, storage, access and budget must be
established before any non-SageMaker run. Ensure workers stop after the job
and save reports to persistent storage.

Install a CUDA-compatible PyTorch build for the machine, along with the
project's pinned `requirements-model.txt`. The optional
`requirements-question-optional.txt` adds bitsandbytes for NF4 and PEFT for
existing adapters; neither has been validated on a new provider's image.
`--allow-download` permits downloading the pinned model weights, which can be
many gigabytes. Without it, weights must already be cached. Example commands
below are **not submitted or run**:

```sh
python3 -m sova_question baseline --model qwen3-4b --split dev --four-bit --allow-download --output reports/question-first/qwen4b-dev
python3 -m sova_question baseline --model qwen3-32b --split dev --four-bit --allow-download --output reports/question-first/qwen32b-dev
python3 -m sova_question compare --mode models --baseline reports/question-first/qwen4b-dev --updated reports/question-first/qwen32b-dev --output reports/question-first/qwen4b-vs-32b.json
```

After the untuned baseline, an initial bounded LoRA job can train on the
cleaned CommonsenseQA 2.0 training data alone. The trained adapter can then be
evaluated with the same baseline runner:

```sh
python3 -m sova_question train --model qwen3-4b --max-steps 100 --four-bit --allow-download --output reports/question-first/qwen4b-lora
python3 -m sova_question baseline --model qwen3-4b --split dev --four-bit --adapter reports/question-first/qwen4b-lora/adapter --output reports/question-first/qwen4b-lora-dev
python3 -m sova_question compare --baseline reports/question-first/qwen4b-dev --updated reports/question-first/qwen4b-lora-dev --output reports/question-first/qwen4b-paired.json
```

The 100-step example intentionally processes only part of an epoch. The
training manifest reports how many examples were used, skipped lengths,
parameters, model revision and source data hash. Checkpoints contain adapter
weights only; they do **not** preserve optimizer state for exact resumption.
The example uses NF4 for both models so precision is consistent. This trainer
is written but has not been run or verified on a GPU yet.

Use `--split strategyqa_ood` only for a separately authorized, frozen
out-of-domain evaluation. A 32B NF4 model may need more than 24 GB of GPU
memory once runtime overhead is included; an out-of-memory failure is not a
benchmark result. The software and model have not yet been exercised on a new provider.

## Compute policy

The local `ask-before-compute` skill requires explicit per-run approval for
tests and GPU evaluations, including the exact command, machine, expected
duration, cost and output. This package never creates an Azure VM or endpoint.
Do not launch training or evaluation on the laptop; keep cloud runs bounded,
monitor them, persist outputs and stop billable resources when finished.

