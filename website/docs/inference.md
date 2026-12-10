# Clove OS inference API

Operator reference for the gateway in `src/lib/inference.ts`. It was rewritten
on 10 December 2026 from the code; nothing here was re-tested against a live
deployment. The customer-facing version of this material is the in-app docs at
`/docs` (`src/app/docs/`).

Base URL: `https://sova-native.vercel.app/api/v1` (the `sova-native` Vercel
project; see the [website README](../README.md)).

Which provider is live is set by `SOVA_INFERENCE_PROVIDER` in that project's
Vercel environment. This file does not record the current value; check it
there before describing production behavior to anyone.

## Naming

Clove OS is the product name. The identifiers below still use the earlier
`sova` name and are live: model IDs (`sova-finance`), key prefix (`sk-sova-`),
environment variables (`SOVA_*`) and the `sova-native` project. Do not rename
them in docs unless the code changes first.

## Models

The catalog lives in `src/lib/model-catalog.ts`. All four IDs run on the same
Qwen3-4B base model. The three presets differ only by a system prompt that the
gateway adds server-side.

| Model ID | Label | What it is |
| --- | --- | --- |
| `sova-finance` | Financial analysis | Qwen3-4B with a finance system prompt |
| `sova-code` | Engineering | Qwen3-4B with a software-engineering system prompt |
| `sova-reason` | Maths and logic | Qwen3-4B with a step-by-step reasoning system prompt |
| `qwen3-4b` | General purpose | The base model with no preset |

A preset's system prompt is inserted ahead of any system message the caller
sends, and it does not count against the caller's 16,000-byte text limit. Any
other `model` value is rejected with 400.

## API keys

Auth lives in `src/lib/api-auth.ts`. Callers send `Authorization: Bearer <key>`
on every request.

- **Per-caller keys** are `sk-sova-` followed by 48 lowercase hex characters.
  Mint one with `python3 backend/ops/keys.py mint --label <name>`. The
  plaintext is shown once. Only its SHA-256 fingerprint is stored, in the
  comma-separated `SOVA_API_KEY_HASHES` variable.
- **Legacy shared key**: `SOVA_API_KEY` (at least 32 characters) still
  authenticates alongside the per-caller keys.
- **Key ID**: the first 8 hex characters of the fingerprint. It labels usage
  lines and portal records and is safe to share.

The portal (`/portal/keys`) also generates `sk-sova-` keys and stores their
fingerprints in its own `portal_keys` table. The gateway's `authenticate`
function reads only the two environment variables above, so a portal-generated
key is accepted by the API only once its fingerprint is also in
`SOVA_API_KEY_HASHES`.

## Endpoints

- `GET /models` returns the four catalog IDs for an authenticated caller. With
  the `vllm` provider it instead proxies the vLLM server's own model list, with
  a 10-second timeout. It is not a GPU readiness probe.
- `POST /chat/completions` is authenticated text chat.

```sh
curl https://sova-native.vercel.app/api/v1/chat/completions \
  -H "Authorization: Bearer $SOVA_API_KEY" \
  -H 'Content-Type: application/json' \
  --data '{"model":"sova-finance","messages":[{"role":"user","content":"Revenue rose from 120 to 150. What is the percentage increase?"}],"max_tokens":512}'
```

Supported fields: `model`, `messages`, `stream`,
`stream_options.include_usage`, `max_tokens`, `temperature`, `top_p`, `stop`,
`seed`, `n=1`. Messages accept only `role` (`system`, `user`, `assistant`) and
string `content`. Unknown fields are rejected. Tools, images, the Responses API
and arbitrary model routing are not implemented.

## Limits

| Limit | Value |
| --- | --- |
| Request body | 128 KiB |
| Messages | 1 to 64 |
| Message text | 16,000 UTF-8 bytes in total (a byte limit, not a token count) |
| `max_tokens` | 1 to 4,096, default 1,024 |
| `temperature` | 0 to 2 |
| `top_p` | 0 to 1 |
| `stop` | A string, or 1 to 4 strings of at most 256 characters |
| Request deadline | 240 seconds, then 504; the route allows 300 seconds on Vercel |
| Concurrency | 4 active requests per process; not a global or per-key rate limit |

## Providers

`SOVA_INFERENCE_PROVIDER` selects one backend. `SOVA_INFERENCE_ENABLED` must be
exactly `true`, and the provider's variables must pass the checks in
`src/lib/serving-config.ts`, or every chat request returns 503.

| Provider | Variables | Streaming | Notes |
| --- | --- | --- | --- |
| `fireworks` (default) | `FIREWORKS_API_KEY`, `FIREWORKS_DEPLOYMENT` (`accounts/<account>/deployments/<id>`) | Yes | The request is forwarded with `model` replaced by the deployment name |
| `bedrock` | `AWS_REGION`, `BEDROCK_MODEL_ARN` (its region must match `AWS_REGION`), optional `AWS_ROLE_ARN` | Yes | Invokes one imported model; AWS EventStream chunks are converted to SSE |
| `sagemaker` | `AWS_REGION`, `SAGEMAKER_ENDPOINT` | Yes | Response bytes are passed through unchanged |
| `vllm` | `SOVA_VLLM_BASE_URL`, optional `SOVA_VLLM_API_KEY`, `SOVA_VLLM_MODEL` (default `qwen3-4b`), `SOVA_VLLM_THINKING` | No | `stream=true` returns 400; thinking is off unless `SOVA_VLLM_THINKING=1` |

With `AWS_ROLE_ARN` set, Bedrock uses Vercel OIDC federation for short-lived
credentials. Without it, Bedrock and SageMaker use the standard AWS SDK
credential chain (`AWS_PROFILE` locally; never set that in Vercel). Keep every
variable server-only: no `NEXT_PUBLIC_` prefix.

The vLLM serving stack is described in
[backend/PROD_SERVING.md](../../backend/PROD_SERVING.md).

## Responses

- Non-streaming responses are OpenAI `chat.completion` JSON. The gateway
  rewrites `model` to the catalog ID the caller asked for.
- Streamed chunks are forwarded as the provider adapter emits them, so their
  `model` field is the provider's name, not the catalog ID. The Bedrock adapter
  labels chunks `qwen3-4b`.
- Every response carries `X-Request-Id` and `Cache-Control: no-store`.
- No reasoning mode is overridden, except that the vLLM adapter disables
  thinking by default.
- The gateway performs no automatic retries.

## Errors

| Status | Meaning |
| --- | --- |
| 400, 413, 415 | Invalid input, body over 128 KiB, or wrong content type |
| 401 | Missing or unknown key |
| 422 | The provider rejected the request (usually message length or token limits) |
| 429 | More than four active requests in this process, or provider capacity |
| 502 | Other provider failure or an invalid provider response |
| 503 | Inference disabled or not configured, or the model is starting |
| 504 | The 240-second deadline passed |

Provider error bodies are never forwarded. Once a streaming response starts,
a disconnect or timeout ends the stream instead of changing its status, so
callers must treat a missing `[DONE]` as incomplete. Client cancellation aborts
the provider request, though GPU time already used stays billable.

## Usage and logs

Each request writes one `inference` log line (request ID, status, total
duration, time to first response byte) and one usage line (`ts`, `key_id`,
`model`, `prompt_tokens`, `completion_tokens`, `latency_ms`, `backend`). The
Vercel log drain is the ledger; `backend/ops/margin.py` reads it. The same
figures go to the portal store per key. Logs contain neither prompts nor
credentials.

**Streaming is not token-metered.** Token counts are read from the usage block
of a non-streaming response. A streamed request records zero prompt and
completion tokens, so use non-streaming requests where token accounting
matters.

First byte is not necessarily the first answer token, especially when a model
emits reasoning first.

## Tests

`npm run test:inference` runs `tests/inference.test.mjs` (21 tests) against
in-memory transports and does not call a cloud model. They cover preset
injection, authentication, input limits, provider routing, JSON and SSE,
cancellation, timeouts, sanitized provider errors and Bedrock cold starts.
There are no vLLM-specific tests in that file. Local test runs fall under the
compute policy in the [website README](../README.md).

## Compute policy

Follow the policy in the [website README](../README.md): show the exact
command, machine, estimated duration and cost, and output, and get approval
before any paid run. Do not launch a dedicated GPU endpoint under an approval
that was given for a different backend.

## History: Fin-o1-14B on Bedrock (October 2026)

The first release served a single model, `fin-o1-14b` (`TheFinAI/Fin-o1-14B`,
revision `bd4b97b8e5f6954c2c6d92da75b6ba4cb948b56d`), through Bedrock Custom
Model Import in `us-east-1`, with the shared `SOVA_API_KEY`. The catalog above
replaced that model ID. Whether the import still exists in AWS has not been
checked.

Recorded at the time:

- Imported model ARN `arn:aws:bedrock:us-east-1:169970912263:imported-model/agzp8jpcfo1b`,
  invoked through the `SovaBedrockInvoke` role using Vercel OIDC.
- Release `https://sova-native-muqqdz0bm-aniiiixds-projects.vercel.app`,
  deployment `dpl_fkZCX8HC4Ksxn4FBpn9xBFNXfccv`. Authenticated JSON and SSE
  requests returned HTTP 200 and the correct answer (25%) to one arithmetic
  question.
- The last production smoke request generated 309 tokens in 4.978 seconds
  including network overhead. These were integration checks, not benchmarks of
  accuracy or speed.
- The Bedrock import emitted no `usage` chunk when streaming, even with
  `stream_options.include_usage=true`.
- Bedrock scaled idle compute to zero after five minutes, so cold starts could
  return 503. Active inference was billed in five-minute windows plus monthly
  model storage.

The [finance demo guide](demo.md) and
[backend/bedrock/README.md](../../backend/bedrock/README.md) describe that
release in more detail.
