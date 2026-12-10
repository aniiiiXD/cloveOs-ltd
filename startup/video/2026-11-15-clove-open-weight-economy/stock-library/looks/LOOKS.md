# Clove film looks

Three original `.cube` starting looks are generated in this folder. They were
checked numerically and parsed/applied by the installed FFmpeg `lut3d` filter on
a synthetic video frame. They have **not** been creatively judged on the
selected footage or applied to the stock masters.

## The three looks

| File | Intended use | Character |
| --- | --- | --- |
| [clove-summer-base.cube](clove-summer-base.cube) | Nature, daylight, workshops, books and the open-world passages | A gentle amber bias in brighter midtones, restrained saturation and mild contrast. Black and white endpoints stay neutral. |
| [clove-human-natural.cube](clove-human-natural.cube) | Faces, hands, writing and working people | Less warming and contrast, with a soft reduction of the look in an approximate skin-hue range. Skin tones still require individual review. |
| [clove-clear-work.cube](clove-clear-work.cube) | Hospital, laboratory and technical environments | The lightest warm bias, near-neutral whites and gentle contrast. Keep evidence graphics and UI text outside a photography LUT. |

Each is a full-strength, deliberately mild 33 × 33 × 33 creative table. Choose
one for a shot. These are original Clove tables, not purchased LUTs or a camera
manufacturer's transform. [profiles.json](profiles.json) records their exact
parameters; [build_luts.py](build_luts.py) reproduces them without rendering media.

## Order of work

1. Establish the source color space and normalize it for the edit. Convert an
   embedded photo profile appropriately; use the right input transform for any
   log or HDR video. These LUTs expect normalized, display-referred SDR RGB and
   do not perform a camera/log/HDR conversion.
2. Correct exposure and white balance for the individual source. Choose footage
   with compatible light before trying to force a match through grading.
3. Apply the appropriate Clove look. Start with the table as written and judge
   the image beside its neighbors. Use partial intensity where needed if the
   editing pipeline supports a blend.
4. Match the shots across the sequence: skin, whites, foliage, shadow density
   and apparent time of day. The same LUT does not make different lighting
   identical.
5. Add any grain as a separate, restrained finishing pass. Grain, halation,
   sharpening, blur and lens effects are not contained in a 3D color table.

## What the picture should feel like

Summer-orange light, believable skin and paper, dark green foliage and enough
shadow detail to see the work. The grade should connect the selected photos
and clips. Do not wash the whole film orange, crush office interiors into
silhouettes, warm hospital whites heavily, or soften the evidence caption.

Use source camera movement when it already serves the shot. A photograph can
hold; any added push should reveal a relevant detail. Keep nature movement at
a believable speed. Reserve shallow-focus or blur effects for directing
attention, with text and the measured result readable.

## Editing handoff

The `.cube` files are ready for a pipeline with 3D-LUT support, including the
installed FFmpeg `lut3d` filter. Their use does not require a paid filter pack.
Do not assume a native editor accepts them without checking that editor's
supported workflow. A finishing editor can receive pregraded footage from the
code pipeline when that is the appropriate handoff.

No full-film or batch grading/render job has been started by this preparation.
