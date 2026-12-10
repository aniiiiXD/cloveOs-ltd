# SOVA: first post batch

Drafts for review · 11 November 2026. No posts have been published.

## 01 — Introducing SOVA

Format: five-page portrait carousel. Suggested first publication: founder's LinkedIn account.

### LinkedIn caption

I'm building SOVA for teams with a repeated AI task and a clear idea of what a correct result should look like.

That could be routing a support request, checking a statement against a document, or extracting a small set of fields.

The work starts with examples. We establish how the current system performs and what it costs to get an accepted result. Then we can test whether a different prompt, model, or adaptation helps.

SOVA brings that evaluation and model engineering together, with deployment choices shaped around the workflow.

We'll share the experiments as we go, including the limits and failed attempts.

If you're building a product with a repeated AI task, I'd like to hear which part still needs the most human correction.

### X post

I'm building SOVA around repeated AI tasks: support routing, document decisions, structured outputs.

We start with examples, measure the baseline, then test what improves it.

What part of your product still needs the most human correction?

### Alt text

A five-slide SOVA introduction in warm ivory, smoky ink and muted red. It introduces repeated workflows, example tasks, baseline evaluation, quality and cost criteria, and an invitation to discuss a workflow. The existing owl mark appears alongside the SOVA wordmark. The opening slide uses the existing watercolor dojo illustration.

## 02 — The legal-model experiment

Format: single portrait image plus a technical founder post.

### LinkedIn caption

One result from the SOVA lab: adapting Qwen3-4B with LoRA improved legal-decision accuracy from 60.3% to 86.0% on the same 901 scored ContractNLI development decisions.

There were 1,037 decisions in the full development split. Another 136 exceeded our 4,096-token input limit, so we left them unscored rather than truncating the contracts.

Counting those cases as incorrect, accuracy across the full split moved from 52.4% to 74.7%.

Those are different views of the same experiment, and both matter. A user can still arrive with a document the system cannot handle.

The decisions also share just 61 contracts, so they aren't 1,037 independent documents. This is a development result. It doesn't establish customer performance or calibrated confidence.

When you evaluate a document model, how do you report inputs it cannot score?

### X thread

1/2
Adapted Qwen3-4B with LoRA on ContractNLI.

Accuracy on the same 901 scored dev decisions: 60.3% to 86.0%.

Another 136 decisions exceeded the 4,096-token limit. We kept the contracts intact and reported them as unscored.

2/2
Across all 1,037 dev decisions, counting context skips as incorrect: 52.4% to 74.7%.

These decisions share 61 contracts. This is a development result, with no customer validation or calibration claim.

How do you report cases a model can't score?

### Alt text

SOVA legal-model result. Accuracy on 901 scored ContractNLI development decisions increased from 60.3% before adaptation to 86.0% with LoRA. Of the full 1,037 decisions, 136 exceeded the 4,096-token limit. Full-split accuracy, with skips counted as incorrect, increased from 52.4% to 74.7%. The image identifies Qwen3-4B and the development-only scope.

### Evidence

- `Lab/sova-sys1/reports/sova-legal-lora-20261109-061959-54ad8d/comparison.json`
- `Lab/sova-sys1/reports/sova-legal-base-20261108-200636-8045d4/baseline-summary.json`
- `Lab/sova-sys1/reports/sova-legal-lora-20261109-061959-54ad8d/tuned-summary.json`
- `Lab/sova-sys1/sova_eval/README.md` for the 61-contract development split and dependence between decisions.

The labels distinguish accuracy on scored examples from full-split accuracy. This post makes no frontier-model, architecture, speed or finance-transfer comparison.

## 03 — The assumptions inside our TAM

Format: single portrait image and a founder post about the working business model.

### LinkedIn caption

Our current SOVA market model includes an illustrative $300M scenario.

The calculation is 2,500 eligible companies paying $120,000 a year. Both inputs are hypotheses.

That makes the next work quite specific:

Which companies have a repeated workflow that justifies custom model work?
Who owns the budget?
What would they pay SOVA for each year?
How many accounts actually meet those conditions?

The answer changes with the offering. A model-adaptation project, a recurring task API and an evaluation platform draw from different budgets.

We're working from the buyer and the job to be done. Conversations and paid pilots should help replace assumptions about annual fees with evidence.

For founders selling model adaptation or evaluation work: who usually owns the budget in your deals?

### X post

Our SOVA market model includes an illustrative $300M scenario: 2,500 companies x $120k a year.

Both inputs are hypotheses.

Next: define the buyer, count eligible accounts and test annual fees through real conversations and pilots.

Who owns that budget?

### Alt text

SOVA's illustrative TAM calculation: 2,500 eligible companies multiplied by $120,000 in annual SOVA fees equals a $300 million scenario. The buyer count and annual fee remain unvalidated. The image makes those assumptions explicit.

### Evidence

- `Research/rl-post-training-2026-10-31/README.md`
- `Research/rl-post-training-2026-10-31/index.html`

The original scenario excludes pass-through compute and one-off pilot fees. The post preserves that annual-fee definition and does not present the calculation as a measured market size or forecast.
