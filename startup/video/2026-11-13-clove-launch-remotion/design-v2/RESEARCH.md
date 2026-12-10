# Clove video: second visual direction

The current MP4 is the first cut, with original music and no ElevenLabs narration.
The user selected improved visuals first while commercial narration access is
pending. No second video render or paid voice generation is authorized here.

## Useful research

- [Remotion official skills](https://github.com/remotion-dev/skills): installed
  `remotion-best-practices` in `~/.codex/skills/`. Covers the implementation,
  frame-based animation, editable source and dependable rendering workflow.
- [Cinetic](https://github.com/Leonxlnx/cinetic): reviewed and installed in
  `~/.codex/skills/cinetic` for future video work. No bundled scripts were run.
  Useful principles: a short film needs a visual through-line, short concrete
  copy, varied type entrances, scale changes and transitions that carry an
  element into the following shot. Its house palette and font bans do not
  replace Clove's supplied identity.
- [Video Shotcraft](https://github.com/Vincentwei1021/video-shotcraft): reviewed
  for product-camera recipes, timing, picture-to-picture continuity and giving
  important information time to settle. No repository scripts were executed.
- [Motion design rules](https://github.com/haidrrrry/claude-remotion-skill/blob/main/remotion-motion-graphics/references/design-rules.md):
  reviewed for display-type scale, controlled emphasis, contrasting movement
  with holds and synchronizing major visual events with sound.

These references guide the creative brief; their complete scaffold, benchmark,
external-asset and publishing workflows are not activated. The newly installed
skills become available to the normal skill loader on the next turn.

## Type

Recommended display: **Bricolage Grotesque**, weight 750, with deliberate width
and optical-size settings. Supporting text: existing **IBM Plex Sans**. Use the
same display family in the Clove wordmark to avoid the previous serif/sans split.
The original owl geometry and the paper, ink and dusty-red colors are retained.

Alternative studies: **Syne** for a more graphic look, **Unbounded** for a wide,
architectural look. Fonts are from the Google Fonts repository. Exact source
URLs, designers and OFL licenses are included in `public/fonts/v2/`.

The current comparison images are type studies, not frames from an exported
second movie. `type-lab.html` embeds its fonts and makes no network requests.

`src/film-v2.tsx` is a separate prepared composition, registered as
`CloveLaunchV2`. It defaults to Bricolage, keeps IBM Plex Sans for supporting
text, replaces the thin serif wordmark, makes the opening explicit and changes
the second headline's entrance direction. Its `displayFont` prop can select a
different studied family; a different selection needs its layout checked before
export. The original source and exported MP4 are retained.

## Working production prompt

Create a 30-second landscape Clove launch film using the existing owl geometry,
warm paper, smoky ink and dusty red. Use Bricolage Grotesque for display and
IBM Plex Sans for supporting information. Make the opening concrete: specialist
AI built around a business's data and work. Keep the spoken script separate from
the on-screen copy; show one short idea at a time. Establish one visual element
that changes form across the film: business information becomes a specialist,
then a measured result, then intelligence under the customer's control.

Use short bursts of purposeful movement followed by readable holds. Design
different entrances for the largest words and a substantial scale change for
the reveal. Carry an object or an alignment across cuts. Retain one clear visual
world. Use the measured ContractNLI result with its development limitations;
do not turn it into a frontier-model, latency or cost claim. End with the
supplied owl, Clove wordmark and “Own your intelligence.” Keep everything
deterministic and editable in Remotion. Inspect the actual render when one is
separately approved.

## Voiceover

ElevenLabs is still the requested provider. The checked account currently reports
Free. Its [publishing terms](https://elevenlabs.io/docs/help-center/legal/can-i-publish-the-content-i-generate-on-the-platform)
exclude commercial use on that plan. Narration was deferred by the user while
the improved visuals are prepared. Never put the key in this project, this
document, browser assets or tool output.
