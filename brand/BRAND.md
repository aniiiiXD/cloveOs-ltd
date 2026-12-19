# Clove OS brand

Matches what is live on cloveos.com. Source of truth in code:
`website/src/components/clove/CloveMark.tsx` (mark path),
`website/src/app/globals.css` and `website/src/components/looks/looks.module.css` (colours).

## Mark

"Facet": a tilted square carved by a circle into a C. One colour, takes the
colour of the text around it. Height 96, width 77.76 (narrower than tall).
Do not outline, rotate, add effects, or recolour outside the palette.

## Colours

| Token | Hex | Use |
| --- | --- | --- |
| Ink (`--bone`) | `#15130F` | Headings, mark on light |
| Ground (`--ground`) | `#FBF9F4` | Page background, mark on dark |
| Sand (`--sand`) | `#5B554B` | Body text, captions |
| Line | `#E4DED2` | Hairlines |
| Panel 2 | `#F3EEE3` | Wells, alt sections |
| Gold (`--gold` / accent) | `#8F5608` | Primary action, tags, italic accent word |
| Fill | `#E9B04B` | Bars and highlights in illustrations |

## Type

- Wordmark and landing page: **Instrument Sans**, weight 600 for the wordmark.
- Accent word in headlines: **Instrument Serif** italic, in Gold.
- Labels and metadata: monospace, uppercase, small.
- Inner pages currently use **Archivo** for body and **Roboto Mono**. The landing
  page uses Instrument Sans and Geist Mono. This is a known inconsistency in the site.

## Files (`logo/`)

| File | Use |
| --- | --- |
| `lockup-ink`, `lockup-paper`, `lockup-gold` (svg, png) | Mark + wordmark, transparent background |
| `lockup-on-light`, `lockup-on-dark` (svg, png) | Same, on a solid ground |
| `mark-ink`, `mark-paper`, `mark-gold`, `mark-black`, `mark-white` (svg, png) | Mark alone |
| `app-icon-light`, `app-icon-dark` (svg, png) | Square icon, rounded corners |
| `tab-icon.svg` | The browser tab icon in use on the site (16px) |

The wordmark is converted to outlines, so the SVGs need no font installed.

## Older sets (not current)

`startup/brand/assets/` (cobalt mark, pixel wordmark, SOVA icon) and
`website/design/` (cobalt, held-block, bud and split-C explorations) are earlier
directions. Kept as records; do not use for new work.
