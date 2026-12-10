# Clove: Own your intelligence

30-second landscape brand film, 1920 × 1080, 30 fps. Warm paper, smoky ink,
dusty red accents, Roboto Flex and IBM Plex Sans. Wordmark treatment while the
Clove symbol is being reconsidered. No stock footage or generated presenter.

`production.json` is the editable source for the six scenes and narration.
`preview.html` plays live vector motion graphics; `storyboard.png` shows all scenes.
The final video will use actual ElevenLabs character timestamps for scene cuts
and captions. Preview timings are approximate until that narration exists.

Version 2 adds kinetic word reveals, animated routes and flowing data points,
a specialist-model chip build, circular match transitions, a security boundary
that draws itself and a final signal that becomes the Clove wordmark's dot.
Light and ink scenes give the film a stronger visual rhythm.

`backend/ops/clove_motion.py` builds one vector timeline for both the live Canvas
preview and exported Pillow frames. `motion.json` is its generated readable
timeline. `backend/ops/clove_motion_preview.html` is the preview player template.
The generated preview embeds both brand fonts and makes no network requests.
Use its play/pause button, timeline scrubber, restart or full-screen controls;
Space and arrow keys work too. No MP4 or narration has been generated yet.

Narration:

> Your data is your advantage. Your AI should know your business.
> Clove builds specialist models around your workflows.
> Designed for accuracy, speed, and lower cost.
> Measured against frontier models on the work that matters to you.
> Test for reliability. Deploy inside your security boundaries.
> Your data. Your models. Your infrastructure. Clove. Own your intelligence.

The wording frames accuracy, speed and cost as optimization goals and frontier
models as a comparison baseline. It contains no unmeasured performance numbers
or universal security promises. The end card has no website URL because the
public domain currently serves the retired factory-focused site by request.

## Production

The source tool is `backend/ops/clove_promo.py`. Its `prepare` command generates
the storyboard and silent browser preview. `plan` reports the exact text size.
`check` makes read-only ElevenLabs calls; it never synthesizes audio.

```sh
python3 backend/ops/clove_promo.py prepare
python3 backend/ops/clove_promo.py plan
python3 backend/ops/clove_promo.py check
```

Credentials stay outside the repository in
`~/.config/clove-video/elevenlabs.env`. Environment variables can also provide
`ELEVENLABS_API_KEY`, `ELEVENLABS_VOICE_ID`, and `ELEVENLABS_MODEL_ID`.
The tool never prints the key or sends it to a video provider.

The checked account currently reports Free. ElevenLabs' [publishing terms](https://elevenlabs.io/docs/help-center/legal/can-i-publish-the-content-i-generate-on-the-platform)
exclude commercial use on that plan. Enable commercial rights before generating
the promotional narration. The render preflight checks this and the available
included quota before synthesis; it does not upgrade an account or permit an
automatic overage. The script is 54 words / 366 text characters; the selected
Multilingual v2 model currently reports a 1.0 character cost multiplier.

## Compute policy

Follow `ask-before-compute`: show the exact command, machine, expected duration,
estimated usage/cost and output, then obtain fresh approval before generation.

The approved render command, when ready, run from the repository root, is:

```sh
python3 backend/ops/clove_promo.py render --execute
```

This makes at most one narration request to ElevenLabs, saves the audio and
alignment, then renders locally with Pillow and FFmpeg. A quiet original tone
bed is generated locally. Expected render time is roughly 1–4 minutes; actual
time depends on this laptop. The default hardware H.264 encoder avoids a large
software encoding job. There is no cloud GPU, model training, site deployment,
publication, or team sharing.

Do not automatically retry paid synthesis. If an output was already saved, the
tool refuses to regenerate it. After a separately approved repair, use
`render --execute --reuse-audio` to reuse the existing narration without a new
ElevenLabs request. A failed or interrupted network call might still have been
billed; check ElevenLabs history before authorizing another synthesis attempt.

Outputs are `output/clove-own-your-intelligence-30s.mp4`, the narration MP3,
caption SRT, alignment JSON and a production receipt. `ffprobe` checks the actual
duration, resolution and audio stream after rendering.

A standalone silent MP4 can be exported without ElevenLabs or any API requests:

```sh
python3 backend/ops/clove_promo.py render --silent --execute
```

This also requires per-run compute approval. It produces
`output/clove-own-your-intelligence-30s-silent.mp4`, which can play in QuickTime.
Omit `--execute` to inspect its plan without starting the encoder.

API references: [speech with timestamps](https://elevenlabs.io/docs/api-reference/text-to-speech/convert-with-timestamps),
[voice listing](https://elevenlabs.io/docs/api-reference/voices/search),
[model listing](https://elevenlabs.io/docs/api-reference/models/list).
Font files come from Google Fonts and include their OFL licenses.
