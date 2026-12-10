# Clove — Intelligence, Within Reach

150 seconds · 1920×1080 · 30 fps · silent picture edit

**Status:** Rendered and checked. [Watch the silent 2:30 MP4](out/clove-within-reach-silent-v2.mp4) — 1920×1080, 30fps, H.264, BT.709, approximately68MB. The user will add music. There is no narration, music or source-camera audio track. Version2 includes the reviewed label/copy corrections; version1 is retained as the earlier export.

[Rendered picture board](out/PICTURE_BOARD.jpg) · [All 41 asset decisions](ASSET_DECISIONS.md) · [Actual edit manifest](edit-manifest.json) · [Private credits](CREDITS.md)

**Next-cut direction:** [Expanded industry shot plan](NEXT_CUT.md) preserves energy and consulting, proposes eight work contexts, removes the clay image, and requires no repeated stock sources. This is an editorial plan; the linked MP4 and current composition remain v2.

The cut uses 19 source assets in 22 photographic/video shots, a historical quotation, three animated explanatory/evidence passages, and the original owl ending. The previous voiceover-led script is preserved as history; `src/Film.tsx` is the current timed edit.

| Time | Picture and purpose |
|---|---|
| 0:00–0:14 | Sunlight → matching notebook actions → typing. Open weights as a beginning. |
| 0:14–0:22 | The attributed Steve Jobs quotation, separate from the photographed book. |
| 0:22–0:38 | Craft, knowledge, measurement, then Clove’s specialist-intelligence proposition. |
| 0:38–0:56 | A conceptual model + examples → adaptation → held-out tests → human review sequence. |
| 0:56–1:41 | Energy, everyday work, consulting, hospitals and banks. Explicit possible applications; no claimed customers. |
| 1:41–1:59 | Responsibility: behavior, sensitive output review, access and operating environment. |
| 1:59–2:17 | Actual scoped ContractNLI development result, with denominator and exclusions kept readable. |
| 2:17–2:30 | Return to the notebook, warm landscape, exact owl and “Own your intelligence.” |

## What was checked

All 23 photo masters were visually reviewed. All 18 clips were reviewed at distributed timepoints, plus targeted source segments: 156 decoded video frames in total. This is sampled inspection, not a claim of continuous source playback.

The composition passes TypeScript and a source-level timing audit: 4,500 continuous picture frames, all source trims within their actual duration, all media files present and photo crops in bounds. 34 distinct half-resolution composition frames have been rendered and inspected across the story. V17 exits before the hand-to-chin gesture; the notebook match cuts use the actual same subject. The clinical still is tightly cropped to the scrubs/stethoscope. V14’s 1920×1012 source is cover-fitted to 16:9, requiring a small enlargement.

The three custom LUTs are now applied in the composition with restrained shot-class adjustments. Original downloaded media remain untouched. Source clips retain their native motion; photos receive small eased moves, except the deliberately held clinical detail. Industry copy clears before each vignette finishes.

The first master was reviewed through150 chronological image samples and104 exact frames around all26 cut boundaries. Version2 was fully decoded and checked for format, duration, audio absence and black intervals; the corrected process/hospital copy, evidence and ending were inspected in full-resolution frames extracted from that MP4. Both small review findings are resolved. This is sampled visual/temporal review, not a claim of continuous player playback. See [delivery checks](out/DELIVERY_CHECKS.json).

## Reproducible source

- `src/Film.tsx`: independently authored named clips and their exact timings.
- `src/Media.tsx`: source framing, grading and typography.
- `src/Graphics.tsx`: process, operating principles, real evidence and closing lockup.
- `src/assets.json`, `src/crops.json`, `src/looks.json`: local source metadata, crops and LUT values.
- `public/media`: hard-linked working copies of the private stock masters; never modify them in place.
- `public/fonts`, `public/clove-owl.svg`, `public/evidence.json`: existing brand assets and evidence.

Dependencies use the existing sibling Remotion4.0.543 installation through a local `node_modules` symlink. The package pins are recorded in `package.json`. Copy the private stock media when moving this project; publishing the source bundle is not the same as publishing a finished film.

```sh
npm run check
node scripts/audit.mjs
node scripts/render.mjs
```

The last command prints the concrete render plan without running it. `--execute` renders only after approval. Rendering uses a separate bundled headless browser and never controls the user’s Chrome. Do not open Studio automatically while the user studies.

## Compute policy

Full export runs on this Mac with two render workers; estimated10–25minutes, no paid API or cloud job. The user explicitly approved the export and necessary fixes for this session; both exports are complete. The runner performs one render plus its specified checks and does not automatically retry or overwrite an existing MP4. No deployment, upload or background service remains necessary after rendering.
