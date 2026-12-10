# Native Laya benchmark

This package evaluates the stock English `convaiinnovations/laya` checkpoint
on the same pinned 4,000 FinCalc-NLI test records as the older SOVA finance
transfer diagnostic, and the 2,541 published CSQA2 development records.
No training, prompt search, label tuning, or test-split rewriting takes place.
Native `choice` is used for finance NLI and native `noul` for binary CSQA2.
The public `Agent.predict()` path supplies each decision; this is separate
from Qwen's causal-LM next-token scoring.
Gold labels and finance error metadata remain outside every model request.

The English model has a 512-token context and a 192-token head budget. Exact
native input construction is checked before scoring; truncated state or
question/options are rejected and counted in coverage, not silently accepted.
Reports preserve per-row predictions, probabilities, full coverage, accuracy,
confusions, macro-F1, Brier/ECE and synchronized warm SDK timings. Latency on
the M5 is a separate hardware result from the older A10G benchmark.

CSQA2 uses the original question/assertion as state and one fixed instruction
to answer or judge it using general knowledge. This is one question-only
template, not a claim about the checkpoint's best possible benchmark score.
Both prompts are frozen before scoring; this run does not search for a better
prompt on evaluation labels. Binary multiclass Brier sums both classes and is
twice the yes-only Brier reported by the Qwen question runner.

## Existing environment

Reuse `.venv` (Python3.11, Torch2.15.0, Transformers4.52.4, MPS). Do not reinstall
Torch or upgrade Transformers for this experiment. Install only Laya's core:

```sh
uv pip install --python .venv/bin/python --no-deps -r requirements-laya-core.txt
```

Laya0.4.31 declares Vega and cryptography dependencies. Those support the
separate Vega engine and signed policies, both lazily imported and excluded
from this experiment. Normal resolution would upgrade Transformers through
Vega. This intentionally minimal installation is for the ordinary Agent with
Vega disabled; a full `pip check` may report those omitted extras.

Model revision: `85cc74ddae6109077ebe2853a9b3077fb6606a78`. Download only the
English checkpoint before running; the evaluation runs with HF offline mode:

```python
from huggingface_hub import snapshot_download
snapshot_download(
    repo_id='convaiinnovations/laya',
    revision='85cc74ddae6109077ebe2853a9b3077fb6606a78',
    allow_patterns=['model.safetensors', 'rl_agent_config.json',
                    'encoder/config.json', 'tokenizer/*'],
)
```

From `Lab/sova-sys1`, for the approved local evaluation:

```sh
.venv/bin/python -B -m sova_laya --device mps --datasets fincalc csqa2 --max-seconds 1800 --output reports/laya-m5-20261111
```

The output directory must be new. Three fixed synthetic warmups precede
measurement. The elapsed-time budget is checked between calls and excludes
prior weight download. Incomplete or failed runs are never labeled complete;
JSONL predictions already written remain available for diagnosis. MPS memory
is sampled after calls, so the report does not claim a transient GPU peak.

## Compute policy

The user explicitly requested this local M5 test after reviewing the datasets,
hardware and existing environment. It occupies laptop GPU/CPU; expected runtime
is roughly15–30minutes including setup, with no cloud GPU cost. The worker stops
at completion or its between-call 30minute budget. No cloud instance, endpoint,
training job or background server is created. New experiments or reruns outside
that scope need their own approval. No shared environment dependency is upgraded.
