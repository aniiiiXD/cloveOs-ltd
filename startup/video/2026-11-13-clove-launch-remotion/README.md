# Clove launch film: first cut

30 seconds, landscape, 1920 × 1080 at 30 fps. Remotion 4.0.543.
The user selected original music and on-screen copy for this cut.

The film combines the SOVA kit's owl geometry, paper/ink/dusty-red palette,
watercolor atmosphere and Instrument Serif wordmark with the newer Clove name,
Roboto Flex headlines and IBM Plex Sans supporting text.

| Time | Shot |
| --- | --- |
| 0–4s | Own your intelligence; warm paper and restrained dojo atmosphere |
| 4–8s | Three business-data artifacts gather into one specialist |
| 8–17s | A real development result, presented as an editorial evaluation view |
| 17–22.5s | Accuracy, speed and cost as optimization targets |
| 22.5–27s | Ownership, evaluation and deployment control |
| 27–30s | Existing owl and Clove wordmark, with a clean closing hold |

The evaluation view is a visualization of an existing report, not a screen
recording of a released customer dashboard. Data: ContractNLI official dev,
Qwen3-4B base versus task-adapted model, 543/901 (60.3%) to 775/901 (86.0%).
136 over-context decisions were excluded. This is development evidence, not
customer validation or a frontier-model comparison. Speed and cost are goals;
no invented latency, price or security certification appears in the film.

Source: `Lab/sova-sys1/reports/sova-legal-lora-20261109-061959-54ad8d/comparison.json`.
The included `public/evidence.json` preserves the report's metrics.

All scene components are connected to their own Studio timelines. Written
headlines and timed scenes are editable. The decision matrix is generated from
aggregate counts and is intentionally controlled as one data visualization.

## V2 with calmer music

The selected replacement is “Deep Techno Ambience” by Alejandro Magaña (A. M.),
Mixkit item 134. The original downloaded MP3 and its source, hash and captured
license record are in `public/audio/mixkit-deep-techno-ambience-134.*`.
The Mixkit Stock Music Free License permits its incorporation in commercial
web and social videos: https://mixkit.co/license/#musicFree.

`python3 scripts/swap-calm-music.py` prints the replacement plan.
Adding `--execute` creates `out/clove-launch-v2-calm.mp4` from the existing
V2 export. It uses the track's opening 30 seconds at -10.78 dB, fades in over
0.5 seconds and fades out during the final two seconds. The existing video
stream is copied without rendering or encoding its frames. This short local
audio conversion takes roughly 1–5 seconds and makes no paid API calls.
The script checks duration, 900 video frames, audio format and identical
encoded video packets. It preserves earlier MP4s and refuses overwrites.
The calmer soundtrack is a post-export audio edit; the original Remotion V2
composition retains its original procedural score.

## Work locally

```sh
npm install --no-audit --no-fund
npm run check
npm run studio
npm run render:cut
```

The last command prints the render plan without starting a render.
No nested Git repository, site deployment, public domain change or team sharing
is involved. Existing video drafts remain in their separate folder.

## Compute policy

Follow the user's `ask-before-compute` skill: show the exact command, machine,
duration, cost and output, then obtain fresh approval for the run. Studio is a
long-running process and must also be authorized before starting it.

The requested first-cut export, once approved, is:

```sh
npm run render:cut -- --execute
```

Run from this folder. It uses two rendering workers on this Mac for an estimated
2–6 minutes. It produces `out/clove-launch-first-cut.mp4`, three image frames for
inspection and metadata verification. There are no generation APIs, cloud GPU
instances or cloud charges. Music is original and prepared locally. ElevenLabs
credentials are not read or sent. This is a development test render, using
`--is-production=false`; it does not publish anything or purchase a license.

The wrapper never automatically retries a failed render and refuses to overwrite
an existing MP4. A failed run needs fresh approval before another attempt.
Rendering and browser preview use the same Remotion composition. Browser movie
rendering is an isolated media-export operation, not automation of the user's
browser or access to a `file://` page.

Guidance: [official Remotion Codex workflow](https://www.remotion.dev/docs/ai/coding-agents),
[agent skills](https://www.remotion.dev/docs/ai/skills),
[frame-based animation](https://www.remotion.dev/docs/animating-properties).
