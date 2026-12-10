# Vega continual learning on ContractNLI

This experiment evaluates Vega 0.20.0's `vegaml-learn` 0.20.0 learner, not the older Laya 0.4.31 model in the prior baseline. Both packages are in `.venv`; the existing Laya environment is untouched. The current `vegaml-learn` package is licensed PolyForm Noncommercial 1.0.0; commercial use requires separate terms (see https://github.com/NandhaKishorM/vegaml/tree/main/learn).

The script creates one question for each of ContractNLI's 17 hypotheses. It scores the same held-out dev contracts before and after learning from the saved GLM labels on up to 100 training contracts. It saves individual decisions and aggregate accuracy, label recall, readouts, and abstentions. GLM labels are imperfect teacher feedback; gold labels are only used for dev scoring. The two-record smoke test checks integration only and cannot establish a change in accuracy. The 100-contract experiment is a preliminary evaluation; test contracts remain untouched. Timing and memory use are not yet measured.

Dependencies: `requirements.lock`. Downloaded Hugging Face revisions: `nandakishorm/vega-U` at `22303fad539fbaea5584e70619ab1680c1ae61b6` and `Qwen/Qwen3.5-0.8B` at `2fc06364715b967f1860aea9cf38778875588b17`. The code uses the local Hugging Face cache and requires a fresh output directory for each run. The configured model limit is 73,728 tokens, though effective input handling and runtime need verification in the smoke test.

## Compute policy

Local execution uses the Mac GPU; no new API calls are required because GLM feedback was already saved. Each compute run requires separate approval with its command, machine, expected duration, cost, and output. Estimate duration from a smoke test before requesting a full evaluation. No dedicated cloud deployment or instance is provisioned; tear down any that are later created.

## Check the cloud run

Run `./status.py` from this directory for a snapshot, or `./status.py --watch` to refresh every 30 seconds. It is read-only; Ctrl+C stops watching, not the job. It reports the SageMaker phase, recent CloudWatch logs, billing time once reported, and the S3 destination. For a different job use `./status.py --job JOB_NAME`. The AWS console also shows the same job and CloudWatch logs. Estimates are not the final bill.
