# Aktoria Robotics — technical and business research

Researched 3 November 2026. Subject: aktoria.com, the robotics company; exclude unrelated legal-software companies with similar names.

**Assessment:** Aktoria belongs in our physical-AI study as the operations and data layer connecting deployed robots to learning systems. Its strongest publicly inspectable material is its episode viewer. Its proprietary control software and model training implementation are not publicly inspectable in the sources reviewed.

Evidence labels used below: **published** means the company or investor states it; **observed** means visible in its public product; **analysis/proposal** is our interpretation. Published performance claims have not been independently measured.

## 1. Company and products

YC lists founders Jaskaran Singh Walia and Shreenabh Agrawal, a 2026 founding date, and Summer 2026 participation. Its launch describes outsourced robot intervention and claims at least 50% lower costs than in-house operators. No public methodology establishes that saving. [YC profile](https://www.ycombinator.com/companies/aktoria-robotics)

The homepage offers teleoperation software, staffed robot operations, and quality-controlled non-exclusive data from its own collection station. It advertises approximately 5 ms locally and 130 ms between India and San Francisco. These are vendor claims. [Company site](https://aktoria.com/)

| Product | Likely buyer — analysis | Purchase outcome | Commercial question still open |
| --- | --- | --- | --- |
| Teleop software | Robotics engineering lead | Remote intervention integrated into an existing robot | Supported control interfaces, integration cost, licensing basis |
| Staffed operations | Fleet operations manager | Recover tasks and keep deployments productive | Response-time SLA, availability, operator utilization, liability |
| Robot data | Robot-learning or foundation-model team | Task-specific demonstrations suitable for training | Rights, acceptance criteria, diversity, price per accepted episode |

I did not verify named paying customers, revenue, public pricing, total delivered robot-hours, or customer retention. Supported robot brands do not establish customer relationships.

## 2. What we can actually inspect

The samples site specifies three RGB cameras, overhead depth, 50 Hz joint/gripper signals, and MCAP delivery. It also presents egocentric and handheld-gripper collections. [Sample specifications](https://samples.aktoria.com/)

I opened the bimanual cloth-folding episode. Its viewer distinguishes camera/depth streams, SAM 2.1 segmentation, CoTracker3 tracks, phases, and joint/gripper charts. Its MuJoCo views are explicitly labeled kinematic replay without physics, contact, or objects. This is observed product presentation, not an audit of raw files or calibration. [Inspected episode](https://samples.aktoria.com/#/teleop/tp-01)

The difference matters: replay shows where recorded joints moved; a predictive simulator must estimate what a new action would do, including object interaction. A polished replay alone cannot establish that capability.

Their linked GitHub organization reports no public repositories. I found no public Aktoria model checkpoint or training paper in this research. [Official GitHub organization](https://github.com/aktoria-robotics)

## 3. Internal system map

The following is a **conceptual design inferred from the product**, not a claim about Aktoria's private services, languages, databases, or deployed topology.

```mermaid
flowchart LR
  R[Robot sensors and state] --> E[On-site observation and safety layer]
  E --> H[Remote operator session]
  H --> C[Validated robot commands]
  C --> R
  R --> L[Timestamped episode recorder]
  H --> L
  L --> Q[Calibration, synchronization, quality checks]
  Q --> D[Versioned dataset]
  D --> T[Policy or world-model training]
  T --> V[Held-out and robot evaluation]
  V --> P[Approved deployment]
  P --> R
```

| Internal layer to learn | What a competent implementation must resolve | What we know about Aktoria |
| --- | --- | --- |
| Robot adapter | Observation schemas, action units, coordinate frames, actuator limits, platform-specific APIs | Broad compatibility is advertised; an SDK implementation was not found |
| Observation transport | Capture delay, encoding, network jitter, dropped packets, stale frames, reconstruction quality | Latency and reconstruction claims are public; benchmark details are missing |
| Session control | Who owns control, handoff acknowledgements, command expiry, reconnect behavior, audit history | Remote operation is a product; implementation remains private |
| Local execution | Reject stale commands, enforce motion limits, hold or stop safely on link loss | These are requirements for our learning design, not verified Aktoria features |
| Episode storage | Align observations, actions and outcomes while retaining original timestamps | Episode ownership/export is described in its security page |
| Data enrichment | Add masks, tracks and phases with model/version/confidence provenance | Enriched views are visible in the sample browser |
| Learning and evaluation | Check whether selected episodes improve a policy on unseen conditions | Hiring describes VLA training and data-quality studies; no outcome benchmark was found |

MCAP itself is a timestamped multi-channel log container. It can retain schemas and support indexed access; it does not automatically make measurements synchronized or training-ready. [MCAP documentation](https://mcap.dev/)

## 4. The technical lessons underneath the viewer

**Synchronization:** independently sampled cameras, actions and robot states require a shared timeline. For our implementation, retain sensor and receive timestamps, distinguish commands from achieved states, measure clock drift, and record missing samples. Never silently assume a video frame and the nearest action describe the same physical instant.

**Coordinate frames:** document whether poses are camera-relative, robot-base-relative or world-relative. Store intrinsics, extrinsics, units and calibration versions. A model can learn the wrong relationship while still fitting a corrupted dataset well.

**Labels and observations:** SAM produces segmentation; CoTracker estimates point trajectories. These outputs are useful annotations with possible errors, not independent measurements of task success. Preserve their provenance instead of mixing them into ground truth. [SAM repository](https://github.com/facebookresearch/sam2), [CoTracker repository](https://github.com/facebookresearch/co-tracker)

**Human demonstrations:** action commands are valuable because they provide an explicit control signal. Human egocentric video alone generally does not give the target robot's joint actions. Mapping between human/gripper motion and a robot embodiment is a separate engineering problem. UMI is a useful research reference for collecting transferable manipulation demonstrations with handheld interfaces; Aktoria's use of the term does not establish identical implementation. [UMI project](https://umi-gripper.github.io/)

**Validation:** split experiments by collection session, environment, task configuration and, where relevant, operator. Neighboring frames from the same episode should not leak into both training and evaluation. Measure unseen-scene task completion and intervention frequency, alongside representation or video losses.

These are proposed engineering principles for our lab, not findings that Aktoria either satisfies or violates them.

## 5. Latency: the number we should actually ask for

The company's homepage and investor profile give different figures for different network scopes; they should not be pooled into a single benchmark. NZVC mentions under 8 ms locally and about 30 ms within a country. [Investor profile](https://nzvc.co.nz/companies/aktoria-robotics)

For diligence, ask which part of the loop is measured:

`capture → encode/reconstruct → network → render → human decision → command network → controller → physical response`

We would request median, p95 and p99 measurements, network conditions, payload quality, clock methodology, dropout recovery, and time from a robot requesting assistance to an operator taking control. Network transit time does not include the entire intervention cycle.

## 6. Data ownership and security

Aktoria says deployment imagery stays on-site while operators receive a 3D reconstruction, and that customers own recorded episodes. Its security page states SOC 2/ISO 27001 are planned rather than certified. The WebRTC/DTLS-SRTP sentence still contains an editorial confirmation placeholder, so I would not treat that protocol detail as independently verified. [Data-handling policy](https://aktoria.com/security.html)

**Business implication:** customer intervention data and a vendor-owned dataset are different assets. Rights to reuse customer episodes across clients must be established explicitly. A growing operations business does not automatically yield a freely resellable corpus.

**On-prem implication for Sova:** keeping raw video on-site can still involve exporting derived geometry. Strict air-gapped deployment and remote human operation are different deployment modes; scope the boundary and allowed representations before designing the integration.

## 7. Funding, team and direction

| Question | Evidence and confidence |
| --- | --- |
| YC backing | Confirmed by YC's own listing. [Profile](https://www.ycombinator.com/companies/aktoria-robotics) |
| Accel backing | Claimed by the homepage logo; I did not locate a separate Accel announcement during this search. [Homepage](https://aktoria.com/) |
| NZVC backing | NZVC explicitly describes its investment through an SPV. [Portfolio](https://nzvc.co.nz/companies/aktoria-robotics) |
| Total raised / valuation | Not established from the primary sources reviewed. YC's standard investment is $500,000 across two SAFEs, but that is not proof of Aktoria's total funding or valuation. [YC deal](https://www.ycombinator.com/deal) |
| Model-learning direction | Its researcher role covers VLA fine-tuning, data-quality ablations, scaling studies and real-robot evaluation. A job advertisement demonstrates hiring intent, not shipped results. [Research role](https://www.ycombinator.com/companies/aktoria-robotics/jobs/WlROHB1-robot-learning-researcher-vla-foundation-models) |
| Infrastructure direction | Its Noida infrastructure role includes on-prem and cloud systems, reliability and resource management. [Infrastructure role](https://www.ycombinator.com/companies/aktoria-robotics/jobs/zzhX0Kl-data-infrastructure-engineer) |

Public team-size listings were inconsistent, so this report does not estimate current headcount. Dataset participant counts must also not be read as employee/operator counts.

## 8. Business mechanics — our analysis

There are three plausible revenue units: software access, staffed assistance, and accepted data deliveries. Aktoria does not publish enough pricing information to establish which contract structure dominates.

For an operations service, a useful planning relation is:

`staffed operator hours ≈ fleet operating hours × hands-on fraction ÷ productive utilization`

This assumes one operator's active attention per robot under intervention; supervision and concurrent monitoring require separate assumptions. Queueing, shift coverage, correlated incidents and training increase required capacity. A low average intervention rate can still produce expensive peak staffing.

For data delivery, track:

`cost per accepted episode = total collection, hardware, QA and processing cost ÷ accepted usable episodes`

Hours recorded are an insufficient quality metric. Useful diversity, valid actions, calibration, consent, reproducibility and demonstrated downstream improvement determine whether a buyer benefits.

Potential advantages are integration reliability, operator task expertise, collection diversity and an effective evaluation loop. Potential weaknesses are labor-intensive margins, customer-owned data, platform fragmentation and customers eventually internalizing operations. These are hypotheses to test, not financial forecasts.

A relevant comparison is Paddy: it markets standardized dual-arm collection hardware and managed demonstrations. That highlights another competitive approach—standardizing the capture station rather than promising broad deployed-fleet coverage. [Paddy FAQ](https://paddydata.ai/faq)

## 9. How this connects to our three-model lab

These are proposed experiments, not verified Aktoria integrations.

| Track | How captured episodes could help | What we must establish first |
| --- | --- | --- |
| JEPA | Learn visual features; with the correct action-conditioned setup, test predicted future features against real outcomes | Suitable observations, action/state alignment and checkpoint-compatible inputs |
| Cosmos | Condition video prediction on real observations; evaluate a compatible action-conditioned variant where appropriate | Exact model variant, action representation, held-out physical outcomes |
| Genie-style model | Explore inferred latent actions and compare them with recorded motion/control signals | A controlled small environment and a clear distinction between latent codes and executable robot actions |
| VLA / imitation-learning policy | Learn actions from demonstrations and task descriptions | Explicit action semantics, embodiment mapping, task labels and robot validation |

The first three tracks retain the architecture references in [our learning map](README.md). The new lesson from Aktoria is how to turn physical work into a defensible training/evaluation dataset.

## 10. What we should build first

**Recommendation:** begin with an offline episode inspection and validation tool, then connect it to one model experiment. This is a smaller, more informative first project than attempting a full staffed teleoperation service.

Proposed modules:

```text
physical/
  episodes/       # schemas, readers, calibration and timestamps
  quality/        # synchronization, missing data and action checks
  annotations/    # versioned model outputs and reviewed labels
  viewer/         # synchronized replay and signal inspection
  datasets/       # splits, manifests and training adapters
  models/         # JEPA, Cosmos and Genie-style experiment adapters
  evals/          # prediction errors and task-level outcomes
```

This is a proposed structure only; those modules have not been implemented. Start with a licensed small public trajectory or a permissioned sample. No raw Aktoria dataset was downloaded, and the public viewer does not itself establish training rights.

The first deliverable should answer: can we reconstruct an episode, align observations with actions, flag bad samples, and explain why a sample belongs in training or evaluation? After that, test whether a dataset change improves one held-out outcome.

## 11. Questions worth taking to Aktoria

1. Can we inspect the episode schema, action semantics, timestamps, calibration and raw sample files under explicit evaluation rights?
2. Which robot integrations are production deployments versus collection-station demos?
3. What are intervention response p95/p99, actual hands-on time, task completion, and operator-to-robot ratios?
4. What data may leave the customer site, and what cross-client reuse rights exist?
5. Which data-quality changes have produced measured improvements on a frozen real-robot evaluation?
6. How are failed demonstrations, ambiguous phases, annotation confidence and sensor faults represented?
7. What happens when a connection fails or two controllers attempt ownership?
8. What is priced: reserved operator coverage, active minutes, successful tasks, raw recordings or accepted episodes?

Research only: no contact forms submitted, no messages sent, no datasets purchased, no inference or training launched.
