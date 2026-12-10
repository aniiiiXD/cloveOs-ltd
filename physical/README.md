# Physical AI internals lab

Research checked: 2026-11-03. Initial scope is understanding architectures and choosing reproducible experiments. No dependencies, checkpoints, training, or inference have been launched.

Related research: [Aktoria Robotics — teleoperation, data infrastructure, business mechanics, and lessons for this lab](aktoria-research.md).

These are model families, not three interchangeable checkpoints. Study versions below are selected for inspectable internals, not as a claim that they are the latest releases.

| Question | Genie — original published architecture | JEPA — V-JEPA 2 / 2-AC | Cosmos — Predict2.5 |
| --- | --- | --- | --- |
| What does it learn? | How an environment changes under learned latent actions. | Predictive visual representations; 2-AC adds action-conditioned dynamics. | Conditional distributions of future videos. |
| Main components | Video tokenizer, latent-action model, spatiotemporal dynamics transformer, video decoder. | Video encoder, predictor, EMA target encoder; a separate action-conditioned predictor for 2-AC. | Video tokenizer, text conditioning, flow-based video generator, decoder. |
| Training signal | Token reconstruction; latent actions inferred from video; next-frame token cross-entropy. | Match target features using L1 loss, with stop-gradient and EMA targets. | Flow-based generation; the release also documents post-training with reinforcement learning. |
| What comes out? | Generated frames that can be stepped through using latent actions. | Feature vectors; 2-AC predicts future features for planning, not rendered video. | Generated video conditioned on text, an image, or video context. |
| First learning exercise — proposed | Build a tiny tokenizer/action/dynamics pipeline on a simple environment. | Trace one clip through masking, encoding, prediction, and loss; inspect tensor shapes. | Trace conditioning and latent sampling into a decoded short clip. |

Architecture sources: [Genie paper](https://arxiv.org/html/2402.15391v1), [V-JEPA 2 paper](https://arxiv.org/html/2506.09985v1), [Cosmos-Predict2.5 report](https://research.nvidia.com/labs/cosmos-lab/cosmos-predict2.5/).

## What we can run

- **JEPA:** official code and checkpoints are available. The repository includes V-JEPA 2.1, including an 80M-parameter ViT-B checkpoint useful as a first feature-extraction candidate. Its dense prediction objective differs from V-JEPA 2, so keep their training recipes separate. [Official repository](https://github.com/facebookresearch/vjepa2)
- **Cosmos:** Predict2.5 has official 2B/14B inference paths. Start by assessing the 2B variant. The documented environment is Linux x86-64 with an NVIDIA Ampere-or-newer GPU; VRAM must be checked for the exact configuration before selecting hardware. [Inference](https://github.com/nvidia-cosmos/cosmos-predict2.5/blob/main/docs/inference.md), [setup](https://github.com/nvidia-cosmos/cosmos-predict2.5/blob/main/docs/setup.md)
- **Genie:** the current official page describes Genie 4 as a trusted-tester research preview. I did not find an official downloadable checkpoint there. Treat a local Genie-style educational implementation as a reproduction, not Google's released model. Do not assume the original paper describes later Genie internals. [Official access description](https://deepmind.google/models/genie/)

## Learning sequence

1. JEPA: understand representations, masks, target networks, gradient flow, and collapse prevention.
2. Cosmos: understand visual compression, conditioning, flow matching, sampling, and rollout failure.
3. Genie-style reproduction: understand how latent actions become controllable frame predictions.

For each experiment, record: input shape, each intermediate shape, what is predicted, the loss, which parameters receive gradients, sampling procedure, and failure cases. Use short controlled motion clips. Compare whether the predicted action outcome is correct; attractive video alone is insufficient evidence.

## Compute policy

Before a model run, choose the checkpoint and hardware and present the exact command, expected duration, estimated cost, and artifacts for per-run approval. Prefer cloud NVIDIA GPUs for heavy workloads; do not silently start laptop training or paid inference. Tear down dedicated cloud resources after approved work. No nested Git repositories: keep this lab under the existing Clove OS repository.
