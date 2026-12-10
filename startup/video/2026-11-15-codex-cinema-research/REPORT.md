# Codex-led cinema-quality video production

Research completed 15 November 2026, Asia/Kolkata. Prepared for the Clove launch film.

## Recommendation

Use Codex as the production agent, Remotion as the editable animation system,
FFmpeg/ffprobe as media utilities, and iMovie as an optional finishing editor.
Keynote can supply a deliberate diagram or typography passage when its
capabilities make that passage easier. Keep the existing Clove source and brand.
A new video service or a new editing application is not the first dependency.

The most promising next improvement is a production harness that makes creative decisions
explicit before detailed animation: reference breakdown, styleframes,
storyboard, timed animatic, shot continuity, sound plan, and review of the actual
output. Code is one instrument in that process. Moving our current cards into
iMovie would preserve the underlying editorial structure.

This is a research-backed recommendation, not a completed end-to-end automation
benchmark. Ten YouTube caption tracks were studied; their motion and sound were
not independently watched or heard. Four X results were available only through
an interpreted-evidence provider and are treated as leads. We directly inspected
38 sampled frames from our own exported Clove film, read its source, checked
installed applications, and opened iMovie as far as its first-launch license
screen. No new film was rendered and no production workflow was installed.

## What the research actually establishes

### Professional pre-production is the missing middle

School of Motion's production guide separates idea, outline, moodboard,
storyboard, styleframes, animatic, production boards and feedback. Its animatic
guide describes a rough timed preview with audio that exposes composition and
pacing problems before detailed animation. These are practitioner teaching
methods, not controlled measurements of time saved.
[Production process](https://schoolofmotion.com/blog/guide-completing-motion-design-project),
[Animatics](https://schoolofmotion.com/blog/what-are-animatics-and-why-are-they-important).

For Clove, the transfer is concrete: settle how a paper document becomes a
specialist model and produces useful work before adding texture, secondary
movement or another font. The five industries need a common visual world.
A sequence of five sector labels or panels would leave the problem intact.

Evan Abrams's tutorial explains importing boards, establishing rough shot
lengths and music, matching framing and carrying movement across boundaries.
Ben Marriott's storyboard tutorial describes intermediate panels and cheap
transition alternatives. We verified these narrated methods through timed
captions; the After Effects interface itself is not a requirement for applying
the method in code.
[Abrams, 03:16 onward](https://www.youtube.com/watch?v=84rA66PobII&t=196s),
[Marriott, 04:12 onward](https://www.youtube.com/watch?v=KfX64RcNWB4&t=252s).

### One-shot claims often exclude the work that mattered

A readable firsthand Reddit report about a 50-second launch film describes
roughly a week, around 100 prompts, and substantial creative-document revision.
Another recreation initially described as a two-hour one-shot included roughly
a day preparing its prompt. Those are creator-reported estimates with promotional
contexts, not independently timed benchmarks. The 50-second creator already
had coded-animation experience and reported manually closing remaining gaps;
that effort is not a reliable forecast for a novice or a different film.
[50-second case](https://www.reddit.com/r/ClaudeAI/comments/1tbcoft/claude_code_wrote_every_line_of_our_50s_launch/),
[Recreation discussion](https://www.reddit.com/r/RemotionCreators/comments/1t75hrl/i_rebuilt_freepiks_magnific_brand_video_in/).

The practical implication is to budget for preparation, source assets,
constrained revisions and review. Prompt count is a poor quality metric.
A recreation of someone else's finished film also tests execution under a
provided design; it does not establish original art direction.

The official Remotion tutorial itself narrates an initial assembly followed by
another refinement pass adjusting timing, positions, size and spacing. Its host
is OpenCode; the staged method transfers to Codex, while its title and speed
claims do not establish a cinema-quality result.
[Official tutorial, 04:00–04:30](https://www.youtube.com/watch?v=5NRAOnKc3c8&t=240s).

### A harness should preserve decisions and expose evidence

Official OpenAI documentation describes skills as reusable task-specific
instructions and resources. AGENTS.md supplies layered project guidance.
OpenAI's long-horizon example externalizes the specification, milestones,
runbook and status rather than relying on a single conversation.
[Skills](https://developers.openai.com/codex/build-skills),
[Project instructions](https://developers.openai.com/codex/agent-configuration/agents-md),
[Long-horizon workflow](https://developers.openai.com/blog/run-long-horizon-tasks-with-codex).

Our proposed video harness applies that pattern to film artifacts:
brief, reference analysis, assets, shot timing, sound cues, decisions,
review findings and accepted versions. This is a proposed adaptation; the
documentation does not claim an automatic cinema-production capability.
The general agent loop is useful because it can inspect results and preserve
work between turns.
[Codex harness](https://developers.openai.com/blog/codex-as-a-platform).

The agent needs a visual correction vocabulary. “Make it cinematic” should
become an inspectable issue: the focal point jumps at 8 seconds; an object
stops before the cut; the important line disappears before it can be read;
an arrival has no audible or visual emphasis; or the output does not show
what the input changed.

## What our Clove audit found

The [contact sheet](notes/clove-v2-contact-sheet.jpg) samples the existing
calmer MP4 at two-second intervals. The
[transition strips](notes/clove-v2-transitions.jpg) inspect six frames before,
one frame before, the boundary, one after and six after each of five cuts.
These are sampled-image observations, not a full playback or listening test.

| Observation | Evidence | Consequence for the next harness |
| --- | --- | --- |
| Several scene boundaries restart almost empty | Frames 120, 240, 510, 675 and 810 show background/brand before the new content develops | Flag unintended content gaps and plan a carried object, motivated cut or explicit pause |
| Many beats are independent headline/panel layouts | Sampled opening, evidence, target and control scenes | Design a connected illustrated action, with a visible input, transformation and result |
| The evidence view dominates a long stretch with limited sampled change | Samples at 10, 12, 14 and 16 seconds plus source timings | Keep a deliberate reading hold, but develop attention and meaning rather than adding decorative movement |
| The current render check inspects only three stills | scripts/render.mjs | Inspect action peaks and cut boundaries, then review timed playback and sound |
| Calmer music is a post-export replacement | scripts/swap-calm-music.py versus the original audio reference in film-v2.tsx | Store the selected source, excerpt, gain and cues in the reproducible film configuration |
| Standalone scene compositions still import V1 scenes | src/Root.tsx | Scene review and the full selected version must use the same source |
| V3 is a brief and frame plan, not an implemented composition | direction-v3 files and composition registry | Keep planned, implemented, rendered and reviewed states explicit |

A readable font and a successful MP4 export are useful accomplishments. They
do not establish narrative clarity, motion continuity or soundtrack taste.
This audit gives us concrete issues to test and correct instead of another request for
generic polish. Detailed local observations are in [the local audit](notes/local-audit.md).

## The useful role of each tool

| Tool | Use it for | Boundary |
| --- | --- | --- |
| Codex | Research, directing documents, illustration/animation code, orchestration, asset management and review findings | Aesthetic judgment needs explicit references and actual output evidence |
| Remotion | Frame-driven brand typography, charts, masks, illustration rigs, transformations and repeatable exports | Writing valid components does not create a story |
| FFmpeg / ffprobe | Media inspection, assembly, normalization, decoding review frames and delivery checks | Technical measurements do not establish taste |
| iMovie | Scene assembly, exact cuts, selected overlays, audio levels/fades, basic color work and export | Keep baked scene clips separate from editable source layers |
| Keynote | Optional Magic Move, text/diagram staging and movie export | Use for a chosen passage; an animated deck can still feel like a deck |
| Resolve / Blender | Later specialist needs such as a compositing/grade/audio problem or a true 3D shot | Add a concrete capability when needed; not required for this illustrated Clove pilot |

Apple documents iMovie picture-in-picture position keyframes. It also documents
volume keyframes, precise trims, split edits and clip color adjustment. “iMovie
has no keyframes” would therefore be wrong. These discrete controls do not
establish a general programmable compositor or an arbitrary timeline API.
[Picture-in-picture](https://support.apple.com/en-ke/guide/imovie/mova1aaa682b/mac),
[Audio automation](https://support.apple.com/en-kz/guide/imovie/mov3b5ded23e/mac),
[Trimming](https://support.apple.com/en-al/guide/imovie/movf8b8fc9b2/mac),
[Color](https://support.apple.com/en-ca/guide/imovie/movf2a3f0f42/mac).

iMovie derives project resolution and frame rate from the first video clip
placed in its timeline. Its export page exposes quality and compression
choices, but actual media parameters still need inspection. For the existing
film, use a correctly encoded 1080p30 first clip and verify the resulting file.
[Project setup](https://support.apple.com/en-by/guide/imovie/move6ccb3330/mac),
[Export](https://support.apple.com/en-ke/guide/imovie/move6e0cb2ad/10.4.4/mac/13.5).

Keynote 14.4's version-specific docs support movie export and Magic Move.
Its installed scripting dictionary exposes a narrow export and transition
surface, but that is not proof that every animation or alpha option can be
scripted. In this session, computer interactions remain through the available
computer-use tools; a scriptable capability is research evidence, not blanket
authorization to use a different UI-control mechanism.
[Keynote export](https://support.apple.com/guide/keynote/export-to-powerpoint-or-another-file-format-tana0d19882a/14.4/mac/1.0),
[Magic Move](https://support.apple.com/guide/keynote/add-transitions-tanff5ae749e/14.4/mac/1.0).

### Handoff must be explicit

The recommended first handoff to test is opaque scene clips plus separate
audio stems and an edit manifest. Remotion source, vector layers, fonts and
data remain the editable master. An imported video contains rendered footage;
its React components and adjustable text layers are not transferred.

We did not establish iMovie alpha compatibility, a generic Remotion/FCPXML
import, or a supported timeline construction API. Apple documents sending an
iMovie project to Final Cut Pro; that does not establish a reverse or arbitrary
interchange path. Remotion's transparent-video examples name Final Cut,
Premiere and Resolve rather than iMovie.
[Apple handoff](https://support.apple.com/en-mo/guide/imovie/movcbf7e2a3f/mac),
[Remotion transparency](https://www.remotion.dev/docs/transparent-videos).

The iMovie guide pages retrieved identify 10.4.4; their described controls
have not been exercised in the installed 10.4.5 app.

Local readiness: iMovie 10.4.5 and Keynote 14.4 are installed. iMovie opens to a
first-launch screen saying Continue accepts its software license. That action
was left untouched. An actual import/edit/export test is still needed before
claiming native finishing works end-to-end on this setup.

## Harnesses worth learning from

These were read as original artifacts. They were not installed or executed by
this research task, and their example films were not ranked for visual quality.

| Source | Useful contribution | What to adapt carefully |
| --- | --- | --- |
| Official Remotion guidance | Valid frame-driven implementation, assets, fonts, media and export | Technical reference, not a creative director |
| Noam Dorr's SaaS production skill | Directorial reference breakdown, shot purpose, two-scene checkpoint, still/transition/motion review and versioning | SaaS-specific defaults and music choices must fit our illustrated film |
| Cinetic | Copy discipline, one carried element, coordinated sound, finishing and quality checks | House bans, constant movement and centering percentages are authored heuristics, not universal craft laws |
| OpenVideoHarness | Concept cards, deterministic time, resumable work, asset/cost records and measured review | Fast-moving multi-engine system; its broad outcome claims are maintainer claims |
| Every's product-launch workflow | Real source content, storyboard before code and structured review | Unverified social-view statistics and universal animation prescriptions should not become requirements |
| Remotion Video Director | Separating strategy, scenario, build and review | “Jobs style = black + Impact” and crossfade-every-cut defaults would override Clove's identity |

[Official Remotion](https://github.com/remotion-dev/skills),
[Noam Dorr](https://github.com/noamdorr/saas-product-demo-video),
[Cinetic](https://github.com/Leonxlnx/cinetic),
[OpenVideoHarness](https://github.com/ZLHad/OpenVideoHarness),
[Every workflow](https://github.com/EveryInc/product-launch-video/blob/main/.claude/skills/product-launch-video/SKILL.md),
[Video Director](https://github.com/BayramAnnakov/remotion-video-director/blob/main/SKILL.md).

Do not stack all these instruction sets and expect their rules to agree.
Select a small production method, keep the user's brand and desired look
authoritative, and load technical references only when the current phase
needs them. Official skills documentation supports this progressive-disclosure
approach. The community examples chiefly concern interfaces, typography,
schematic motion and recreations. They do not establish convincing illustrated
worker animation across five sectors; that is a gap for our prototype to test.
The proposed harness is documented separately in
[HARNESS_BLUEPRINT.md](HARNESS_BLUEPRINT.md).

## Sound and editorial judgment

The sound plan should distinguish music, voice when applicable, ambience,
action sounds and emphasis. For the current Clove film, the chosen calmer
licensed track remains the starting material. Study its phrases and decide
which picture events follow or hold across them.

Jacob Nordin describes layered sound, quiet contrast and J/L bridges.
Every Frame a Painting discusses perception, rhythm and varying shot length.
Those narrated craft lessons support intentional timing; they do not mandate
a sound on every movement or a cut on every beat.
[Sound bridges, 06:15](https://www.youtube.com/watch?v=I66_LmOTlSk&t=375s),
[Editing rhythm, 03:24](https://www.youtube.com/watch?v=3Q3eITC01Fg&t=204s).

For example, a work-order paper sound can begin before the technician scene
is fully revealed, and an equipment ambience can trail as the task result
becomes an evidence tile. That is a proposed treatment for Clove, not an
observation about the unplayed tutorial footage.

Audio meters can reveal silence, clipping and loudness changes. They cannot
decide whether the track feels confident, calm or generic. A successful final
review includes actual listening. FFmpeg's loudnorm is useful for measured
normalization after selecting a delivery target; no single online tutorial's
number is adopted as a universal standard.
[FFmpeg audio filters](https://ffmpeg.org/ffmpeg-filters.html#loudnorm).

## Counterevidence and limitations

- A Reddit creator prescribed crossfades at every cut and uniform easing, then
  acknowledged improved results after varied timing and hard cuts. Our harness
  should record the purpose of a transition instead of enforcing one transition
  everywhere. [Discussion](https://www.reddit.com/r/ClaudeAI/comments/1tik0qe/coffee_claude_and_remotion_is_all_you_need_to/).
- A pretty frame can hide a sequence reset. Riley Brown narrates a Codex demo
  where logos reappear and stop jiggling; the creator proposes combining the
  final beats to avoid that reset. That is a useful narrated failure case,
  not an independently verified visual repair or a verified product
  performance claim. [Demo, 25:11](https://www.youtube.com/watch?v=Xdy1vkhSz-M&t=1511s).
- A source claiming an agent cannot see video or hear sound describes its own
  assumed setup. Model/tool capabilities differ. In this research, selected
  YouTube media were not visually or aurally inspected, and current Clove
  inspection was frame sampling.
- X access was weaker than Reddit access: provider-interpreted text, with direct
  live verification failing where attempted. X-derived precise spending and
  timing claims are excluded from the main recommendation.
- Multiple files in one repository are implementation detail, not independent
  confirmations. View counts, stars, and a “cinematic” label do not validate
  quality.
- No inspected source establishes that autonomous computer use alone guarantees
  agency-quality or cinema-quality output. The proposed pilot must demonstrate
  what this particular agent/tool setup can do.

## Recommended next experiment

Build an 8–10 second proof of craft: organization knowledge becomes a specialist
model and helps one illustrated worker produce a useful artifact. Use the
approved fonts, palette, exact owl and selected music. Test a meaningful camera
move, a carried transition and a clear result.

Review that short sequence for clarity, illustration quality, motion and sound
before expanding to the full 30 seconds. Then make a separate one-clip iMovie
ingest/finish/export check after first-launch setup is complete. These are
proposed production experiments, not work already run.

The complete next-film plan, including the Jobs reference, five sectors and
scoped performance evidence, is in [CLOVE_PILOT.md](CLOVE_PILOT.md).
Timestamped tutorials and source access notes are in
[notes/youtube.md](notes/youtube.md); community cases are in
[notes/community.md](notes/community.md); editor contracts are in
[notes/editors.md](notes/editors.md).

## Open questions

1. Does a short directed prototype meet the user's visual bar when played with
   sound, rather than only in a contact sheet?
2. Can five industry vignettes communicate useful work within the chosen runtime,
   or should one carry the detailed action and the others supply breadth?
3. What musical excerpt and ending best support the selected arc?
4. Does native iMovie ingest/export preserve the intended color, fps and small
   typography on this Mac?
5. Does iMovie add value to the first film beyond what the code and media tools
   already provide?
6. Is later narration actually needed, or does music plus copy remain stronger?

## Scope and rerun inputs

Workflow: Firecrawl Deep Research, with official OpenAI documentation for Codex
claims, original repositories, professional teaching sources and source-specific
community evidence. Depth: 30–45 minute deep dive, selected by the user.
Research is bounded to the user's current Clove task and local tool setup.
Sources and limitations are preserved in sources.json and the lane ledgers.

This report is a synthesis and production design. It is not a new movie,
a claim of reproduced third-party results, or an installation endorsement.

