# Laya HighwayEnv smoke test

This is a zero-shot controller, not a trained driving policy. It summarizes the eight nearest simulator vehicles as text and asks the cached Laya model to choose an available discrete action. Each decision, simulator outcome, and one PNG frame per step are saved to the output directory. Rendering uses the dummy SDL driver. One seed and ten steps are an integration check, not a performance evaluation.

Dependencies live in `deps/`; Laya, PyTorch, and scientific dependencies come from the existing `sova-sys1` environment. The model is loaded from its existing local Hugging Face cache. No model download is intended.

## Compute policy

The smoke test runs on the user's Mac and uses its Apple GPU for inference. Obtain approval of the exact command and estimated duration before each run. Training and longer evaluations require a separate approved compute plan; any temporary cloud instance must be torn down when finished.
