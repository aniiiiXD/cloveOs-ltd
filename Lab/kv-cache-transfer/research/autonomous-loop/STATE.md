# Live autonomous loop handoff — 19 November 2026, 06:28 UTC

## Authorization and target

The user explicitly authorizes diagnose → fix → test → retry without per-run questions, overrides ask-before-compute, and asks for a warning if total cost goes past $50. Continue autonomously within the implemented $50 guard, reserving $5 for storage/transfer/billing extras. Do not ask for each run. Heavy model work stays on managed SageMaker; laptop only orchestration, tokenization, metadata and tiny offline tests. Do not end merely after submitting a job. No active goal-tool entry exists for this phase; do not infer one from ordinary requests.

Latest user question: “what is our target”. Answered in commentary: near-native larger-model answer quality by reusing a smaller model’s existing cache, avoiding most rereading, then prove quality on unseen documents and measure actual speed, memory and conversion costs. This was a question/steering, not cancellation. Preserve the original autonomous task.

## ACTIVE: component diagnostic

Job `sova-kv-component-probe-20261119-061314-b0e8`, receipt `reports/component-probe-v1/submission.json`. Poll:

    python3 scripts/poll_loop_job.py reports/component-probe-v1/submission.json

Last reported 26/30 development articles complete, native oracle controls passing, no errors. GPU allocated at06:17:53UTC after a four-minute queue. Same original thirty validation articles, native target16/30. Four arms: native256 prefix + mapped remainder; native ALL keys + mapped values; mapped keys + native ALL values; both native (must pass original probability-level native cache guard). Full native K/V substitutions are offline ORACLES, never deployable repairs or speed candidates. Also runs the native first256prefix tokens + unchanged question suffix at natural short positions, as a cheap changed-input competitor. No acceptance data bundled.

Fixed adapter is the immutable task-readout parent stage0, identical to the previous generic continuation checkpoint250: weights SHA `ef3182833e70fa661bd1605ca57f9145faeb97b24490efad35c81a9a930e441c`. Parent is Stopped, so diagnostic launcher accepts it. Stage counters in different workers have different meanings; preserve lineage.

Maximum1800seconds / $0.7575 compute, worker1500s. Actual project compute before this diagnostic ~ $7.76017, plus $5 reserved extras. One A10G quota: serialize all GPU jobs. No endpoints or idle EC2 boxes.

When complete: collect summary.json, rows.json, prefix-only-competitor/summary.json, protocol and final AWS metadata. Check full native controls and baseline reproduction before attributing error to K/V. Preserve all thirty records. Interpret the two oracle substitutions jointly; effects need not add.

## Conditional next repair: key geometry, prepared, NOT run

If the diagnostic points to keys, a cheap next intervention is gain-weighted, per-token target key-radius projection before RoPE. Qwen3 normalizes keys with learned k_norm gain before rotation. Native weighted radius approaches one when raw variance dominates epsilon; projection to one is explicitly an approximation/hypothesis, not proof of better direction or quality. It differs from the old forced global scalar RMS switch.

Code: `kvverify/key_geometry.py`; tests of weighted radius, absolute RoPE offsets, input/value immutability and invalid directions. `cloud/prefix_probe_submit.py --components --project-keys` adds the deployable `key_ellipsoid_native256` arm alongside native256 and component oracles. It stages CPU caches through GPU blocks; no native full-history key is used by this arm. Current active diagnostic archive does NOT include this arm.

Fresh frozen smoke: `reports/smoke-key-geometry-v1/test-results.json` — 180/180 offline tests passed. No source edits after it except documentation. Before allocation, launcher verifies current source hashes. If further edits occur, rerun smoke. Possible command AFTER active job terminal and evidence supports keys:

    ../sova-sys1/.venv/bin/python -m cloud.prefix_probe_submit --parent-receipt reports/task-readout-v1/submission.json --checkpoint-step 0 --components --project-keys --smoke-report reports/smoke-key-geometry-v1/test-results.json --output reports/key-geometry-v1 --submit

The current holdout evaluator DOES NOT yet implement key projection. If it qualifies, freeze the runtime policy together with the exact weights and add/test matching evaluation and timing support; never evaluate unchanged weights while dropping the projection. No cheap success claim from native-prefix guessing.

## Completed evidence

- Controlled all-head linear fit selected alpha .01: 14/30 correct,20/30 native agreement, KL2.452972. Same-head control9/30agreement, KL10.642249. Same calibration/depth/alpha; supports cross-head feature bottleneck for this family. `reports/linear-search-v1/RESULTS.md`.
- Generic continuation job `sova-kv-continuation-20261119-040413-3f18`: deliberately Stopped after536 logged updates. Selected250:15/30correct,22/30agreement,KL2.152670;500 regressed.2,442billable seconds (~$1.027675). Immutable checkpoint250 retained on S3. `reports/continuation-v2/RESULTS.md`.
- Native-prefix diagnostic completed all30; unchanged arm exactly reproduced previous decisions/probabilities/KL. Header5tokens:13correct,20agreement,KL1.526647. Native64:15,21,1.237461. Native256:16,23,0.945598. Native target16. Native256 averages5.12% of prefix tokens and improves KL on19/30articles. This partial recomputation is not free; no speed claim.595billable seconds ($0.250396). `reports/prefix-probe-v1/RESULTS.md`.
- Task first-answer pure soft-KL with native256: deliberately Stopped after102logged updates/102optimization articles. Stage0 16correct/23agreement/KL.945598;50 14/21/1.275206;100 16/23/1.028126. No improvement; stage0 remains selected. Full8059token backward and finite gradients passed, peak GPU14780MiB/host17332MiB.2,341billable seconds ($.985171). `reports/task-readout-v1/RESULTS.md`.
- Layer-ordered value correction `sova-kv-layer-readout-20261119-054938-d823`: Failed during layer15 strict manual attention equivalence. One of182,272elements differed2.7675e-5, above existing atol2e-5/rtol2e-4. Partial layers7:14correct/23agreement/KL1.485541;14:15/22/1.603382. Layers21/28 NOT evaluated. Selected remains original.1,168billable seconds ($.491533). `reports/layer-readout-v1/RESULTS.md` and collected/failure.txt.

## Numerical fix and calibration implementation

`kvverify/state_diagnostic.attention_readout` now matches official PyTorch2.5.1 math-SDPA ordering: sqrt(scale) on both Q/K before matmul, direct safe softmax, optional identical query blocking. Original helper used post-matmul scaling and exp(log_softmax). Exact CPU comparisons to real ATen math operator pass for grouped heads, positive/negative scales, fully masked rows and multiple blocks. Guard tolerance unchanged. The failed real-GPU fixture was NOT saved in the old run, so do not claim that exact GPU replay confirmed the fix. See `reports/layer-readout-v1/NUMERICAL_FIX.md`.

Future `cloud/layer_readout_worker.py` now records exact failing case/tensors on S3, actual fitted V weights per layer, and surrogate squared-error reductions. Those additions have NOT run. It uses24optimization articles ×4queries, current mapped query state, same fresh query KV, native-history substitution as offline reference, fixed K maps, layer-ordered V corrections, 1% feature-energy constraint. Our all-head/native256/full-history4096metric sampling differs from CacheBridge; label variations. Core replay/actual folded attention theorem/energy constraint tests passed. Native and mapped full-model-vs-layer streaming guards passed on REAL GPU before the failed calibration fit.

Primary paper checked through Firecrawl research-paper skill: https://arxiv.org/html/2609.00891#S4.SS2 and AppendixB. Official backend arithmetic: https://github.com/pytorch/pytorch/blob/v2.5.1/aten/src/ATen/native/transformers/attention.cpp#L789-L838. Local Transformers4.52.4 confirms k_norm precedes RoPE.

## Gates, acceptance and economics

Unchanged development promotion gate on original30articles: native correct>=12, candidate accuracy>=90%ofnative, native answer agreement>=80%(24/30), mean native full-vocabulary KL<=.5. Current best does NOT pass. Do not relax posthoc.

Reserved acceptance remains UNSEEN by any model: `datasets/loop-holdout-v1`,267QuALITY questions/15new articles,200HellaSwag records/200new source groups. All fit12000token cap (max7688). Preserve all records/errors, clustered paired uncertainty and absolute scores. Once observed, later redesign must call it development and find another independent acceptance set.

`cloud/holdout_submit.py` accepts Completed or Stopped continuation/layer_readout parents only after gate, selected checkpoint/hash/validation row/runtime prefix policy verification. Latest source hashes have changed since last holdout smoke: run a fresh `scripts/run_holdout_smoke.py` before any submission. The native256policy uses explicit full native fallback when prefix<=256; those HellaSwag rows cannot establish transfer quality/acceleration.

For native256candidate, also compare the cheap native first256-only competitor on all267questions; candidate must beat its point accuracy before timing qualifies. Engineering timing gate additionally requires all267actual transfers/error-free, native>=40%, candidate>=90%ofnative and agreement>=80%. Not a statistical noninferiority guarantee.

Prepared `kvverify/transfer_economics.py`:12unique articles,5repetitions, explicit warmup, randomized arms: native cold, transfer cold (charge source prefill), already-resident same-GPU source cache transfer (charge mapping/native256/query), native target cache hit. Cold/warm numerical parity required; report peak memory and cache setup/payload. No HTTP/remote transport/optimized production engine claim. Current pair has identical attention geometry/cache payload, so cold speedup is not guaranteed. No timing result yet.

## Environment and operational cautions

Root `Lab/kv-cache-transfer` (relative to the repository root); Python for tiny tests `../sova-sys1/.venv/bin/python`. AWS profilepasskarwado, us-east-2, account169970912263, bucket sova-finance1-artifacts-use2-169970912263, role sova-sagemaker-exec. Rate$1.515/hour, ml.g5.2xlarge, quota1. `cloud/autonomous_budget.reconcile(seconds)` reserves all active jobs at maximum +$5extras and refuses past$50. No other instance type is priced by ledger.

Models pinned Qwen3-0.6B(c1899de289a04d12100db370d81485cdf75e47ca) → Qwen3-1.7B(70d244cc86ccca08cf5af4e1e306ecf908b1ad5e). Float32/math-SDPA, Torch2.5.1immutable DLC, Transformers4.52.4. Both frozen,28layers/8KVheads/16queryheads/head128. No foundation weights downloaded to laptop. No new subagents spawned this turn. User’s unrelated dirty website/startup/backend files remain untouched; do not commit/push/clean them. Prior detailed chronology is archived in STATE_HISTORY_20261119_0628.md.


## Latest update — 06:45 UTC

Component diagnostic completed all30,712billable seconds (~$0.299633). Native256baseline16correct/23agreement/KL0.945592; native ALL keys15/23/.816183; native ALL values16/22/1.433635; both native16/30/~3.37e-10. All30native controls passed. Cheap prefix-only target13/30correct,18/30agreement, all30complete/error-free. Neither isolated state substitution fixes behavior; interactions matter. The mapped remainder contributes beyond this cheap competitor. Report reports/component-probe-v1/RESULTS.md. Best deployable remains0.945598/16/23, still FAILS unchanged promotion gate. Actual compute before next geometry job~$8.0598, plus$5reserved extras.

ACTIVE geometry job `sova-kv-component-probe-20261119-063552-d015`, receipt reports/key-geometry-v1/submission.json. It uses the original parent stage0weights and compares native256, deployable key_ellipsoid_native256, both-native oracle; also prefix-only competitor.180offline tests passed before its frozen archive; current local source later changed for matched fitting. Last known model loading. Max1800s/$0.7575, serial A10G. Poll it, collect exact failures if any, and await all30before selecting policy.

Prepared, NOT submitted: `cloud/matched_fit_worker.py`, matched_fit_submit.py, scripts/run_matched_fit_smoke.py.180/180fresh tests passed at reports/smoke-matched-fit-v1/test-results.json. It uses the exact115original optimization article IDs from parent metadata, full operational ChatML/user/Document prefixes (no question tokens in history), both native/source full prefill, up to1024distinct seeded positions/article after retained256, and original-position de-RoPE BEFORE sparse sampling. A real synthetic permutation-recovery test at sparse positions270..397 catches accidental renumbering. Separate centered all-head K/V banks refit on paired states; same aligned source layers; no new coupled architecture, no optimizer updates. Grid alphas1e-7,1e-5,.001,.01 and optional key policies none/target_rms_ellipsoid. Parent adapter is a comparison arm; select by mean native KL across original30development articles only. No acceptance inputs. Max5400s/$2.2725. Temporary KV is streamed onGPU, no54GBscratch data. Constructor50GBvolume enough.

Possible next command AFTER geometry job terminal, depending on result:

    ../sova-sys1/.venv/bin/python -m cloud.matched_fit_submit --parent-receipt reports/task-readout-v1/submission.json --smoke-report reports/smoke-matched-fit-v1/test-results.json --output reports/matched-fit-v1 --submit

Add --project-keys only if that policy is supported/useful; freezes an explicit none/projection grid. Do not launch merely because code exists if geometry already qualifies and a faster validated promotion route can finish. Holdout currently accepts only continuation/layer_readout and DOES NOT yet implement projection; extend/test matching runtime policy and candidate verification before evaluating a matched_fit or projection winner. Current source changes invalidate older holdout smoke; rerun fresh. Do not silently drop key projection. The active geometry job archive is fixed and unaffected by local matched-fit additions.


## Geometry negative result; matched refit submission — 06:53 UTC

Geometry job sova-kv-component-probe-20261119-063552-d015 Completed all30,732billable seconds($0.30805). Base native25616correct/23agreement/KL.945592; target-radius projection6correct/11agreement/KL4.706269; both native16/30/~3.37e-10. All30native guards pass. Projection REJECTED for this adapter; keep disabled. Prefix-only13correct/18agreement. Report reports/key-geometry-v1/RESULTS.md. Actual compute before matched job~$8.36785, plus$5extras reserve.

Submitting matched full-history paired refit with NO projection, original115calibration examples, alpha grid1e-7/1e-5/.001/.01. Latest frozen smoke reports/smoke-matched-fit-v2/test-results.json:181/181passed, includes sparse-original-position recovery and projection cold/warm consistency. Source now supports matched_fit parent in holdout and matching optional projection, but no acceptance has been run. Confirm actual job name from reports/matched-fit-v1/submission.json after launcher completes. Max5400s/$2.2725. Do not re-ask compute approval. Continue monitoring and diagnosis; goal still unresolved.


## ACTIVE matched-history refit — 06:55 UTC

Actual submitted job: `sova-kv-matched-fit-20261119-065411-6623`, receipt reports/matched-fit-v1/submission.json. NO key projection enabled. Poll with scripts/poll_loop_job.py. Max5400s/$2.2725compute.181source-frozen tests passed in smoke-matched-fit-v2 before submission. Latest holdout code now accepts matched_fit parents, verifies key policy, and applies the identical projection path/cost for cold and warm timing if ever enabled; new test makes projection nontrivial and catches warm-path omission. Fresh holdout smoke still required before any future acceptance allocation. Actual compute before this worker~$8.36785; all updates remain under the user$50cap/reserve.

No further GPU job should be launched while this one is active. Preserve alpha comparisons and original-parent control; select solely by native KL. If winner remains baseline or misses original gate, acceptance stays sealed. Continue evidence-driven loop; no final success/speed claim yet.

## Initializer control and matched refit completed

The initializer control completed all 30 development articles in 725 billable seconds. With native first-256 retention, the original ridge map scored 16/30 correct and 22/30 native agreement, with next-token KL 1.984611. Both-native replacement recovered 30/30 agreement and effectively zero KL. The later trained adapter remains best at 16/30 correct, 23/30 agreement and KL 0.945598. Neither passes the original development gate. Raw summary: `reports/initializer-policy-control-v1/collected/summary.json`.

The full-history refit also completed, in 1,318 billable seconds. Its best new fit scored 16/30 correct, 21/30 native agreement and KL 2.306576. The unchanged parent remained selected. Estimated compute through both jobs is $9.23. No reserved acceptance data or latency runs were used.

## Larger-pair pilot submitted

SageMaker job `sova-kv-harvey-20261119-080618-7d45` uses Qwen3-1.7B → Qwen3-8B in BF16 on one ml.g6e.2xlarge in us-east-2. Receipt: `reports/harvey-pilot-v1/submission.json`. Hardware allocation is pending as of the first check. The AWS price is $2.80/hour and the job limit is 2,700 seconds ($2.10 maximum compute).

Selected Benchmark Router's Harvey LAB Contracts. `datasets/harvey-contract-facts-v1` contains 12 draft-fact questions across four public tasks, built from the full main-draft DOCX body text alone and verified against exact passages. All prompts tokenize to 13,246–19,873 tokens. The text diagnostic has no document editing or judge and does not produce an official Harvey LAB score. Twelve disjoint QuALITY training documents fit a fixed all-head ridge baseline with depth alignment from 28 to 36 layers. No model weights were downloaded locally. All 237 offline tests passed. No quality or latency results yet.

Larger-pair pilot completed. Both native models scored 12/12, translated scored 3/12 and translated with native 256 scored 4/12. Median sampled cold path was 2.67 s versus native 2.25 s. Four native split checks passed the original probability tolerances. AWS billed 344 seconds (~$0.27); estimated cumulative project GPU compute $9.50. See `reports/harvey-pilot-v1/RESULTS.md`.

## Official QuALITY larger-pair evaluation submitted

Job `sova-kv-quality-20261119-084805-25ca`, receipt `reports/quality-8b-v1/submission.json`. Qwen3 1.7B and 8B on one L40S, 45-minute upper runtime / $2.10 maximum compute. The submitted archive freezes 267 official QuALITY development questions across 15 reserved articles, with no changes to the questions, options or labels. A fresh affine mapper is fitted on 32 document-disjoint official train articles. The run scores both native models, translated cache, translated cache plus 256 native tokens, and a 256-token-only control. The reserved article set is consumed when results are observed and must not be treated as untouched in later redesigns. Collect the terminal run with `python3 scripts/collect_quality_8b.py reports/quality-8b-v1`. 237/237 local tests passed.

QuALITY 8B run completed. Official reserved questions scored 195/267 native 8B, 140/267 native 1.7B, 58/267 translated, 119/267 translated plus 256 native, 125/267 native 256 only. Cold medians 692 ms native vs 920 ms translated. Estimated GPU compute $0.45 for the job, $9.95 total through this job. This 15-article set has now been evaluated. Results at `reports/quality-8b-v1/RESULTS.md`.

## TTFT implementation experiment

The pinned 1.7B → 8B affine mapper was profiled with the original implementation and the new optimized FP32 projection path. `sova-kv-ttft-20261119-101217-9b04` completed 240 timings (8 development documents ×5 ×6 arms), 455 billable seconds. Conversion median 720→51 ms. Cold transfer 936→285 ms, warm source transfer 772→106 ms, native cold 707 ms and native hit 57 ms. All 80 top-token and option decisions matched, but all 80 strict distribution checks failed, max KL .078. Timing is exploratory. No quality promotion. See `reports/ttft-fast-affine-v1/RESULTS.md`. Follow-up worker uses `--preserve-gemm-blocks` and compares post-BF16 tensor differences for the two projection sizes. Poll its receipt under `reports/ttft-fast-affine-v2` if submitted.

The 256-token follow-up `sova-kv-ttft-20261119-102615-cf3b` completed with exact K/V parity across 8 documents and 80/80 probability/choice checks. Conversion p50 734→87 ms, cold 950→318 ms, source hit 789→144 ms, native cold 706 ms and native cache hit 56 ms. 455 billable seconds, ~$0.35. 256-token projection is the new default of the optional fast path; 8,192-token variant remains experimental. 242 tests passed. Product quality remains unmet. See `reports/ttft-fast-affine-v2/RESULTS.md`.

## Answer-aligned mapper graph

The new durable graph `cloud.answer_train_loop` submitted SageMaker `sova-kv-answer-train-c24fa774f263c9b6b599` in us-east-2 under `reports/answer-mapper-loop-v1`. The local watcher process is attached to the exact same job. Do not submit a duplicate to recover monitoring. Receipt `training/submission.json` identifies the job. The job is capped at 4,800 seconds, about $3.73 maximum compute.

The candidate fits rank-16 factors over frozen affine weights and frozen Qwen3 1.7B/8B. It uses an equal combination of native-teacher full-vocabulary KL and conditional option KL on first-answer logits. Native first-256 retention is included in training and validation. The low rank matrices fold into the same optimized affine path. Training uses official QuALITY training articles. Validation selects two frozen questions from each of 15 already scored development articles; no new locked set was bundled. Checkpoints are evaluated at 0, 32, 96 and 192 updates. The gate requires within 3 percentage points of native on the 30-question screen, beating source and prefix-only, 80% native agreement and mean KL <= 0.5. Timing is a distinct stage for candidates that pass.

All 243 CPU tests passed. Astra reviewed training separation and the folded math. The independent verifier `scripts/verify_answer_mapper_run.py` recomputes each checkpoint's decision metrics from the exact archived raw rows and checks the exported manifest, without resubmission. Cloud graph progress is available with `scripts/poll_loop_job.py reports/answer-mapper-loop-v1/training/submission.json`. The graph does not mark product success on this development run.

AWS kept the original `ml.g6e.2xlarge` job pending for 12 minutes. It confirmed `Stopped` without a start time or billable compute. A serial replacement `sova-kv-answer-train-9033d60d99965111d70d` was submitted on `ml.g6e.4xlarge` with exactly the same training/development configuration and L40S GPU type. Receipt `reports/answer-mapper-loop-v2/training/submission.json`; cap $5.0133. At 11:17:37 UTC the replacement was still pending capacity, no training or results. The attached local watcher is already running. Do not submit a duplicate. If it exits, use `python3 -m cloud.answer_train_loop --output reports/answer-mapper-loop-v2 --attach-existing` to restore the persisted spec and check the same job, or use the read-only poll script.

V2 received capacity after roughly 2 h 48 min, loaded both models, and failed at step 0 backward preflight after 340 billable seconds (~$0.36). Exact PyTorch error: `attn_bias is not correctly aligned (strideH)`, stride 1136319 expected multiple of 4. Trace preserved in `reports/answer-mapper-loop-v2/failure.txt`. No optimizer step or accuracy score. V3 switches only differentiable receiver query attention to math SDPA with 64-query blocks. Teacher and folded fast evaluation preserve automatic SDPA, and data and quality gate are unchanged. 243 offline tests passed. Submitted `sova-kv-answer-train-da66e3709e6d417da338`, receipt `reports/answer-mapper-loop-v3/training/submission.json`, ml.g6e.4xlarge and $5.01 max. Live watcher owns this single job. Do not duplicate the submission.

V3 remained in the SageMaker capacity queue at 16:39 UTC. Keep the existing worker queued. The local `scripts/follow_answer_mapper.py reports/answer-mapper-loop-v3` watcher is attached under `follow-through/graph.sqlite3`. It audits the item-level training results when the job ends. Only if the independent development screen passes, it submits `cloud.ttft_submit --training-run` with the verified folded weights, then audits the timing. Hybrid TTFT counts rebuilding the first 256 target tokens and splicing them into the translated cache on every request, with native cold, native 256-token hit, and full native hit controls. A rejected or failed training run cannot allocate a timing worker. No confirmation is opened. All 245 offline tests passed, including native-prefix timing accounting and no extra job after rejection and resume. No duplicate training or timing job was submitted while V3 was pending.
