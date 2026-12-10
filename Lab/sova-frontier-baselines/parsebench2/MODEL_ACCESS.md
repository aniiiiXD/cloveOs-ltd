# Fireworks model inventory and architecture notes

**Availability update:** all 19 model IDs now have successful inference evidence (16 new smoke checks plus 3 prior pilot models). See [measured outcomes](AVAILABILITY_RESULTS.md). The original public-metadata notes below document pre-probe uncertainty; the HTML and JSON inventory include the updated evidence.

Checked UTC: 2026-11-14T16:18:15.275509+00:00

Authenticated endpoint: `GET https://api.fireworks.ai/inference/v1/models`. No inference calls were made for this inventory.

- 31 endpoint IDs include 19 /models/ IDs and 12 routing IDs/aliases, not 31 distinct models.
- Listing does not prove inference entitlement, quota, credits, deployment readiness, fine-tuning access or API protocol compatibility.
- Only the three pilot model IDs have successful inference evidence in this report.
- All flags and context values below come from the authenticated listing; parameter specifications come from separately linked primary sources.
- No Claude, Gemini or proprietary GPT frontier ID appeared in this Fireworks listing; GPT-OSS is a separate open-weight family. Other provider credentials were not audited.

## Model IDs

| Model | Published size | Active parameters | Source |
|---|---|---|---|
| MiniMax M3 | 428B | ~23B | [Primary source](https://fireworks.ai/models/fireworks/minimax-m3) |
| GPT-OSS 120B | 117B (model card) | 5.1B | [Primary source](https://huggingface.co/openai/gpt-oss-120b) |
| Nemotron 3 Ultra NVFP4 | ~550B | 55B | [Primary source](https://fireworks.ai/models/fireworks/nemotron-3-ultra-nvfp4) |
| Qwen3 Reranker 8B | 8B | Dense backbone | [Primary source](https://huggingface.co/Qwen/Qwen3-Reranker-8B) |
| Qwen3 Embedding 8B | 8B | Dense backbone | [Primary source](https://huggingface.co/Qwen/Qwen3-Embedding-8B) |
| Kimi K3 | 2.8T | 104B | [Primary source](https://huggingface.co/moonshotai/Kimi-K3) |
| Qwen 3.8 Max | 2.4T LM backbone | 95B LM backbone | [Primary source](https://huggingface.co/Qwen/Qwen3.8-2.4T-A95B) |
| GLM 5.3 | 743B (provider) | Not verified | [Primary source](https://fireworks.ai/models/fireworks/glm-5p3) |
| GLM 5.3 Flash | 320B | 18B | [Primary source](https://fireworks.ai/models/fireworks/glm-5p3-flash) |
| DeepSeek V4.1 Flash | 552B backbone + 196B Engram | 8B prefill / 16B decode | [Primary source](https://huggingface.co/deepseek-ai/DeepSeek-V4.1-Flash) |
| Ember-1 | 2.78T (provider) | Not verified | [Primary source](https://fireworks.ai/models/fireworks/ember-1) |
| Nemotron Lightning 3.5 | 32.9B (provider) | 3B | [Primary source](https://fireworks.ai/models/fireworks/nemotron-lightning-3p5-30b-a3b) |
| Inkling | 975B | 41B | [Primary source](https://fireworks.ai/models/fireworks/inkling) |
| Muse Spark Open | 816B | 42B | [Primary source](https://fireworks.ai/models/fireworks/muse-spark-open) |
| DeepSeek V4.1 Flash 1017 | 552B backbone + 196B Engram | 8B prefill / 16B decode (family) | [Primary source](https://huggingface.co/deepseek-ai/DeepSeek-V4.1-Flash-1017) |
| MiniMax M3.1 Flash | 428B | ~23B | [Primary source](https://fireworks.ai/models/fireworks/minimax-m3p1-flash) |
| Kimi K3.1 Pro | 2.8T | 104B | [Primary source](https://fireworks.ai/models/fireworks/kimi-k3p1-pro) |
| Qwen3.8 2.4T A95B | 2.4T | 95B | [Primary source](https://huggingface.co/Qwen/Qwen3.8-2.4T-A95B) |
| Rune 26B-A4B | 26.5B (provider) | 4B (family label) | [Primary source](https://fireworks.ai/models/fireworks/rune) |

## Endpoint details

### `accounts/fireworks/routers/glm-5p2-fast`

Context: 1048576 tokens. Image flag: False. Chat flag: True. Tools flag: True.

Route or alias; target, parameters and deployment behavior not verified.

### `accounts/fireworks/models/minimax-m3`

Context: 512000 tokens. Image flag: False. Chat flag: True. Tools flag: True.

MoE; MiniMax Sparse Attention. Base family is multimodal, but this Fireworks endpoint reports no image input and a 512,000-token context.

[Primary source](https://fireworks.ai/models/fireworks/minimax-m3)

### `accounts/fireworks/models/gpt-oss-120b`

Context: 131072 tokens. Image flag: False. Chat flag: True. Tools flag: True.

MoE. Fireworks page rounds differently (116B) and currently says serverless not supported, despite this ID appearing in the authenticated listing. Deployment/inference access needs verification.

[Primary source](https://huggingface.co/openai/gpt-oss-120b)

[deployment source](https://fireworks.ai/models/fireworks/gpt-oss-120b)

### `accounts/fireworks/routers/spot-deepseek-v4-flash`

Context: 1048576 tokens. Image flag: False. Chat flag: True. Tools flag: True.

Route or alias; target, parameters and deployment behavior not verified.

### `accounts/fireworks/models/nemotron-3-ultra-nvfp4`

Context: 262144 tokens. Image flag: False. Chat flag: True. Tools flag: True.

Hybrid Mamba-2 / attention / LatentMoE. 550B family name; provider specification says 549B. Public page says on-demand only. Listed does not prove a working serverless deployment.

[Primary source](https://fireworks.ai/models/fireworks/nemotron-3-ultra-nvfp4)

### `accounts/fireworks/models/qwen3-reranker-8b`

Context: 40960 tokens. Image flag: False. Chat flag: True. Tools flag: False.

Dense relevance scoring; 36 layers. Use for query–document relevance, not general chat. Provider labels this EMBEDDING_MODEL; task role follows the official card.

[Primary source](https://huggingface.co/Qwen/Qwen3-Reranker-8B)

### `accounts/fireworks/models/qwen3-embedding-8b`

Context: 40960 tokens. Image flag: False. Chat flag: True. Tools flag: False.

Dense text embedding; 36 layers. Use for retrieval vectors, not document-to-text generation. Provider metadata reports context 40,960; original card specifies 32K.

[Primary source](https://huggingface.co/Qwen/Qwen3-Embedding-8B)

### `accounts/fireworks/models/kimi-k3`

Context: 1048576 tokens. Image flag: True. Chat flag: True. Tools flag: True.

MoE; 69 KDA + 24 gated MLA layers; 93 layers. MoonViT-V2 vision encoder: 401M. Published release uses MXFP4 weights / MXFP8 activations; Fireworks serving precision is not exposed in the listing.

[Primary source](https://huggingface.co/moonshotai/Kimi-K3)

### `accounts/fireworks/routers/kimi-k3-fast`

Context: 1048576 tokens. Image flag: True. Chat flag: True. Tools flag: True.

Route or alias; target, parameters and deployment behavior not verified.

### `accounts/fireworks/routers/kimi-k3-spot`

Context: 1048576 tokens. Image flag: True. Chat flag: True. Tools flag: True.

Route or alias; target, parameters and deployment behavior not verified.

### `accounts/fireworks/models/qwen3p8-max`

Context: not returned tokens. Image flag: True. Chat flag: True. Tools flag: True.

MoE; Gated DeltaNet + gated attention; 92 LM layers. Backbone counts from the official open model card; Max adds vision and managed-service features. Fireworks context length is not returned for this ID. Do not substitute the open checkpoint’s 262,144-token context.

[Primary source](https://huggingface.co/Qwen/Qwen3.8-2.4T-A95B)

[mapping source](https://fireworks.ai/models/fireworks/qwen3p8-max)

### `accounts/fireworks/models/glm-5p3`

Context: 1048576 tokens. Image flag: False. Chat flag: True. Tools flag: True.

MoE; post-trained from GLM 5.2. Count is the Fireworks specification, not a tensor recount. Text-only endpoint. Provider advertises LoRA fine-tuning; account training access has not been tested.

[Primary source](https://fireworks.ai/models/fireworks/glm-5p3)

### `accounts/fireworks/routers/glm-5p3-fast`

Context: 1048576 tokens. Image flag: False. Chat flag: True. Tools flag: True.

Route or alias; target, parameters and deployment behavior not verified.

### `accounts/fireworks/routers/glm-5p3-spot`

Context: 1048576 tokens. Image flag: False. Chat flag: True. Tools flag: True.

Route or alias; target, parameters and deployment behavior not verified.

### `accounts/fireworks/models/glm-5p3-flash`

Context: 1048576 tokens. Image flag: True. Chat flag: True. Tools flag: True.

Multimodal hybrid MoE; mHC. Provider advertises LoRA fine-tuning; no training job or access probe was submitted.

[Primary source](https://fireworks.ai/models/fireworks/glm-5p3-flash)

### `accounts/fireworks/models/deepseek-v4p1-flash`

Context: 1048576 tokens. Image flag: True. Chat flag: True. Tools flag: True.

MoE; causal encoder–decoder; CSA2. Separate backbone and conditional-memory counts; not an all-component total.

[Primary source](https://huggingface.co/deepseek-ai/DeepSeek-V4.1-Flash)

### `accounts/fireworks/routers/deepseek-v4p1-flash-spot`

Context: 1048576 tokens. Image flag: True. Chat flag: True. Tools flag: True.

Route or alias; target, parameters and deployment behavior not verified.

### `accounts/fireworks/models/ember-1`

Context: 1048576 tokens. Image flag: True. Chat flag: True. Tools flag: True.

MoE; based on Kimi K3. Provider describes shorter reasoning; we have not benchmarked that claim. Do not assume Kimi’s exact active count without an Ember specification.

[Primary source](https://fireworks.ai/models/fireworks/ember-1)

### `accounts/fireworks/models/nemotron-lightning-3p5-30b-a3b`

Context: 262144 tokens. Image flag: False. Chat flag: True. Tools flag: True.

Hybrid Mamba–Transformer MoE; MTP. Marketed as 30B-A3B; provider’s specification lists 32.9B. Text only.

[Primary source](https://fireworks.ai/models/fireworks/nemotron-lightning-3p5-30b-a3b)

### `accounts/fireworks/models/inkling`

Context: 1048576 tokens. Image flag: True. Chat flag: True. Tools flag: True.

Multimodal MoE. Public page says on-demand only. Listing is not proof of serverless availability.

[Primary source](https://fireworks.ai/models/fireworks/inkling)

### `accounts/fireworks/models/muse-spark-open`

Context: 1048576 tokens. Image flag: True. Chat flag: False. Tools flag: True.

Sparse MoE; hybrid sliding-window/full attention. Public page advertises serverless and image input, but authenticated metadata has supports_chat=false. Protocol/capability mismatch requires verification before use.

[Primary source](https://fireworks.ai/models/fireworks/muse-spark-open)

### `accounts/fireworks/models/deepseek-v4p1-flash-1017`

Context: 1048576 tokens. Image flag: True. Chat flag: True. Tools flag: True.

MoE; causal encoder–decoder; CSA2; 40 backbone layers. 1017 is documented as a minor update; architecture counts come from the linked V4.1 Flash family card. Backbone and Engram are separate; this is not a complete parameter inventory including vision/drafter components.

[Primary source](https://huggingface.co/deepseek-ai/DeepSeek-V4.1-Flash-1017)

[architecture source](https://huggingface.co/deepseek-ai/DeepSeek-V4.1-Flash)

### `accounts/fireworks/routers/deepseek-v4p1-flash-1017-spot`

Context: 1048576 tokens. Image flag: True. Chat flag: True. Tools flag: True.

Route or alias; target, parameters and deployment behavior not verified.

### `accounts/fireworks/routers/deepseek-v4p1-flash-1017-ultrafast`

Context: 1048576 tokens. Image flag: True. Chat flag: True. Tools flag: True.

Route or alias; target, parameters and deployment behavior not verified.

### `accounts/fireworks/models/minimax-m3p1-flash`

Context: 1048576 tokens. Image flag: True. Chat flag: True. Tools flag: True.

Multimodal MoE. Images and tools listed; not tested in our pilot.

[Primary source](https://fireworks.ai/models/fireworks/minimax-m3p1-flash)

### `accounts/fireworks/routers/rune`

Context: 262144 tokens. Image flag: False. Chat flag: False. Tools flag: False.

Route or alias; target, parameters and deployment behavior not verified.

### `accounts/fireworks/models/kimi-k3p1-pro`

Context: 1048576 tokens. Image flag: True. Chat flag: False. Tools flag: True.

MoE; 93 layers; post-trained from K3. Public page advertises serverless and LoRA fine-tuning, but authenticated metadata has supports_chat=false. Not tested; verify protocol and training access.

[Primary source](https://fireworks.ai/models/fireworks/kimi-k3p1-pro)

### `auto`

Context: not returned tokens. Image flag: True. Chat flag: True. Tools flag: True.

Route or alias; target, parameters and deployment behavior not verified.

### `firerouter/auto`

Context: not returned tokens. Image flag: True. Chat flag: True. Tools flag: True.

Route or alias; target, parameters and deployment behavior not verified.

### `accounts/fireworks/models/qwen3p8-2p4t-a95b`

Context: 262144 tokens. Image flag: False. Chat flag: True. Tools flag: True.

MoE; Gated DeltaNet + gated attention. Open text checkpoint, separate ID from the vision-capable managed Max endpoint.

[Primary source](https://huggingface.co/Qwen/Qwen3.8-2.4T-A95B)

### `accounts/fireworks/models/rune`

Context: 262144 tokens. Image flag: False. Chat flag: False. Tools flag: False.

System One decision MoE; non-generative. Typed decisions and probabilities, not text generation or image parsing. Provider describes up to 256 questions per document in one pass. No account inference or latency test has been run.

[Primary source](https://fireworks.ai/models/fireworks/rune)

