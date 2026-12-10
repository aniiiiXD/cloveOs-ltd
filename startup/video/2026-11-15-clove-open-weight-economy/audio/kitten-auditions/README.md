# Clove — KittenTTS voice auditions

Open [listen.html](listen.html) for three native audio players and WAV downloads.

| Voice | Duration | Integrated loudness | True peak |
|---|---:|---:|---:|
| Jasper | 15.60 s | -19.16 LUFS | -2.00 dBTP |
| Luna | 17.05 s | -19.30 LUFS | -1.99 dBTP |
| Bruno | 15.85 s | -19.12 LUFS | -2.00 dBTP |

All use the same text in SCRIPT.txt, speed 0.96, explicit sentence pauses, and mono 24 kHz / 24-bit PCM WAV delivery. Raw floating-point renders are retained separately. No music, effects, voice cloning, API inference, or changes to the film master.

Model: KittenML/kitten-tts-mini-0.8, pinned to c02725660cea441db4c383af69f1f26f5cd00947. Its model card declares Apache-2.0; the source model card is saved in MODEL_CARD.md. Python package: official kittentts 0.8.1 release. Dependencies are recorded in requirements.lock.txt.

Technical checks passed: decoded audio, finite samples, non-empty output, plausible duration, no full-scale sample clipping, and measured loudness/true peaks. These checks do not establish pronunciation, naturalness, or voice preference; listen before choosing the final narrator.

## Reproduction

`generate.py` loads pinned model files, synthesizes four sentences per voice, adds short pauses, matches loudness with FFmpeg, verifies WAVs, and creates the comparison page. It refuses to overwrite completed auditions. A new take needs a new output directory. Intermediate raw audio can be reused after a postprocessing failure.

The bundled espeak macOS binary failed due to a build-machine data path. This script uses the already-installed matching Homebrew espeak-ng library/data instead, scoped to this Python process. No global environment or other project was changed.

## Compute

User explicitly requested these local auditions. ONNX uses two CPU threads, with no paid cloud job or inference API. Setup/model acquisition and synthesis complete and exit; no background server is required. The model files were already cached on this Mac. `out/generation-report.json` records file hashes and measurements. Jasper's reported processing time excludes its raw generation from the initial attempt.
