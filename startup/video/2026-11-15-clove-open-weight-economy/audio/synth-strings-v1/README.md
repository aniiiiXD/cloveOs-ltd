# Clove — Synth & Strings, study 01

[Listen](listen.html) · [Full WAV](out/clove-synth-strings-v1.wav) · [MP3](out/clove-synth-strings-v1.mp3) · [30-second excerpt](out/clove-music-30s-preview.mp3) · [Editable MIDI](out/clove-synth-strings.mid)

150 seconds, 72 BPM, 45 bars in 4/4, D major. Stereo 48 kHz / 24-bit PCM WAV. Measured master: -20.00 LUFS integrated, -5.67 dBTP. The final 100 ms are silent. No narration is included.

## Composition

Authored note patterns, not a downloaded song or output of a generative audio model. The main progression is Dmaj9 → Aadd9 → Bm7 → Gmaj9, usually two bars per chord. Common tones are held across changes, with small note-on offsets. The opening uses Dmaj9 and Gmaj9; strings enter around 13 seconds. The orchestration grows through the industry passage, recedes around 1:47, and resolves to Dmaj9 at 2:13. The final bar lets the sound die away.

Only two instruments: Discovery Pad and String Ensemble. Native sampler envelopes, restrained EQ, hall reverb, slow expression automation and one constant master gain. No drums, arpeggio layer, separate bass instrument, lead melody, foley, or vocals.

`out/clove-pad-stem.wav` and `out/clove-strings-stem.wav` use the master gain and sum to the mix within PCM quantization. The MIDI file preserves notes, tempo, key and track names. Its GM program hints do not encode the Logic patches or mix automation; use the listed instruments and scripts to reproduce this sound. The score JSONs and chords.csv record the timings.

## Installed instrument sources

- String Ensemble: `/Library/Application Support/Logic/Sampler Instruments/09 Orchestral/09 Strings/String Ensemble.exs`, referencing the installed GarageBand String Ensemble samples.
- Discovery Pad: `/Users/anixd/Music/Logic Pro Library.bundle/Plug-In Settings/Sampler/Synthesizer/Pad/Discovery Pad.exs`, with `Discovery Pad_consolidated.caf` in that bundle's `Samples/Synthesizer/Pad` directory.

Discovery Pad's original instrument contained an obsolete absolute sample directory. The private `Discovery Pad-local.exs` copy changes that zero-padded directory field to the actual installed location, preserving binary field lengths. Original instruments and samples were not modified or copied into the deliverable. Do not distribute this private instrument copy as a sample product.

Apple permits original soundtracks created using Logic's sample content and restricts redistribution of the individual sample assets. Source checked 2026-11-15: https://support.apple.com/en-us/101908 . Deliver the composed soundtrack, not an instrument/sample library.

## Implementation and checks

`compose.py prepare` writes note scores and a two-track MIDI plus conductor track. `render_instrument.swift` uses AVAudioUnitSampler, EQ and reverb in offline AVAudioEngine mode. `compose.py finish` automates levels, balances stems, measures and applies static loudness gain, exports WAV/MP3 and builds the listening page. Existing masters are not overwritten.

The first eight-second instrument checks are retained as setup diagnostics. The completed renderer explicitly closes the audio file to finalize its WAV header before exiting. The initial synth load failed because of its obsolete sample path; the local instrument copy resolves it.

Checked: both instrument outputs decode as stereo 48 kHz and exactly 150 seconds, finite non-silent samples, no master clipping, measured loudness and true peak, controlled fade to silence. These are technical checks; no claim of an auditory quality review. The user should audition timbre and voice fit before a final mix.

## Compute

User explicitly requested local instrument/pattern-based music. Rendering and mixing run locally and exit; no cloud job, paid music API, model inference, or background service. No external audio pack or track was downloaded. Python reuses the isolated audition environment's NumPy/SoundFile installation; the native renderer uses installed Apple frameworks. Source and edit controls are retained for revisions.
