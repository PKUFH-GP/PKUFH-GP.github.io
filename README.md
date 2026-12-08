# COPD Case-Finding Tool / COPD 病例发现工具

[Online calculator / 在线工具](https://pkufh-gp.github.io/)

Version **1.1.1**. Investigational research implementation for prioritising confirmatory spirometry. It does not diagnose COPD or replace clinical judgement. A result below the threshold does not exclude COPD.

## Frozen model and deployment

The calculator uses `assets/xgboost_model.json`, the original seven-predictor, 141-tree XGBoost model fitted using 709 Beijing participants and evaluated in the 304-person Beijing model-selection cohort and the 939-person Dalian external cohort. This revision does not retrain or recalibrate that model.

- Model and implementation versions/checksums: [metadata](assets/model_metadata.json).
- Model SHA-256: `1ab1d2d6712c544fc9d88c624d1fb203f59babf0fdcde81106c4b314d53c1c84`
- Fixed threshold: `0.2140176147222519` (displayed as **21.4%**); values at or above it receive the above-threshold message.
- Input order: `sex, age, sq2, sq3, sq5, ps5, pef`.
- No imputation, scaling, one-hot encoding or additional transformation at deployment. Inputs are converted to float32 for tree comparisons, matching native XGBoost. The exported tree split conditions and leaf values are used directly.
- `assets/xgboost_model-base.json` is a retained historical asset; it is not loaded by the calculator.
- This repository contains deployment code and its verification, not the complete manuscript analysis pipeline.

## Inputs and coding

| Input | Field | Numeric coding / units |
|---|---|---|
| Sex / 性别 | sex | Female 女 = 0; male 男 = 1 |
| Age / 年龄 | age | Years 岁; whole years 40–100 |
| Smoking index / 吸烟指数 | sq2 | Pack-years 包年: <15 = 0; 15–<30 = 1; ≥30 = 2 |
| BMI category / BMI分级 | sq3 | kg/m²: ≥28 = 0; 24.0–27.9 = 1; 18.5–23.9 = 4; <18.5 = 7 |
| Degree of dyspnoea / 气促程度 | sq5 | None 无 = 0; hurrying/climbing a slight hill 快走或爬缓坡 = 2; normal walking on level ground 平地正常行走 = 3 |
| Reduced activity due to breathing problems in the past 12 months / 过去 12 个月因呼吸问题减少活动 | ps5 | Strongly disagree/disagree/unsure 强烈反对/反对/不确定 = 0; agree 同意 = 1; strongly agree 非常同意 = 2 |
| Pre-bronchodilator PEF / 支气管舒张剂前呼气峰流量 | pef | L/min; 60–1200; decimals accepted |

Age and PEF bounds are interface input checks, not a claim that every value within these bounds has been clinically validated. All seven inputs are required. Invalid categories, non-finite numbers and values outside the interface bounds are rejected. Changing an input clears the previous prediction.

## Individual SHAP explanation

The browser computes exact Shapley values by enumerating all 128 subsets of the seven inputs, using the exported training-tree cover (`sum_hessian`) weights. This reproduces native XGBoost's exact, tree-path-dependent `pred_contribs=True, approx_contribs=False` explanations. No separate background dataset is loaded. The reference distribution is represented by the training-tree cover weights.

Contributions use the raw **log-odds** scale, not probability percentage points. The SHAP base value is approximately **−1.3107123**. It is the expected raw model output under this reference, and differs from the learner's initial base score. For each input vector:

`output margin = SHAP base value + sum of seven SHAP contributions`

`predicted probability = 1 / (1 + exp(−output margin))`

The chart displays numeric contributions, a centred log-odds scale, the base value and output margin. Positive and negative bars describe changes to model output, not causal or pathophysiological effects. Values are rounded for display; verification uses unrounded values. Category labels identify their clinical meaning.

## Reproduce deployment verification

The published [test cases](validation/test_cases.json) contain **52 synthetic cases**, including all category values, interface endpoints, decimal PEF, examples near the fixed threshold and numerical engine tests immediately around tree splits. No participant records are included. Numerical engine tests can include fractional ages that the clinical interface deliberately does not accept.

Run with Node.js (no additional packages):

```sh
node validation/verify_calculator.js
```

Native references were generated with Python 3.13, XGBoost 3.1.3, NumPy 2.4.4 and pandas 2.3.0. Synthetic-case generation seed: 20261011. To regenerate these references using the saved model:

```sh
python validation/generate_reference.py
```

Published absolute agreement tolerance is `1e-5` for probability, raw margin, base value and each contribution; additivity tolerance is `1e-10`. Threshold classifications must agree exactly. The calculator itself is deterministic and uses no random seed. See [verification results](validation/verification_report.md) for numerical and interface checks.

## Privacy and security

Prediction and explanation run in the browser. This application does not send entered values or prediction results to a server, use analytics, or persist inputs in cookies/local storage. Only the static page, scripts, model and external Google Fonts are requested. Normal hosting/font requests expose connection metadata to those providers; local prediction does not mean there is no network activity. The published site uses HTTPS. The application has no patient account or server-side patient database.

## 中文说明

本轮保留原始七字段模型、141棵树及21.4%阈值。页面补充研究用途提示、输入检查、低于阈值的临床提醒、SHAP数值/单位/基准值，以及隐私说明。30包年属于最高吸烟组，标签明确为“<15、15–<30、≥30包年”，不更改模型编码。

SHAP解释的是模型如何形成预测，不能解释病因。基准值加七项贡献得到log-odds，再通过上面的公式得到概率。图中的贡献不能直接加到概率百分比上。

本轮仅报告实际完成的计算一致性、双语和页面功能检查。没有正式医务人员可用性研究记录，因此不将功能检查写成正式临床用户研究。完整稿件分析代码的归档发布应另行处理。
