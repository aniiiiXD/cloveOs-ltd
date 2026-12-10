# Qwen decision-model experiment: recovered facts and tweet draft

The user later clarified that this was not the experiment they meant. Their requested Astra direct-weight-editing experiment is documented in `astra-weight-space-tweet.md`. The facts below concern the separate SOVA decision-head experiment.

Recovered 11 November 2026 from the earlier Finance-1 SageMaker artifacts and CloudWatch logs. This is separate from the later Qwen legal LoRA and Mamba student experiments.

## Architecture

Pretrained Qwen3-4B with custom additive attention masks: bidirectional state/question, option-local candidate attention and an answer marker attending to all real tokens. Candidate position IDs restarted at a shared offset. A fresh two-block, 512-wide, eight-head decision head consumed candidate-ending and answer-marker representations. Training updated the head and LoRA; base parameters stayed frozen. This repurposed the backbone rather than numerically rewriting its pretrained base tensors.

## Recorded outcome

Recipe job sova-recipe-v1-20261106-164824 in us-east-2 completed after 1,964 billable seconds, with 452 training and 28 validation examples.

| Epoch | Train loss | Val correct | Val accuracy | Brier |
| --- | ---: | ---: | ---: | ---: |
| 1 | 1.7693 | 9/28 | 32.14% | 0.74698 |
| 2 | 1.7079 | 7/28 | 25.00% | 0.77615 |
| 3 | 1.4421 | 6/28 | 21.43% | 0.82453 |

Best checkpoint: epoch 1, selected by Brier. Separate stock Qwen control sova-control-20261106-204403 scored 10/28 (35.71%). This tiny validation probe does not establish a statistically decisive architecture comparison or isolate which individual change caused degradation.

## Evidence

- Small recovered source archive: /tmp/sova-original-sm-code.tgz, including modeling/sova1/{backbone,mask,head,lora,train}.py.
- Recovered launcher: /tmp/sova-original-launcher.tgz, containing launcher.py.
- Historical source keys in the existing Finance-1 artifact bucket's code/ prefix were mutable; this archive alone does not establish exact historical execution bytes.
- Outcomes came from read-only inspection of those jobs' algo-1-* streams in /aws/sagemaker/TrainingJobs. No new compute was launched.
- Earlier BF16 box deaths were separate baseline attempts, not this completed Qwen run.

## Tweet draft

> Tried turning Qwen3-4B into a single-pass decision model: new attention masks + decision head + LoRA.
> 
> 452 train / 28 validation cases.
> Stock Qwen: 10/28.
> Our best: 9/28. Final epoch: 6/28.
> 
> Training loss fell. Validation got worse. Next: one change at a time.

260 characters. Draft only; nothing was posted.

