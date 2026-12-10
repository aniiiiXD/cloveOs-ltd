# Weight-space programming: working edits, no reliable accuracy gain

Prepared: 11 November 2026. Experiments: 3–4 November 2026.

## Outcome

We directly edited existing weights in `Qwen/Qwen3.5-0.8B` without gradient training. The edits changed predictions, and the experiment machinery worked. The strongest completed comparison did **not demonstrate a reliable accuracy improvement**: the selected edit scored 596/976 presentations against the original model's 595/976.

This report covers the completed direct-weight experiments and a draft X thread. It does not claim that weight-space programming is impossible or that we produced an improved model.

## What we actually did

The experiment loop was:

**Measure activations → rank candidate MLP columns → edit existing weights → compare answers and controls → restore weights.**

Activation/readout heuristics selected columns in MLP down-projection matrices. Candidate interventions scaled or zeroed those columns. We used no gradients or optimizer for these edits, but correct-answer labels informed the ranking and selection: this was a supervised search for useful edits.

The final selected intervention halved eight columns across layers 18, 22 and 23, targeting 8,192 weight entries. The checkpoint and architecture were otherwise preserved.

We checked that edits reached the live model, that restoring the original weights restored predictions, and that the saved patch reproduced its predictions after reloading. The larger experiment also included a matched random-column edit.

## What failed

### Earlier 32-question experiment

The best original-order result rose from **14/32 to 16/32**. Under rotated answer choices, those same candidates performed worse than the original model. None passed the predefined rotation control, so no candidate was promoted.

These were development results from a separate experiment. Rotating the same questions does not create independent validation examples.

### Larger completed experiment

We used custom subdivisions of OpenBookQA's official test source, with four cyclic answer orders per question. These are experimental scores, not the canonical OpenBookQA leaderboard protocol. The final questions were withheld from edit selection; earlier baseline runs may have generated outputs for some source questions.

| Stage | Unique questions | Presentations | Original | Selected edit |
|---|---:|---:|---:|---:|
| Diagnosis | 128 | 512 | 273/512 (53.32%) | 285/512 (55.66%) |
| Selection | 128 | 512 | 298/512 (58.20%) | 299/512 (58.40%) |
| Final comparison | 244 | 976 | 595/976 (60.96%) | 596/976 (61.07%) |

On the final comparison, the matched random edit scored **592/976 (60.66%)**. On selection it had scored 300/512, exceeding the selected edit's 299/512.

The selected edit corrected **33 previously wrong presentations** and broke **32 previously correct presentations**: a net gain of one. It helped two answer orders and hurt two.

The gain was **+0.102 percentage points**, with an approximate paired 95% interval of **−1.390 to +1.595 percentage points**, grouping the four rotations by question. The 976 presentations represent **244 unique questions**, not 976 independent questions.

Our interpretation is that the selected heuristic did not establish a reliable improvement on questions withheld from selection. The earlier gains were compatible with development-specific behavior or selection effects.

## Keep the other attempts separate

- **Astra search:** the separate external Astra attempt stopped on a provider rejection before testing a candidate edit. The completed edits above were assistant-designed and should not be attributed to that Astra run.
- **Later logical-deduction search:** one selected edit scored 1/9 against 0/9 for the original on a short development test. Independent confirmation was stopped before any edited confirmation result was available. That is inconclusive, not a completed validation failure or a validated improvement.
- **Decoding controls:** repetition-stop and answer-extraction experiments did not edit weights. Their token savings or recovered answers must not be presented as weight-edit gains.

## What this supports

We have a functioning system for applying, testing and reversing sparse weight edits. We do not have evidence of a reliably better model from these edits, or evidence of a serving-speed improvement.

A next experiment would need a stronger selection hypothesis and a fresh evaluation set. The 244 final questions have now been evaluated and cannot serve as a fresh test for future adaptive edits. No new experiment was run to prepare this report.

## Draft X thread

### 1/5

Tried weight-space programming on Qwen3.5-0.8B.

Inspect the model’s internals, then edit existing weights directly. No gradient training.

We changed its behaviour. We didn’t get a reliable accuracy improvement.

Here’s what failed 🧵

### 2/5

We used activation/readout heuristics to select MLP down-projection columns, then scaled or zeroed them.

The final candidate halved 8 columns: 8,192 targeted weight entries.

We verified the edits and checked that restoring weights restored predictions.

### 3/5

An earlier 32-question experiment went from 14/32 → 16/32.

Looked promising.

Then we rotated the answer choices, and the edited model performed worse than the original.

None of those candidates passed our rotation control.

### 4/5

On our custom held-out OpenBookQA subset:

Original: 595/976  
Edited: 596/976  
Random edit: 592/976

244 unique questions, each in 4 answer orders.

A gain of 0.10 percentage points. No convincing improvement.

### 5/5

Across those presentations, the edit fixed 33 errors and introduced 32.

My takeaway: changing weights is straightforward; finding changes that reliably generalize is the hard part.

The experiment loop worked. We haven’t demonstrated a better model.

## Evidence

The underlying experiment files are in the separate local `self/weight-space-experiment` project, which sits beside this repository and is not part of it. The links below resolve only on a machine that has that project checked out next to this one. This report does not copy datasets, checkpoints or raw logs into the startup folder.

- [Consolidated experiment report](../../self/weight-space-experiment/reports/project-summary-20261104/REPORT.md)
- [Completed first edit sweep](../../self/weight-space-experiment/reports/wsp-qwen08-edit01-20261103-130338/SUMMARY.md)
- [Completed larger comparison](../../self/weight-space-experiment/reports/wsp-qwen08-edit02-20261103-132324/SUMMARY.md)
- [Larger experiment protocol](../../self/weight-space-experiment/reports/edit02-protocol.md)
- [Machine-readable verified results](../../self/weight-space-experiment/reports/wsp-qwen08-edit02-20261103-132324/verified-report.json)
