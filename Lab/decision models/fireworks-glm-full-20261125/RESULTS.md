# Fireworks GLM 5.3 Flash: full ContractNLI

Fireworks `accounts/fireworks/models/glm-5p3-flash` scored all 607 contracts and 10,319 decisions using the original full-contract, 17-statement GLM prompt, temperature 0, low reasoning effort, JSON responses, 8 concurrent requests. All contracts returned 17 valid labels; no failed contracts. All prediction IDs and gold labels match the prior Rune and Vega full runs.

| Split | GLM Fireworks | Rune Fireworks | Vega gold-feedback |
|---|---:|---:|---:|
| All, 10,319 | 8,458 (81.97%) | 8,368 (81.09%) | 6,721 (65.13%) |
| Train, 7,191 | 5,866 (81.57%) | 5,883 (81.81%) | 4,847 (67.40%) |
| Dev, 1,037 | 865 (83.41%) | 812 (78.30%) | 613 (59.11%) |
| Test, 2,091 | 1,727 (82.59%) | 1,673 (80.01%) | 1,261 (60.31%) |

Test recall by class: entailment GLM 883/968 (91.22%), Rune 920/968 (95.04%), Vega 659/968 (68.08%); contradiction GLM 107/220 (48.64%), Rune 158/220 (71.82%), Vega 51/220 (23.18%); not-mentioned GLM 737/903 (81.62%), Rune 595/903 (65.89%), Vega 551/903 (61.02%). On test, GLM and Rune were both right on 1,544 decisions, GLM alone right on 183, Rune alone right on 129, and both wrong on 235. This is one test set; public-benchmark training exposure is unknown. Vega was trained on 100 of the training contracts and its scores count the top choice even when the engine abstained. Different inference methods and providers mean this is a system comparison, not an isolated architecture comparison.

On the 100 training contracts previously evaluated using Hyde, GLM via Fireworks scored 1,382/1,700 (81.29%) versus the saved Hyde run's 1,363/1,700 (80.18%). Both used the same prompt and low reasoning effort; provider configurations may differ.

Run time was 198.5 seconds with eight parallel requests. API usage: 1,548,170 prompt tokens, 140,922 completion tokens. Estimated cost at Fireworks' listed serverless rates of $0.15/M uncached input and $0.50/M output: $0.303 if all prompt tokens were billed uncached. Actual billing may differ. https://fireworks.ai/models/fireworks/glm-5p3-flash

See `documents.jsonl` for each response and usage, `metrics.json` for the split/class scores.
