# SOVA website: task APIs, dojo identity

Homepage revamp, 11 November 2026. Reference: https://getswitchit.vercel.app/.

## Direction

Customer-facing positioning: APIs that do the job. Show the task, the input,
the illustrative answer, and the real integration contract first. The model
engineering practice supports that product: workflow → baseline →
post-training → evaluation → optimization → serving → reviewed failures → repeat.

Use the reference’s quiet painted landscape and sense of a journey. SOVA gets
an original open training hall rather than reusing Switchit’s gate or copy.
Avoid adding belts, leaderboard scores, or other fictional progress metrics.

Palette, refined after review: rice paper `#F4F3ED`, mist `#EEEFE9`,
smoky ink `#34474A`, gray sage `#56635F`, dusty red `#8E5B4F`.

Type: existing Instrument Serif for display; existing Geist for interface and
body; Roboto Mono only for technical records. Left aligned copy; generous
space; small sequential markers only for actual stages.

Layout:

```text
crest / SOVA                         APIs / custom models / demo / docs / access
large left headline                 open training hall and mountain lake
API CTA / documentation              stone path through still water
────────────────────────────────────────────────────────────────────────
financial analysis / engineering / reasoning task selector
input → illustrative response / copyable real curl request
recorded finance demonstration, provenance and measurement notes
custom models and engineering capabilities
quality / latency / task cost criteria
six selectable practice stages      stage-specific working journal
pilot → build → run
contact form / booking
links / large SOVA wordmark
```

Review before implementation: the paper/serif/red palette is justified by the
explicit reference. Make it specific through the original dojo artwork and a
working training journal; keep the main message about models and workflows.

## Scope and behavior

- Homepage styles are scoped in `src/app/dojo.module.css`.
- New navigation/footer/interactive journal live in `src/components/dojo/`.
- Shared navigation and the existing backend, portal, model and docs routes
  retain their implementation.
- The existing finance demo retains its recorded/live distinction, access
  checks, source, and measurement caveats. Text no longer implies the finance
  model was post-trained by SOVA or that a frontier comparison already exists.
- Old homepage comparisons mixing Banking77 TTFT, finance response latency,
  and unverified provider performance have been removed.
- Mobile menu supports Escape and focus return. The training journal supports
  arrow keys, Home/End, roving focus, and linked tab/panel semantics.
- Native form behavior and server action remain intact. Inputs stay at 16px.
- Reduced motion is respected. No new frontend dependency was added.

## Artwork

Built-in imagegen tool. Current asset: `public/images/sova-dojo-watercolor.png`.
Original version retained at `public/images/sova-dojo.png`.
Original output retained under the tool’s generated-images directory.

Original prompt:

> Use case: stylized-concept. Asset type: ultra-wide premium website hero background for SOVA, a model engineering studio with a Japanese dojo visual identity. Create a beautifully composed atmospheric painterly landscape, detailed fine-grain gouache and woodblock-inspired editorial art, NOT a web UI. Scene: a quiet mountain lake in blue dawn mist. On the RIGHT HALF, a traditional Japanese timber training dojo with dark gently curved tiled roof, muted vermilion beams, open shoji panels and a softly glowing interior, built on a rocky lakeshore. A stone path curves from lower center over calm reflective water toward the dojo. A small red sun in hazy sky toward upper right, distant layered slate-blue mountains and sparse windswept pines. Refined desaturated palette: warm ivory pale sky #F1F0E8, mist #DFE8E5, indigo ink #203C49, soft blue-gray #829C9E and lacquer red #AC4634. COMPOSITION CRITICAL: very wide landscape 16:9 or wider, upper left 55 percent intentionally simple, open pale sky and translucent mist for large dark website headline to be overlaid in HTML. Keep all architecture clearly right of center, tallest roof near right 75 percent; low horizon so left copy space is calm. Foreground gently fades to pale mist at very bottom. Timeless, disciplined, cinematic, lush tactile texture without heavy noise. No typography, no letters, no symbols, no logos, no UI, no watermark, no futuristic computers, no ornate shrine, no neon. Original visual, architectural dojo rather than standalone torii gate.

### Watercolor refinement

The user requested faded colors and a more hand-painted treatment. Edited the
original using the built-in imagegen tool, preserving scene and composition.
The current version uses pale transparent washes, looser ink lines and less
architectural detail. The site palette now matches the art; text retains full
contrast. Dividers are lighter, and sketch illustrations have no offset shadows.

Final edit prompt:

> Use case: style-transfer. Edit the attached SOVA dojo landscape, preserving the same wide composition, dojo architecture on the right, mountain lake, winding stone path, small red sun and pine tree, and the calm empty upper-left space reserved for website text. Transform it into an elegant, noticeably HAND-PAINTED ink-and-watercolor illustration on pale ivory washi paper. Much more faded and restrained: washed-out blue-gray ink, dusty sage, a tiny amount of soft faded rust on the timber, a barely-there pale coral sun. Reduce saturation and tonal contrast substantially. Simplify fine roof tiles, rocks, pine needles and reflections into expressive imperfect brush marks, fine loose pencil/ink contours, broken dry-brush lines, uneven transparent washes, soft bleeding pigment and abundant exposed paper. The building should feel drawn by a human with a confident light hand, not a photograph with a texture filter. Keep it graceful, carefully composed and readable, with only a few darker fine ink strokes to articulate the dojo. Distant mountains mostly dissolve into paper. No dense engraving, no photorealistic detail, no glossy 3D lighting, no bright golden interior glow, no heavy black silhouettes, no extra objects, no text, no logo, no border, no watermark. Preserve landscape aspect ratio and all essential subject placement. Upper-left paper and outer edges near #F4F3ED, pale smoky blue #A7B4B2 washes, dusty red #AE8A7C used sparingly. Aim for a sophisticated faded architectural watercolor in an artist's sketchbook.

### API-led positioning

The user asked to show APIs that do the job. The hero now says exactly that.
The first product section shows three concrete tasks through the existing
`POST /api/v1/chat/completions` endpoint: `sova-finance`, `sova-code`, and
`sova-reason`. These are task presets over Qwen3-4B, not separately trained
models. Samples are visibly illustrative; no model call is triggered by tabs
or copy buttons. Text-only requests use the actual supported fields.

The selector has ARIA tab/panel links, arrow/Home/End navigation, roving focus,
copy feedback and fallback instructions. Docs and portal links lead to existing
routes. Access requests use the existing booking flow. No new backend endpoint
or provider availability is claimed. `TaskApis.tsx` and its CSS module own the
new section; training details moved below the product examples.

## Verification

- TypeScript and targeted ESLint passed.
- Home and generated stylesheet requests return HTTP 200.
- Server-rendered HTML: no duplicate IDs or unresolved local fragment links.
- API-led homepage: three example presets and nine linked tabs/panels across
  the API selector and training journal; TypeScript and targeted lint passed.
- Original artwork inspected. Narrow homepage visually inspected in Chrome.
- Desktop visual and interactive browser inspection was limited by an unstable
  Chrome control connection; do not claim comprehensive browser QA.
- Local preview: http://127.0.0.1:3055/. No public deployment was made.

## Compute policy

No model training, inference calls, cloud jobs, or deployments are part of this
revamp. The user approved the local Next development server on port 3055 for
preview. It uses laptop CPU and remains running for review. Cloud compute and
deployment require a separate concrete approval under the local compute skill.
