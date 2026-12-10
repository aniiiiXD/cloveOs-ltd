# Fireworks frontier baselines

**Completed, 14 November 2026:** [ParseBench 2 direct Fireworks pilot](parsebench2/RESULTS.md): 39 pages per model, three models, 117 planned requests. Scores, latency, cost estimates and verification are saved alongside the report. No baseline or scoring process remains running.

## Cancelled BankerToolBench proposal (archived)

**Update, 13 November 2026:** the user clarified direct Fireworks API baselines. The AWS BankerToolBench path below is cancelled. Its submission stopped at IAM setup before any instance or inference started; the temporary credential object, bundle and empty role were removed. Do not execute `submit_aws.py` under the direct-API authorization. The replacement ParseBench 2 pilot is linked above; the remaining text documents the cancelled proposal.

Prepared 13 November 2026. `matrix.json` freezes six model IDs returned by the authenticated Fireworks models API, five task UUIDs and the benchmark/data revisions. Model listing succeeded; inference access and credit balance have not been tested.

## First run

BankerToolBench pilot: **5 tasks × 6 models = 30 task attempts**, one attempt per pairing. Models: Kimi K3, Qwen 3.8 Max, GLM 5.3, DeepSeek V4.1 Flash 1017, MiniMax M3 and GPT-OSS 120B (reference).

The five tasks are the first five UUIDs in lexical order, selected before inference. This is a small convenience pilot, not a representative sample or full-benchmark score. Fireworks does not expose all proprietary frontier models; GPT/Claude/Gemini frontier results are not included.

Use the same OpenCode agent, task inputs, tool servers, model output allowance, environment and per-task timeouts across entrants. Freeze the installed OpenCode/verifier dependency versions in the execution receipt before interpreting differences; runtime integration is not yet smoke-tested.

## Grading

The upstream default judge is Gemini 3 Flash; no Gemini credential was found in the checked SOVA environment files. This pilot instead proposes one fixed Fireworks **Ember-1** judge, which is not an entrant. Its capability and grading calibration still need a smoke check. This is a custom SOVA protocol, not an official leaderboard-equivalent result. The runner adds one provider-to-credential mapping to the pinned adapter so LiteLLM can use Fireworks.

Compare weighted rubric score, strict all-critical-criteria pass rate where the saved rubric permits it, successful/error/timeout counts, wall time, token usage and reported cost. Keep errors separate from completed wrong answers; show attempted-task denominators. Missing cost or usage fields stay unknown. Do not report provider invoice totals from inferred token prices alone.

## AWS execution

Run Docker/Harbor on an ephemeral AWS CPU worker; inference and judging run on Fireworks. No AWS GPU is required. Existing S3 bucket: `sova-finance1-artifacts-use2-169970912263` in `us-east-2`.

Worker requirements: Linux EC2, Docker daemon, uv, AWS CLI, permission to upload to an isolated S3 run prefix, and adequate disk/RAM for benchmark containers and shared files. The submitter requests one `m7i.4xlarge` (16 vCPU/64 GiB) with 200 GiB disk; availability and the actual rate still need confirmation. It creates a dedicated role/profile restricted to this run's S3 prefix, plus a security group with no inbound rules. It does not reuse the unrelated `float-validator-ec2-role` instance profile.

Provide `FIREWORKS_API_KEY`, `HF_TOKEN` and `SOVA_RESULTS_URI` securely as runtime environment variables. Do not commit credentials or include them in EC2 user-data. The runner refuses local Mac execution and does not create an AWS instance itself.

Exact submission command, from this directory on the laptop, **after approval**:

```bash
python3 submit_aws.py --execute
```

It submits one AWS CPU instance, installs the worker dependencies and delivers credentials through a private encrypted S3 object, not EC2 user-data. Credentials are loaded from the existing local SOVA/Hugging Face configuration without printing them. There is no SSH setup. A local submission receipt records the instance ID and S3 prefix. Monitor that receipt's instance until termination and clean up its temporary role/profile/security group after collection.

The worker invokes:

```bash
python3 run_worker.py --execute --work-dir /opt/sova-frontier-pilot-v1
```

The runner fetches pinned benchmark code without creating a nested Git repository, downloads the pinned dataset, generates tasks and the Harbor job, runs one upstream smoke fixture with the first entrant and the proposed judge, then starts the matrix only if smoke scores 1.0. Smoke is not part of the 30 benchmark attempts. It uploads available receipts/artifacts to S3. The dataset bootstrap includes shared tool data and can be substantial. Provider wiring, dependency installation and grader compatibility remain untested; no score exists yet.

## Budget and duration

Planning estimate **$100–$300 total** for 30 agent attempts, agentic grading and a temporary AWS CPU worker; this is not a quote or an enforced dollar cap. Allow **3–8 hours**, including environment/data setup. Token use, judging and retries inside provider clients can materially change cost. The worker runner has an eight-hour time budget; task timeouts and a token limit are not a dollar-spend guarantee.

Before launch, confirm the actual worker quote and Fireworks account spend limit. The submitter schedules OS shutdown after eight hours and sets EC2 shutdown behavior to terminate; its bootstrap also shuts down after success or failure. This is an OS-level watchdog, not a guaranteed independent control-plane deadline: monitor AWS and force termination if needed. The role can delete the temporary credential object; verify its deletion after the run, including boot/setup failures. Upload partial results even on failure. Stop after setup/smoke failure; do not silently substitute models or rerun failed jobs.

## Compute policy

The laptop performs file preparation and read-only inventory checks. Docker workloads run on AWS; model inference and grading run on Fireworks. Per-run approval requires the exact command, machine, duration, cost estimate and output. Do not execute this runner or install/start a background worker until the scoped run is approved. Terminate the worker and remove temporary credentials after collection; preserve S3 evidence.

## Sources

- https://github.com/Handshake-AI-Research/bankertoolbench
- https://huggingface.co/datasets/handshake-ai-research/bankertoolbench
- https://fireworks.ai/pricing
- https://docs.litellm.ai/docs/providers/fireworks_ai
- https://github.com/harbor-framework/harbor

Benchmark tasks are evaluation-only and must remain outside training corpora.
