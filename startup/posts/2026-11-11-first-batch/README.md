# First SOVA post batch

Draft content and visual assets for review, using the existing SOVA owl mark, Instrument Serif, Geist, Roboto Mono, and paper/ink/dusty-red palette.

| Post | Format | Purpose |
| --- | --- | --- |
| 01 — Introducing SOVA | Five-slide portrait carousel | Explain what we are building and invite workflow conversations |
| 02 — Legal-model experiment | Single portrait post | Share a measured result with coverage and development-set limits |
| 03 — TAM assumptions | Single portrait post | Explain the buyer and fee assumptions in the existing market scenario |

Captions, X variants, alt text and source references are in `CAPTIONS.md`. Files in `output/` are the deliverables. Authoring code and temporary rendering data live in `.build/`.

The introduction carousel uses pages 1–5. The two standalone posts use pages 6 and 7 of the editable deck. The carousel PDF contains only the five introduction pages and preserves the rendered appearance. Portrait image exports are 1080 × 1350 pixels.

The current editable deck is `output/sova-first-post-batch-v2.pptx`. Editing it with the intended typography requires Instrument Serif, Geist and Roboto Mono. PNG and PDF exports preserve the reviewed appearance independently of installed fonts.

Suggested order: introduction, legal-model result, TAM assumptions. The cadence is an editorial suggestion, not a scheduled publication.

## Compute policy

This batch uses local document authoring and image export. It does not run models, train, benchmark, launch background services, or deploy infrastructure. Model claims come from saved reports. Model inference, new evaluations, heavy jobs and deployments require the separate approval described by the ask-before-compute skill. No post or outreach message is sent by this workflow.
