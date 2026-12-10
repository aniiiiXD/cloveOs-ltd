# Local Clove audit

Observed 15 November 2026 (Asia/Kolkata).

## Read-only project and media inspection

Source movie:
../2026-11-13-clove-launch-remotion/out/clove-launch-v2-calm.mp4

The existing picture was decoded at 38 selected frame numbers in approximately
half a second. No new film composition was rendered. An overview samples every
two seconds, and five transition rows inspect offsets -6, -1, 0, +1 and +6
frames around 120, 240, 510, 675 and 810. Overlaps between those sets were
deduplicated.

- [Overview](clove-v2-contact-sheet.jpg)
- [Boundary inspection](clove-v2-transitions.jpg)

At the exact scene boundaries, brand/background remain while primary content
starts from its entry opacity. The resulting low-content frames are visible
in the strips. The source confirms independently timed scene entries. This is
a continuity/design finding, not a decoding failure.

The repeated heading-over-panel composition and sampled evidence hold explain
why a new action-led world is a more meaningful next experiment than another
general font/easing adjustment. Static intervals can be deliberate reading
holds; they should not be mechanically rejected merely for being static.

## Source findings

- scripts/render.mjs inspects frames 75, 360 and 855, validates dimensions,
  duration and audio presence, and preserves existing outputs.
- src/film-v2.tsx still points at the original procedural score.
- scripts/swap-calm-music.py copies the already rendered picture, replaces audio
  with the selected Mixkit excerpt, sets gain/fades, verifies duration/streams
  and compares encoded picture hashes. This is a valid documented derivative,
  but its choices need a common film manifest for future reproducibility.
- src/Root.tsx registers V2 as a complete composition, while the standalone
  Scenes folder imports the original film's individual components.
- direction-v3 holds a creative brief, Motion prompt and frame plan. It is
  not registered as a rendered or implemented composition.

## Installed apps and observed readiness

Read-only bundle metadata:
- iMovie 10.4.5, /Applications/iMovie.app.
- Keynote 14.4, /Applications/Keynote.app.
- ffmpeg, ffprobe, Node and Python present under /opt/homebrew/bin.

Computer-use inspection opened iMovie to “Welcome to iMovie.” Its Continue
button says it accepts the iMovie Software License Agreement. Continue was not
clicked. Thus installation/readiness is observed, but native editing and export
have not been exercised. Research can finish without accepting that agreement.

The existing Chrome session also demonstrated real control failures:
browser-tab page operations produced timeoutMs errors, while native Chrome
eventually allowed tab selection and page reading. This supports an
observe–act–verify strategy and checkpoint recovery; it does not establish
a measured failure rate for computer use.

## Consequences for the proposed pilot

A new pipeline should keep source, selected audio, timeline, scene review and
export version synchronized. Its review evidence should include action states
and the frames around a boundary, plus actual timed playback and listening.
Numerical media checks and still inspection are complementary to that review.

None of these findings is a diagnosis of the selected music's quality:
no new listening test was performed in this research task.

