# Frozen Qwen grid probe

This initial idea test asks whether frozen Qwen 3.5 0.8B text features support a four-action linear head, and whether replay protects old scenario accuracy during an update. It is a synthetic, single-decision teacher-imitation probe, not an RL agent, a closed-loop driving evaluation, or evidence of road safety. An interpretable rule supplies labels; its thresholds are assumptions. A matched linear head on raw numeric features is a control.

Stage A blocks the right lane; stage B blocks the left lane. A stable hash partitions the underlying traffic states into disjoint train and test groups even when states occur in both stages. Both adaptation variants start from the same A-trained checkpoint and use the same training step and batch budget. New-only sees B; replay samples a 50/50 concatenation of A and B. Metrics include old and new held-out accuracy, per-class recall, and label counts. A single synthetic split cannot establish generalization; class imbalance and rule-label agreement matter. A future HighwayEnv run is separate.

Outputs: `results.json` and four action-head state dictionaries; Qwen is frozen and not included in the outputs. Samples are generated deterministically. The backbone revision is pinned.

## Compute policy

Run only after approval of the exact command and cost estimate. The prepared job uses one SageMaker `ml.g5.2xlarge` in Ohio, with a 1,200-second job runtime cap; SageMaker terminates the job instance after completion. No laptop model compute is required. Each retry needs separate approval. Retain outputs in the configured S3 bucket.
