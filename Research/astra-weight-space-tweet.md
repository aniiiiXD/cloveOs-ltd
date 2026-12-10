# Astra direct weight-editing experiment: corrected tweet draft

This is the Nov3–4 experiment the user meant, separate from the SOVA Qwen3-4B decision-head experiment.

Source project: /Users/anixd/Documents/self/weight-space-experiment.

Primary evidence:

- reports/project-summary-20261104/REPORT.md
- overnight/editor_prompt.md
- overnight/astra-search-interruption.json
- overnight/astra-retry-20261104/retry.json

Target: Qwen/Qwen3.5-0.8B, revision2fc06364715b967f1860aea9cf38778875588b17. Astra was given a constrained NumPy interface to inspect/propose edits to existing decoder tensors, with no gradients or architecture conversion.

The recorded Astra search had five successful turns and one forward action, then a provider prompt rejection at turn6. weight_edit_tested=false, validation_opened=false, empty patch. The unchanged-request retry was also rejected. This is an incomplete Astra search, not evidence that an Astra-authored weight edit degraded model quality.

Separate assistant-designed sparse MLP edits were tested later. Those results must not be attributed to Astra. The completed comparison scored596/976 versus595/976 original across244 unique OpenBookQA questions with four rotations, providing no convincing gain. A later development-only candidate scored1/9 versus0/9, but independent confirmation and validation were not completed.

## Draft

> I tried using Astra as an optimizer for Qwen3.5-0.8B: inspect weights, edit tensors in NumPy, test, repeat. No gradients.
> 
> The search stopped on a provider rejection before any patch was tested.
> 
> The experiment is still incomplete. Sharing the attempt anyway.

259 characters. Draft only; nothing posted.

