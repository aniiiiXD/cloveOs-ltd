# SOVA cache handoff council transcript

20 November 2026 · 03:31 IST

## Original request

> look over it think deeply on thesis cross questin the facts and maths and copme up with council decision

## Framed decision

Should SOVA use a Laya/Vega-style continual decision model for Qwen3 1.7B → 8B cache handoff?

Choose between improving the cache translator, adding a continually updated route selector, and first testing simpler routes. The goal is to save time when 1.7B already holds the document cache and 8B has to read it again. We need to preserve verified answer quality, account for end-to-end latency and compare equivalent starting cache states. Use archived SOVA results and the published release. Training was paused before this review.

Five independent advisors and five anonymous peer reviews ran in groups of up to three because the environment allows three worker agents alongside the chair. The chair rechecked the accuracy and latency joins against the raw artifacts.

## Advisor responses

### Contrarian · Response E

A continually updated router cannot create an accurate fast path. The hybrid scored 14/30, tied the short native-prefix control, and trailed native 8B’s 19/30. The two paths were both correct on 12 questions, native alone on seven, and hybrid alone on two. Even a router with access to the gold answer tops out at 21/30 on this development panel. Random acceptance costs 16.7 percentage points times its coverage. The thesis depends on predicting where those seven losses occur using information available before routing.

Vega demonstrates how to refit a small head over frozen features from confirmed feedback. SOVA should only borrow that update pattern once it has evidence of a useful routing decision. Feedback from the path chosen in production leaves the other path’s outcome unknown. Collect paired, gold-verified shadow outcomes, then separate development and evaluation by document and time. Native 8B answers are an imperfect teacher. [Laya’s continual-learning guide](https://nandhakishorm.github.io/laya/vegaml/#continuous-learning)

The archived fast transfer took 144 ms with source cache present, versus 706 ms for native cold and 56 ms for a native cache hit. Those model-only timings were for different weights with 21.7% accuracy. A post-transfer gate also pays for the fast attempt on rejected rows.

**Falsifier:** On fresh documents, compute the best achievable accuracy–TTFT frontier from paired results under the intended serving costs. If even the gold-informed oracle misses a predeclared quality and latency target relative to the strongest applicable baseline, stop work on the router and improve the fast path.

### First Principles · Response C

The decision to learn is whether a specific request can use a cheaper route at acceptable risk. A fast route’s confidence or lower distillation KL does not answer that. At step 32, native and mapper both answered 12 questions correctly, native alone answered seven, mapper alone answered two, and both missed nine. A clairvoyant router reaches 21/30 and can route at most 25/30 to the mapper while matching native’s 19/30 aggregate. That ceiling can count cases both routes miss as fast traffic. On the larger historical set, the source-only/native oracle reaches 215/267, compared with 208/267 for hybrid/native and 202/267 for pure transfer/native. A router needs strong non-translation controls.

Train on paired correctness and measured cost using features available before routing. Shadow both routes on a randomized sample to preserve counterfactual labels. If routing after the fast candidate, charge the discarded attempt on fallbacks. For a gate before inference, expected savings equal the expectation of `I_fast × (T_native − T_fast)` minus gate overhead. Compute p95 from observed routed requests. The historical 144 ms path is for the pure affine mapper and must stay paired with its own 21.7% accuracy.

Vega’s continual learner demonstrates local refitting of typed decision heads over frozen features. SOVA can borrow that lifecycle after a static gate proves useful and a time-ordered replay shows adaptation helps. [Laya documentation](https://nandhakishorm.github.io/laya/vegaml/#continuous-learning)

**Falsifier.** On fresh documents with source cache present and target cache absent, if even the gold-aware cache-routing oracle cannot beat the best simple baseline at the same accuracy and end-to-end latency, stop pursuing a continual cache router for this pair.

### Expansionist · Response A

SOVA’s strongest opportunity is a cache-aware routing policy that gets faster as it learns which requests can safely skip native 8B prefill. The translator earns a place in that policy by improving the speed–accuracy tradeoff against simpler routes on the same requests.

The saved 267-question panel gives a useful upper bound. A chooser that knows the gold answers could get **227/267** correct using standalone 1.7B, 8B with 256 native tokens, and full native 8B. Adding hybrid translation raises that to **229/267**. It also raises the count of questions with at least one correct cheap answer from **187 to 194**. That second number is the more interesting opportunity. A small accuracy gain at the oracle ceiling could still mean fewer full prefills. These counts come from 15 reused articles and establish neither learnability nor latency gains.

When the native 8B cache exists, reuse it. The historical model-only medians were **56 ms native warm, 144 ms transfer from an existing source cache, and 706 ms native cold**. The 144 ms path used the old pure mapper, so the hybrid needs its own timing. Only requests with an existing source cache and a target miss are eligible for the proposed handoff.

Borrow Vega’s local, confirmed-feedback loop for a small head over already available features. Sample counterfactual routes and verify against gold or reviewed outcomes, since selecting one route hides what the others would have done. [Laya continuous-learning docs](https://nandhakishorm.github.io/laya/vegaml/#continuous-learning)

**First move:** measure the paired latency–accuracy frontier on held-out target misses, with and without the translator in the route set. If even a gold oracle cannot add meaningful savings at matched accuracy, further router training has no case.

### Outsider · Response D

Make the cheap nonlearned policy the primary experiment. Keep the 256-token 8B prefix as a control and include native 8B cache reuse wherever the product can retain that cache. Continue direct translation only if it improves the latency–accuracy tradeoff on real handoffs. Defer continual routing until you have evidence that decisions made at inference time can predict which handoffs benefit from escalation and that verified feedback arrives often enough to improve those decisions.

Use “handoff” for switching models on the same request and “cross-question reuse” for serving later questions about an already-cached document. Time both from the user-visible request or escalation to the first useful answer. Charge source prefill wherever the product still has to perform it. The earlier mapper’s 144 ms illustrates potential savings against 706 ms cold prefill in one same-GPU process. Native cache hits were 56 ms in that setup, and pure transfer answered substantially fewer questions correctly. The current mapper tied the prefix control at 14/30, with two correct answers gained and two lost. Option-letter concentration and lower KL establish changes in output behavior. The small, previously scored sample and unexported checkpoint limit any external quality or speed claim. Laya’s reported CPU timing comes from another workload.

A concrete falsifier for my recommendation would be a preregistered, paired test on unseen documents where an exported mapper beats the prefix baseline by at least five percentage points in accuracy at equal or lower p95 handoff latency, with uncertainty estimated by document and native cache hits included in the workload mix.

### Executor · Response B

Run a paired oracle replay from the saved logs before fitting a router. Join every timing row to QuALITY gold by question ID. The eight timed questions already give a decisive result for the archived pure mapper on that slice. Native cold and native cache-hit both emitted the gold token in all 40 repetitions. Optimized cold transfer and existing-source-cache transfer emitted no valid option token in any repetition. The constrained letter scores also show 8/8 native versus 0/8 pure transfer. Even a router that knows the answer cannot use this fast path once while preserving native accuracy on the timed slice.

Use all 267 archived questions to compare paired correctness among native 8B, source-only, the 256-token native prefix, and translation. Then collect same-request quality and timing on fresh articles for any candidate that merits another test. Include real transport, use native cache hits whenever available, and distinguish pre-routing from a gate that has already paid for the mapper. A cheap head should score per-path correctness from features available before routing. Sample paired shadow outcomes so feedback covers both paths. Verify outcomes against gold even when native agrees with the cheap path.

Vega’s local refits and rollback are useful after a static head proves its value. **Go only if the gold-informed oracle beats the strongest simple policy on same-request latency at a predeclared accuracy margin.** Otherwise, work on the mapper or the cheap baseline first.

## Anonymous peer reviews

### Reviewer 1 · Statistics

A is strongest. Its 227→229 oracle comparison isolates what translation adds when the oracle already has access to the cheap controls. The 187→194 increase captures a separate opportunity to avoid full prefills. A also limits both findings to the 15 reused articles.

D has the biggest blind spot. Requiring the mapper to beat the native prefix by five percentage points in standalone accuracy can reject a mapper that answers different questions correctly and improves the combined policy at matched accuracy.

Everyone missed a prospective precision target. The 267 questions are clustered within 15 articles, so size the evaluation by independent articles and prespecify the minimum worthwhile latency savings, acceptable accuracy loss, and document-level uncertainty rule. Use the oracle to screen for futility, then evaluate a frozen routing policy on separate documents.

### Reviewer 2 · Causal inference

**C is strongest.** Its oracle reaches 21/30 by taking every question either route gets right. The mapper can handle 25/30 while matching native’s 19/30 aggregate because two mapper-only wins offset two native-only losses, and all nine joint failures can go to the mapper. C also charges rejected fast attempts to fallback latency and calls for paired, gold-verified outcomes.

**D has the biggest blind spot.** Requiring the mapper to beat the prefix by five percentage points on its own can rule out useful routing. Two equally accurate routes can answer different questions correctly, giving a selector room to improve.

**Everyone missed interference in latency measurements.** Shadow calls can warm caches, change eviction, and compete for GPU capacity. Measure each route from equivalent starting cache states, isolate shadow traffic from the timed path, and randomize execution order to reduce drift.

### Reviewer 3 · Serving economics

**A is strongest.** It measures what translation adds to the full set of simpler routes. The oracle gains two correct answers overall, while seven more questions have a correct cheap answer. Those seven are the potential deployment payoff if a practical gate can identify them and avoid full 8B prefill at matched accuracy.

**D has the biggest blind spot.** Its five-point accuracy hurdle would reject a mapper that preserved accuracy and materially reduced latency or serving cost. Set a quality floor and test whether the mapper clears it while delivering meaningful savings.

**Everyone missed cache capacity.** Keeping native 8B KV resident can change eviction rates and concurrency, which in turn changes how often the handoff is useful. Replay representative traffic under a fixed KV memory budget and report joint source and target cache hit rates, GPU time per request, and p95 time to first token.

### Reviewer 4 · Continual learning

**Strongest response: C.** It accounts for fallback cost, includes strong non-translation controls, and requires a static gate and chronological replay before pursuing continual updates.

**Biggest blind spot.** Laya 0.4.38 re-exports Vega’s learner, which periodically refits typed decision heads over frozen features from confirmed labels. Its head probabilities are uncalibrated. Laya’s model switch follows explicit rules. The release accuracy figures measure typed decisions, so SOVA needs its own evidence for cache handoff. [Laya release](https://pypi.org/project/laya/0.4.38/) · [Vega learner guide](https://github.com/NandhaKishorM/vegaml/blob/main/docs/learn.md)

**What everyone missed.** Start a frozen and an adapting router from the same policy. Replay fresh documents in time order, reveal only labels verified by each update, and compare next-block latency at matched accuracy. Record audit sampling probabilities, verification source and timestamp, and paired route outcomes. Track how often verified labels arrive for requests where routes differ in correctness. That rate determines how quickly feedback can improve routing.

### Reviewer 5 · Research design

**Strongest response — A.** It isolates translation’s marginal contribution over three alternatives. The gold oracle gains two correct answers, and seven more questions have a correct cheap option. The archived results rule out the pure mapper as a quality-preserving fast path on the timed questions. Hybrid translation on fresh handoffs and the incremental benefit of continual updates remain open.

**Biggest blind spot.** Give both route sets the same gold-informed chooser. Comparing the augmented oracle with a simple deployed policy conflates translation’s value with hindsight. On unseen documents, compare paired end-to-end latency at a predeclared accuracy floor. Require a frozen, deployable gate to capture meaningful savings before testing continual updates.

**What everyone missed.** Measure how often source-hit, target-miss handoffs occur in serving traffic and what it costs to keep native KV resident. Those quantities determine whether savings on eligible requests matter across the workload.

# Chair’s synthesis

## Where the council agrees

**Keep training paused. Prove that translation adds useful decisions before putting a continual learner in the serving path.** The viable thesis is narrow: when the 1.7B cache already exists and 8B has a miss, some requests may use a cheaper route at equivalent quality. The question is whether adding translated KV improves that tradeoff beyond simple routes. A one-pass decision head can select the route. It has no evidence here that would let it reconstruct the receiver’s K/V tensors.

### Re-scoring the evidence

| Same 30 development questions, 15 articles | Affine initialization | Step 32 |
|---|---:|---:|
| Gold answers correct | 14/30 | 14/30 |
| Full-vocabulary KL | 5.257 nats | 1.653 nats |
| Option-only KL | 4.468 nats | 1.510 nats |
| Median mass on valid options | 50.2% | 95.8% |

Native 8B got 19/30 and the native 256-token prefix got 14/30. The candidate gained two right answers and lost two. At step 32, native and transfer were both right on 12 questions, only native was right on seven, only transfer on two, and both were wrong on nine. A chooser that knows the gold label can reach **21/30** using native or transfer. That is a hindsight bound on this panel. It includes the two errors of native 8B that the mapper happened to correct. The scheduled evaluation stopped with 82 recorded updates, two evaluated checkpoints and no exported trained weights. [Raw checkpoint rows](../../reports/answer-mapper-loop-v4/stopped-evidence/validation/step-000032.json) · [Loss audit](answer-loss-analysis.md)

With the teacher distribution held fixed, the gradient of forward KL with respect to the student logits is `student_probability − teacher_probability`. It can move the correct option closer to first place without changing the winning option. The option-only KL also improved, which rules out an explanation based entirely on learning the answer format. The observed loss drop establishes neither an accuracy lift nor a specific K/V failure. A descriptive 20,000-resample article-cluster bootstrap gives a **−40.0 to +3.3 percentage-point** interval for the step-32 mapper minus native 8B. With 15 reused clusters, use it as a measure of uncertainty on those articles. A prospective test must size its sample by independent articles. [Saved validation rows](../../reports/answer-mapper-loop-v4/stopped-evidence/validation/step-000032.json) · [Distillation gradients](https://arxiv.org/abs/1503.02531)

### What Laya shipped

Laya 0.4.38 exposes Vega’s `Learner`. Laya 0.5.0 made Vega the default reader path. It refits small classifiers over frozen Vega features every 50 confirmed answers by default, cross-validates a head against the underlying engine, and supports holding disputed batches, restoring prior state and rollback. The learner replaces its seed records as feedback arrives. Its refitted head probabilities lack their own calibration. The authors’ 84.7% to 96.0% result after 120 confirmations comes from 14 decision templates with about 600 generated seed examples per template. The guide reports 720 ms per answer on eight CPU threads and about 40 ms on a GPU for its reader path. Those figures describe their workload. The design precedent is a replaceable, locally updated head with verified labels, a promotion test and rollback. [Laya 0.4.38](https://pypi.org/project/laya/0.4.38/) · [Laya 0.5.0](https://pypi.org/project/laya/0.5.0/) · [Vega learner guide](https://github.com/NandhaKishorM/vegaml/blob/main/docs/learn.md) · [Author benchmark](https://github.com/NandhaKishorM/laya#benchmarks-at-a-glance)

## Where the council clashes

The expansion case is that translation can rescue a few requests and still matter if those requests avoid a full 8B prefill. The skeptical case is that the source-only and short-native-prefix controls already cover most of the same cases, and the fast mapper’s demonstrated runtime comes with severe quality loss. The outsider proposed a standalone accuracy hurdle. The reviewers favored a policy-level test because equally accurate paths can get *different* questions right.

| Historical route set, 267 questions across 15 reused articles | At least one cheap route correct | Native 8B correct and all cheap routes wrong | Gold chooser correct with full native available |
|---|---:|---:|---:|
| 1.7B standalone + 256-token native 8B | 187 | 40 | 227 |
| Same routes + hybrid transfer | 194 | 35 | 229 |
| Same routes + hybrid and pure transfer | 205 | 29 | 234 |

**Give both route sets the same hindsight.** Hybrid adds seven questions with a correct cheap answer and two to the ceiling after native fallback. The union over all routes is a quality bound. It has no estimate of the actual router, the cost of selecting a route, or the time distribution for those paths. Native 8B alone got 195/267. [Historical per-question rows](../../reports/quality-8b-v1/collected/rows.json)

The directly joined timing slice is stronger evidence about the **archived pure mapper**. Across eight questions and five repeats per path, native cold and native cache reuse each emitted the exact gold option token **40/40** times. Optimized transfer with an existing source cache emitted **zero gold tokens and zero valid option tokens in 40 attempts**. The same eight questions scored 8/8 native and 0/8 transfer under constrained scoring. At native-matching accuracy even a gold-aware router accepts zero transfer requests on that slice. The 40 repeats are latency measurements on eight questions. The synchronized, same-GPU model-only medians were **706 ms** native cold, **144 ms** optimized transfer with a source cache already present, and **56 ms** native cache hit. The step-32 candidate has no timing result. [Raw timing rows](../../reports/ttft-fast-affine-v2/collected/rows.json) · [Timing protocol](../../reports/ttft-fast-affine-v2/RESULTS.md)

## Blind spots the council caught

**Route coverage is an incomplete metric.** Let `F` mean the router accepts transfer, and `X` and `N` denote whether transfer and native would answer correctly. Then:

```text
Accuracy change vs native
  = P(F and X correct and N wrong) − P(F and X wrong and N correct)

Pre-route mean latency saved
  = E[1_F × (T_native − T_fast)] − E[T_gate]

Post-route mean latency saved, serial fallback
  = E[1_F × T_native] − E[T_fast_attempt + T_gate]
```

An oracle can log fast coverage on requests where both paths fail and can trade off native-correct requests against native mistakes. Report those two categories explicitly. A gate that reads candidate logits has already paid for the fast attempt. Compute p95 from the routed requests. Medians from separate paths cannot be substituted into these expectations or used to compute p95.

**Transport and cache pressure can change the winner.** In BF16 at 8,192 tokens, the pinned 1.7B cache holds 896 MiB and the 8B cache holds 1,152 MiB before overhead. The formula is `2 × layers × KV heads × head dimension × tokens × bytes per element`. Moving a full 8B cache over a hypothetical 25 Gb/s link alone has a roughly **387 ms** wire-time lower bound before serialization or installation. That is a scenario calculation. The same-GPU timings do not contain such a copy. Replay a representative workload at a fixed cache-memory budget and concurrency. Report the joint rate of source hits and target misses, route-specific cache residency, TTFT and GPU time. [Pinned 1.7B config](https://huggingface.co/Qwen/Qwen3-1.7B/blob/70d244cc86ccca08cf5af4e1e306ecf908b1ad5e/config.json) · [Pinned 8B config](https://huggingface.co/Qwen/Qwen3-8B/blob/b968826d9c46dd6066d109eabc6255188de91218/config.json)

**Feedback is selectively observed.** Chosen-route logs hide what the other routes would have done. On randomly sampled requests, collect matched outputs from the alternatives and verify against task labels or human review. Keep shadow work from warming the timed cache or sharing the timed GPU. For a continual update, separate labeled documents by time and entity, use only past labels per replay step, retain a stable reference panel and measure delayed-feedback performance against a fixed gate. A refit can change a probability scale. Check calibration and coverage before promoting it.

## The recommendation

**No-go on deploying Vega or training a continual router now. Go on the bounded oracle test.** Preserve direct cache reconstruction as a research hypothesis. Test whether adding translation helps at the policy level, with the same gold-informed comparison in both route sets. If an oracle cannot improve latency at a fixed quality floor, the selector has no opportunity under those conditions. If the oracle improves it but a frozen ruleset or small head cannot realize the gain, work on features or the mapper. Only after a static policy passes on held-out traffic should a time-ordered replay test whether verified feedback improves it. Use features already generated by the fast path or available before routing, and put that feature cost on the appropriate side of the gate.

Use native 8B as the quality anchor and compare the translated policy to the strongest feasible policy without translation. Before new measurements, set the acceptable error and speed margins and size the evaluation by articles. As starting engineering targets, use a one-sided document-cluster bound no worse than **−3 points** in gold accuracy versus native and **20% lower p50 TTFT** versus native cold with no p95 regression. Separately require a material latency or cost win over the best no-translation policy at the same quality. Set that margin from the deployment budget. Retain correctness on native-correct requests, evidence grounding, and formatting as separate measurements. The 30-question screen and the report’s timing slice are exploratory and cannot certify those targets.

## The one thing to do first

**Freeze a single, fresh paired replay protocol for source-hit/target-miss requests, with gold correctness and per-request TTFT for every arm, then compare the gold-informed frontier with and without translation.** The protocol should use a reproducible mapper artifact, identical request inputs and initial cache state, randomized arm order, native/cache-prefix controls and a document-level precision target. The previous stopped checkpoint cannot supply the trained artifact for this test. The council reviewed saved evidence only.

