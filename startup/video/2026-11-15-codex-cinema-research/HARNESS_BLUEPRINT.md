# Production harness blueprint

Status: proposed design, not an installed pipeline or a completed video.
The aim is repeatable, inspectable production with Codex as the agent.

## Operating principle

Use a small set of production artifacts to turn an aesthetic intention into
decisions the agent can implement and review. Keep technical validity,
perceptual quality and factual accuracy separate. A film can pass one and fail
another.

Codex remains the production agent. Remotion, FFmpeg, iMovie and optional Keynote
are its tools. No external video-agent subscription is required for this design.
Any optional paid asset or generation provider would be a separate decision.

## Workflow

~~~mermaid
flowchart LR
  A[Brief and proof] --> B[Reference breakdown]
  B --> C[Styleframes and transition boards]
  C --> D[Timed animatic with sound]
  D --> E[Short proof of craft]
  E --> F[Detailed scenes in code]
  F --> G[Media checks and motion review]
  G --> H[Optional native finishing]
  H --> I[Export and complete playback]
  G -->|Timestamped defect| F
  D -->|Story or pacing issue| C
  E -->|Weak illustration or continuity| C
~~~

The decision to polish follows evidence from the rough sequence. A weak animatic
should change the sequence, not trigger a longer effects prompt.

Professional methods behind these stages:
[School of Motion](https://schoolofmotion.com/blog/guide-completing-motion-design-project),
[Abrams's animatic process](https://www.youtube.com/watch?v=84rA66PobII&t=196s).
Durable files and milestone verification adapt
[OpenAI's long-horizon pattern](https://developers.openai.com/blog/run-long-horizon-tasks-with-codex).

## Persistent project records

Keep the main instruction file short. It should identify the current film,
locked decisions, canonical records and the current stage. Load detailed
references at the stage that needs them. This follows the skill mechanism's
progressive disclosure, not a requirement to paste every filmmaking guide into
context.
[Official skills guidance](https://developers.openai.com/codex/build-skills).

| Record | What it owns |
| --- | --- |
| Brief | Audience, desired understanding/action, duration, look, approved copy and supported claims |
| References | Exact source/time, observed craft principle, proposed adaptation and access limits |
| Styleframes | Approved composition, illustration system, type, value structure and brand |
| Film manifest | Integer-frame scene/event timing, aspect/fps, object continuity and asset IDs |
| Asset ledger | Real file, source, author, license, dimensions, hash and intended use |
| Sound plan | Music excerpt, gain/fades, voice status, ambience, action cues and ending |
| Review | Timestamp/frame, actual symptom, desired effect, proposed change, severity and evidence |
| Decisions/status | Locked choices, alternatives rejected, current accepted version and next action |
| Export manifest | Source revision, configuration, output files, parameters and verification results |
| Native action log | Named project/checkpoint, input plates, edits, resulting export and source reconciliation |

Separate “planned”, “implemented”, “rendered”, “reviewed” and “accepted” states.
A new copy document is not a rendered version. A muxed music derivative is a
different export configuration. Record both without hiding the distinction.

Preserve existing sources and outputs. Native finishing is an additional project;
it does not replace the editable illustrations, timing and code.

## Reference analysis contract

Choose two or three purposeful references, not a collage of unrelated aesthetics.
For each selected moment, capture:

1. Source URL and exact time window; whether the material was actually watched,
   heard, frame-inspected or only transcribed.
2. What the audience should notice first and where the eye moves.
3. Starting composition, action, end state and connection to the next shot.
4. Type scale, grouping and readable hold.
5. Depth/value hierarchy and material treatment.
6. Camera movement and the action/reveal that motivates it.
7. Sound entry, bridge, emphasis, silence and ending.
8. The principle to adapt to Clove; which source-specific content stays behind.

For the Jobs influence, capture clarity, a strong demonstration and deliberate
reveal. Clove keeps its paper/ink palette, Bricolage and exact owl.
“Jobs style” does not prescribe black backgrounds or a replacement font.

## Shot record

A usable shot specification needs these fields:

| Field | Example for the craft pilot |
| --- | --- |
| ID and frame range | WORK-01, frames 0–89 at 30fps |
| Viewer takeaway | The organization's knowledge becomes a specialist |
| Supported claim | Illustrative workflow; no deployment or performance metric |
| Visible subject | One paper knowledge tile and an organization boundary |
| Start state | Tile contains recognizable manual/work-order structure |
| Transformation | Related task material gathers into a bounded specialist model |
| End state | The same tile is visibly part of the model; an input route remains clear |
| Next-shot handoff | Preserve its object identity, direction and focal position into WORK-02 |
| Typography | One short thought, with an explicit readable interval |
| Audio | A small paper/mechanical cue coordinated with the action; chosen music underneath |
| Review evidence | Start/action/hold/end frames, transition strip, timed replay and listening |

The shot must describe meaning, not only x/y coordinates. Coordinates and easing
are implementation parameters derived from that purpose.

The next shot shows a technician's work order becoming a short guide for a
person to review. It should not cut from a document to an unexplained “AI”
badge or a finished result without showing the connection.

## Separate creative roles without multiplying context blindly

A single Codex thread can perform these roles in sequence:

- Director: chooses argument, sequence, attention and reference principles.
- Designer: creates the coherent illustrated world and a few styleframes.
- Animator: implements transformations, camera, timing and continuity.
- Sound/editor: shapes phrases, bridges, emphasis, holds and ending.
- Reviewer: inspects actual evidence and returns a small prioritized fix list.
- Operator: performs bounded native actions and verifies outputs.

An independent review context can help find assumptions the author overlooked,
but several agreeing agents are not a human audience or a controlled quality
measurement. They should return evidence, not invented scores.

## The first implementation should stay small

1. Keep the current pinned Remotion project as the implementation base.
2. Create a separate craft-pilot composition and preserve V1/V2.
3. Centralize all timing in one film/event manifest.
4. Keep a persistent object/world across connected beats; use local scene
   timing carefully when a reset would break the handoff.
5. Represent the worker, paper, tool, model and output as named illustration
   layers/rigs. Keep consistent proportions, line weight, palette and depth.
6. Resolve broad action and camera before texture and secondary detail.
7. Configure selected music and fades in the same reproducible source/export
   configuration. Export separate stems if native mixing is planned.
8. Review the full short pilot before creating all five work vignettes.

This is a scope recommendation. It has not been implemented by the research.

## Review gates

### Technical checks

Automate objective checks where possible:

- Dimensions, constant frame rate, frame count and duration match the manifest.
- Required assets/fonts load, and the selected source versions are recorded.
- No unexpected missing-content frame appears at a boundary.
- No text clipping, unplanned overlap or unreadable factual footnote.
- Actual evidence numbers match the source and retain their scope.
- Audio is present when intended; no unexpected silence or clipping.
- Output streams, color tags and sample rate are recorded and inspected.
- Earlier accepted outputs are preserved.

A fade, still hold, whip or silence can be intentional. Detection produces a
review candidate; the manifest explains approved exceptions. Do not equate
constant movement with quality or a quiet reading hold with a frozen-film bug.

### Motion and editorial review

Inspect action starts, meaningful midpoints, readable holds, endpoints and dense
frames around every cut. Replay neighboring shots. Ask:

- Can a viewer explain the input, action and result?
- Does the eye travel deliberately, or jump between unrelated focal points?
- Does an object keep its identity and movement across a boundary?
- Is the change consequential, or merely another panel entering?
- Does the important thought have time to land?
- Does the ending resolve something already present?

Our existing 38-frame audit is an example of a useful diagnostic, not proof
that playback is good. A still review cannot establish smoothness.
[Continuity method](https://www.youtube.com/watch?v=84rA66PobII&t=596s),
[Observed Clove samples](notes/clove-v2-transitions.jpg).

### Sound and audience review

Listen to the complete cut. Music, voice, ambience, action and emphasis should
have identifiable jobs. Test whether bridges connect the world and whether
the ending sounds resolved. Technical loudness analysis is a complement to
listening. Choose a delivery target for the intended destination; avoid an
unexamined universal number.

A short audience check should test comprehension after one viewing, not ask
only whether it “looks premium”. Use explicit questions: what does Clove do,
what is owned/controlled, and what result was actually demonstrated?

## Timestamped revision example

Observed current V2 issue: around 22.5 seconds, the targets scene ends and the
control scene restarts with almost no main content.

A bounded direction could be:

“Inspect frames 669–681. Test carrying the existing target progress line into
the organization boundary rather than starting the new composition empty.
Preserve the copy, fonts, evidence and total runtime. Review both neighboring
beats with the same music, then report whether the handoff reads better.”

That is a proposed test, not a predeclared improvement. Compare alternatives
before promoting one into the full film. If the composition itself remains
weak, reconsider the sequence instead of accumulating effects.

## Native-editor operation

Use only the supported computer-use controls in this environment unless the
user explicitly requests another control mechanism. A documented AppleScript
dictionary does not authorize silent automation through another route.

For a future iMovie trial:

1. Complete first-launch setup deliberately. The actual welcome screen requires
   accepting Apple's software license; this research did not do so.
2. Make a clearly named new pilot project/checkpoint.
3. Import one opaque 1080p30 test plate, then place it as the first clip in the
   empty timeline. Apple documents first-timeline-clip fps/resolution behavior.
   Check small type, color, motion and audio locally.
4. If that passes, import numbered scene plates and only the required audio
   stems. Avoid accidentally mixing music baked into plates with the same bed.
5. Before each meaningful action, identify app, project, clip, panel and playhead.
6. Use short observe–act–verify groups. Prefer named controls and numerical
   fields. Drag only when the current screenshot grounds the target.
7. If the app changes, the user intervenes, or a control fails, stop the group
   and re-observe. Recover from a known checkpoint, not a long blind replay.
8. Export to a new file, observe completion and inspect the actual media.
9. Log native trims and mix changes. Incorporate them into the source timing
   and audio configuration before claiming a source render reproduces the
   native finishing version; a log alone does not make that happen.

Apple sources:
[project setup](https://support.apple.com/en-by/guide/imovie/move6ccb3330/mac),
[shortcuts](https://support.apple.com/en-ke/guide/imovie/movd9d8f91e8/10.4.4/mac/13.5),
[project checkpoints](https://support.apple.com/en-ke/guide/imovie/mov79fa23112/10.4.4/mac/13.5).

The first handoff is opaque footage. Alpha, FCPXML import and a generic timeline
API are not assumptions. React/text editability remains in source.
An iMovie project duplicate also is not a separate backup of its media.

## Resource policy

Do not turn one approved render into an unbounded improvement loop.
A future render plan should name the exact command, machine, estimate,
cost and complete output set: pilot, stills, transition strips, audio checks
and metadata. Follow the existing ask-before-compute skill for that specific
run and for retries after failure.

Ordinary research, file reads and small metadata/image decoding are different
from a full render or a new model run. This research rendered no new film,
installed no harness and started no paid video generation.

## Practical acceptance for the pilot

Technical pass: reproducible media, valid assets/timing and no critical defects.
Creative pass: a coherent illustrated action, motivated attention, readable
message, an intentional handoff and a soundtrack that supports the sequence.

If the technique cannot meet that bar in 8–10 seconds, extend the design and
illustration work before expanding the number of scenes. More runtime and more
software are not evidence that the underlying sequence improved.

