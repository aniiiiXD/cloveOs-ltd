# Vega versus the Qwen grid probe

Run the Vega 0.20.0 continual learner against the same synthetic traffic text, teacher labels, and train/test partitions as `../qwen-probe/probe.py`. Record the model's initial decisions and its decisions after stage A and stage B feedback. Record readout type, learner version, abstentions, held batches and coverage so a failed or held update is not mistaken for learning. Compare against the already-saved Qwen results, but do not describe these as identical training methods or equal compute budgets. Vega can retain previous feedback internally. One split with a few dozen held-out examples is exploratory, is not a closed-loop driving test, and cannot establish generalization.

The `vegaml-learn` package is under the PolyForm Noncommercial 1.0.0 license; commercial use requires separate terms. See its upstream license.

## Compute policy

Run only following approval of the exact command, machine, duration, and cost. The prepared SageMaker job uses one `ml.g5.2xlarge` GPU with a 1,800-second runtime cap and shuts down when complete. Each retry requires its own approval. Keep artifacts in the configured S3 bucket.
