# Frozen reference benchmarks v1

Prepared data only; no models were trained or evaluated. See manifest.json for pinned sources, SHA256, exact counts, split checks, licensing caveats and scoring definitions.

- QuALITY: all official train and dev preserved; dev-100 has one question from each of100distinct devarticles, seed19. This is an independent frozen slice, not the vendor's unpublished exact item set.
- HellaSwag: official validation only, with all rows and a seed19sample of1000; continuation likelihood scoring rather than lettergeneration.
- selection.json freezes sampleIDs. raw/protocol stores pinned source reference; it was not executed.
- Official test files were not read. Licensing is documented rather than assumed; review manifest before redistribution.
