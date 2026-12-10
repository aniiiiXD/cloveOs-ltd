# Clove OS backend

Shared infrastructure for training and serving: AWS connections, Terraform
stacks, the vLLM serving image, and the operations scripts that start, measure
and tear down compute.

Many identifiers here still use the earlier `sova` name (roles, buckets, key
prefix, environment variables). They are live; see the naming note in the
[root README](../README.md).

## Layout

```text
backend/
├── aws/           SageMaker endpoint config, model package, session watchdog
├── bedrock/       Bedrock model-import scripts and IAM policies
├── infra/         Terraform for the vLLM serving stack (default region us-east-2)
├── infra-mumbai/  A second copy of that stack for a Mumbai deployment
├── infra-train/   Terraform for the training box
├── serve/         Dockerfile and entrypoint for the pinned vLLM server
├── ops/           Deploy, teardown, benchmark, key, margin and training scripts
├── docs/          Serving architecture diagram (SVG and PNG)
└── archive/       Completed one-off records
```

## Documents

| Document | What it covers | Status |
| --- | --- | --- |
| [PROD_SERVING.md](PROD_SERVING.md) | The vLLM serving stack: layout, model sizing, costs, approval gates, runbook | Current serving design |
| [aws/README.md](aws/README.md) | Fin-o1-14B on a SageMaker endpoint, with its cost and cleanup rules | Prepared 24 October 2026; endpoint never launched |
| [bedrock/README.md](bedrock/README.md) | Fin-o1-14B through Bedrock Custom Model Import | Records the October 2026 release |
| [API_DESIGN.md](API_DESIGN.md) | API contract for three planned demos (extract, arena, private) | Design, 29 October 2026; nothing deployed |
| [SERVING_PLAN_DEMOS.md](SERVING_PLAN_DEMOS.md) | Model-by-demo matrix, quota and billing constraints, cost rules | Plan, 29 October 2026 |
| [AIRGAP_RUNBOOK.md](AIRGAP_RUNBOOK.md) | Private-inference options and a verification protocol | Design, 29 October 2026; no instance launched |
| [ops/CLOVE_KILL_SWITCH.md](ops/CLOVE_KILL_SWITCH.md) | Pointing `cloveos.com` back at the original site | Tool prepared 12 November 2026; not activated |
| [archive/2026-11-04-iam-deploy-policy.md](archive/2026-11-04-iam-deploy-policy.md) | Granting the deploy user permission to run the serving stack | Completed 4 November 2026 |

The gateway that fronts all of this is the website's API route. Its operator
reference is [website/docs/inference.md](../website/docs/inference.md).

## Operations scripts

All of these live in `ops/`. Anything that starts compute needs approval first.

| Script | Purpose |
| --- | --- |
| `deploy.sh` | Bring the serving stack up. Starts GPU billing. |
| `teardown.sh` | Remove every resource the serving stack created. |
| `bench.py` | Measure tokens per second and time to first token against a vLLM endpoint. |
| `keys.py` | Mint or verify `sk-sova-` API keys. |
| `margin.py` | Compare metered revenue with GPU cost from the gateway's usage lines. |
| `spin_up.sh`, `close_box.sh` | Start and stop the persistent training box. |
| `run_floor_baseline.sh`, `test_only.sh`, `train_and_download.sh`, `follow_through.sh` | Finance-1 floor-baseline training runs on a cloud GPU box. |
| `submit_control.py`, `submit_recipe_v1.py`, `submit_recipe_v1_use2.py` | Submit SageMaker training jobs that terminate on completion. |
| `watch_control.sh`, `watch_recipe_v1.sh` | Watch one specific past job each; the job names are hard-coded. |
| `clove_kill_switch.py` | The site switch described in `CLOVE_KILL_SWITCH.md`; tests in `ops/tests/`. |
| `clove_promo.py`, `clove_motion.py` | Prepare or render the Clove promo video. Paid steps need `--execute`. |

## Scope

- Anything that connects the labs or the website to cloud accounts, endpoints
  or policies lives here.
- The website's API route handlers stay in `website/src/app/api/` because
  Next.js requires them there. They call into what this folder deploys.

## Files that stay out of Git

Terraform state, `terraform.tfvars`, `.terraform/` and the training box's
private key (`infra-train/sova_train_key`) are ignored by the `.gitignore`
file inside each Terraform folder. Keep it that way.

## Compute policy

Show the exact command, machine, estimated duration and cost, and output, and
get approval before each paid run. Tear down dedicated compute when the
approved work ends.

## History

This folder was moved from `sova-labs/serving/` in the 29 October 2026
restructure. Older documents may still cite paths under `serving/`.
