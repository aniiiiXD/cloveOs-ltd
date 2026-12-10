# Fireworks all-model availability results

Completed: 2026-11-14T17:44:05.928120+00:00 (UTC).

**All 16 new requests succeeded and passed their synthetic-fixture checks.** Combined with the three existing ParseBench entrants, all 19 listed model IDs now have successful inference evidence. No alternate router IDs were tested.

**This is an availability/sanity pass, not a quality benchmark.** One fixture cannot establish general accuracy, calibration, a reliable latency distribution, production readiness or training access.

Known new token-cost estimate: **$0.00791655**. This excludes two requests with unverified prices (Inkling and standalone Qwen3.8 2.4T-A95B). Both returned usage, which is saved. Cached input was conservatively priced as fresh input. The $0.5079 application guard total includes two $0.25 reservations and is not a bill.

| Model | Task | Fixture | End-to-end | Server time header | Known token estimate |
|---|---|---|---:|---:|---:|
| minimax-m3 | text | Passed | 1251 ms | 523 ms | $0.00015450 |
| gpt-oss-120b | text | Passed | 1518 ms | 909 ms | $0.00006060 |
| qwen3-reranker-8b | rerank | Passed | 562 ms | 90 ms | $0.00006200 |
| nemotron-3-ultra-nvfp4 | text | Passed | 1187 ms | 585 ms | $0.00035280 |
| qwen3-embedding-8b | embedding | Passed | 1432 ms | 238 ms | $0.00000760 |
| glm-5p3 | text | Passed | 1274 ms | 711 ms | $0.00044160 |
| deepseek-v4p1-flash | vision | Passed | 1302 ms | 550 ms | $0.00016740 |
| glm-5p3-flash | vision | Passed | 1917 ms | 1278 ms | $0.00008635 |
| nemotron-lightning-3p5-30b-a3b | text | Passed | 1227 ms | 613 ms | $0.00008280 |
| ember-1 | vision | Passed | 1674 ms | 1236 ms | $0.00233700 |
| inkling | vision | Passed | 1948 ms | 703 ms | Price unverified |
| muse-spark-open | vision | Passed | 2542 ms | 1742 ms | $0.00282100 |
| minimax-m3p1-flash | vision | Passed | 1944 ms | 437 ms | $0.00008415 |
| kimi-k3p1-pro | vision | Passed | 1785 ms | 1377 ms | $0.00124800 |
| rune | decision | Passed | 544 ms | 23 ms | $0.00001075 |
| qwen3p8-2p4t-a95b | text | Passed | 1069 ms | 792 ms | Price unverified |

The three original pilot model IDs were reused without new requests: Kimi K3, Qwen 3.8 Max, DeepSeek V4.1 Flash 1017. Their original ParseBench quality scores remain unchanged.

Rune used the documented `/systemone` endpoint; its multiple-choice and yes/no questions shared one request. It returned zero output tokens. A 23 ms server-time header and 544 ms end-to-end duration describe this one tiny call only.

The seven additional vision-capable endpoints all accepted the synthetic image: GLM 5.3 Flash, DeepSeek V4.1 Flash, Ember-1, Inkling, Muse Spark Open, MiniMax M3.1 Flash and Kimi K3.1 Pro. They have not yet been run on the frozen 39-page ParseBench quality sample.

Kimi K3.1 Pro and Muse Spark Open accepted `/chat/completions` despite false chat flags in the listing. GPT-OSS 120B, Nemotron Ultra and Inkling also returned successful direct inference responses despite conflicting public deployment metadata. No dedicated deployment or AWS instance was created.

**Response naming caveat:** the request to `accounts/fireworks/models/qwen3p8-2p4t-a95b` returned `model: "Qwen 3.8 Max"`. The requested ID worked, but this is not proof of distinct served weights. Preserve the name difference rather than assuming these endpoints are independent checkpoints.

[Verified availability summary](availability-summary.json) · [All-model HTML report](results.html#access-title) · [Original access report](output/access-probe-20261114-174354-192903/results.html)

Sources for request shapes and token rates: [Fireworks pricing](https://docs.fireworks.ai/serverless/pricing.md), [retrieval APIs](https://docs.fireworks.ai/guides/querying-embeddings-models), [System One API](https://docs.fireworks.ai/api-reference/post-systemone.md).
