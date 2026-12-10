# Sova finance claim verifier

Check whether a financial answer's cited passages actually establish each claim. The existing demo parses a brief, checks known sample figures, and checks that citation IDs exist. A real section ID can still point to an unrelated passage. This verifier takes the proposed claim and the text behind its citations, then scores `supported`, `contradicted`, and `insufficient_evidence`.

The insertion point is immediately after `parseBrief` in the [finance demo route](../../website/src/app/api/demo/run/route.ts). Today the demo attaches a single citation list to the brief. Live wiring needs a source ID list for each claim, which the replay cases supply explicitly. For the proposed [Financial Report API](../../Research/ideas/122b-financial-report-api.md), the generator supplies these claims and source IDs, and retrieval supplies the corresponding passages. Code checks calculations against the operands. The verifier checks evidence support, including entity, reporting period, and qualifications, so the application can retrieve more evidence or send flagged claims for review.

## First prototype

[`finance_verifier.py`](finance_verifier.py) reuses the existing pinned Qwen3-4B scorer. It reads the scores for three answer tokens in one forward pass per claim. Its finance prompt and output schema can also be used with a future adapter trained on finance examples. These baseline scores are uncalibrated, so the prototype is intended for offline replay and, after evaluation, shadow scoring.

[`finance_cases.json`](finance_cases.json) contains six hand-labeled examples against the [saved demo excerpts](../../website/src/lib/demo-recordings.json). The cases cover a correct citation, a wrong value, an unsupported forecast, a value assigned to the wrong year, and a real citation that points to the wrong section. The replay resolves only each case's cited passages and sends only those passages and the claim to the scorer. Expected labels appear in the output for inspection.

For a caller with its own evidence retrieval, pass one JSON request with this shape.

```json
{
  "claim": "Two customers account for 31% of annual revenue.",
  "evidence": {"S4": "Two customers represent 31% of annual revenue."}
}
```

Use `--request path/to/request.json` in place of `--replay`. The response includes the label, scores, and the IDs of passages supplied to the verifier. Empty evidence yields `insufficient_evidence`. An overlong input yields `context_too_long` for the caller to handle with shorter passages or review.

## Use cases in the stack

| Use case | Where it fits | Decision |
| --- | --- | --- |
| Financial claim verification | After answer generation in the finance demo or Financial Report API | Is each claim supported, contradicted, or unresolved by its citations? |
| Model escalation | After a small model drafts an answer and before calling a larger model | Can the answer be used, or does it need another retrieval or a stronger model? |
| Contract screening | After retrieving a clause with the legal decision pipeline | Does this clause meet a review criterion, conflict with it, or leave it unanswered? |
| Tool selection | Before a Clove agent's tool call | Which permitted read-only tool can supply the missing evidence? Kernel policy still enforces permissions. |

Finance is the first use case because it has saved inputs and outputs and a planned API field for verification. The existing finance-transfer results make the checkpoints useful as comparison baselines. The distilled legal student recorded 15.875% on synthetic FinCalc-NLI, and stock Laya recorded 48.80% against a 46.33% majority baseline. [Saved finance diagnostics](../sova-sys1/reports/laya-m5-20261111/RESULTS.md)

## First trained version

Label evidence and claim pairs from reports available for this use. Include correct claims and paired mutations that swap periods, units, entities, or qualifiers. Include cases where a citation exists but the relevant fact is absent. Keep the six replay cases as wiring examples and split the actual data by issuer or document family before training.

Use the existing Qwen one-pass scorer as the baseline, then adapt the query and value projections with the [Lab's LoRA recipe](../sova-sys1/sova_train/README.md) on the finance labels and prompt. Fit confidence thresholds on a separate calibration split. On held-out issuers, measure the fraction of unsupported claims that pass the gate, the precision and coverage of accepted claims, per-class recall, Brier score, and end-to-end latency before moving from shadow scoring to filtering live answers.

## Compute policy

The `ask-before-compute` skill calls for approval of the exact command, machine, estimated duration and cost, and output for each run. The six-case smoke replay uses the cached 4-bit Qwen model on the Mac via MLX, takes an estimated 15–60 seconds, and uses no cloud resources. It prints six JSON decisions and exits. Run from the repository root after approval.

```sh
PYTHONPATH=Lab/sova-sys1 Lab/sova-sys1/.venv/bin/python -B 'Lab/decision models/finance_verifier.py' --replay
```

Use a capped cloud job for training and larger evaluations. Save the adapter and reports to the job's artifact storage and terminate the worker after the run or at its runtime cap.
