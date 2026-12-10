# Clove OS

Clove OS builds and evaluates specialist AI models for deployment on
infrastructure you control. Start with a real workflow, measure a baseline on
representative cases, and adapt an open-weight model against those evaluations.

The product includes an OpenAI-compatible inference API, a model catalog, a
finance workflow demo, and a developer portal for keys and usage.

## Repository

| Directory | Contents |
| --- | --- |
| [website](website/README.md) | Landing page, demo, API routes, docs, and developer portal |
| [backend](backend/README.md) | Training and serving infrastructure for AWS, Bedrock, and vLLM |
| [Lab](Lab/README.md) | Model adaptation, evaluation, and collected experiment results |
| [Research](Research/README.md) | Dated market, business and idea notes |
| [startup](startup/README.md) | Planning, brand, content, video and distribution records |
| [physical](physical/README.md) | Study notes on physical-AI model architectures; nothing has been run |

## Start here

- Read the [inference API guide](website/docs/inference.md) for the endpoint,
  model IDs, API key format and provider configuration.
- Read the [legal adaptation report](Lab/sova-sys1/reports/legal-lora-current-run.md)
  for the ContractNLI development comparison and its coverage limits.
- Open the [finance demo guide](website/docs/demo.md) for the recorded example,
  its source data, and the measurements it reports. It describes the October
  2026 release.

## Naming

The product is Clove OS. It was called Sova (SOVA) until November 2026, and
two kinds of things still carry that name:

- **Live identifiers**, which must match the code and cloud accounts: model IDs
  such as `sova-finance`, the `sk-sova-` key prefix, `SOVA_*` environment
  variables, the `sova-native` Vercel project, AWS role and bucket names, and
  the `Lab/sova-*` packages.
- **Dated documents** in `Lab`, `Research` and `startup`, which are records of
  work done under that name and are left as written.

New product copy uses `Clove OS`.

## Where things are recorded

Versioned source, documentation, and research artifacts live in
[aniiiiXD/cloveOs-ltd](https://github.com/aniiiiXD/cloveOs-ltd). The
[website README](website/README.md) documents the Vercel projects and compute approval
process.
