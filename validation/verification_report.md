# Calculator verification report

Original verification: version 1.1.0, 11 October 2026. Deployment code: `app.js`; original frozen model: `assets/xgboost_model.json`.

## Interface version 1.1.1 — 8 December 2026

The 52 published synthetic cases matched the native references within the original tolerances, with no threshold classification discrepancies. The 28 cases intended for form entry were also checked through the form in Chromium. The fitted model, numerical prediction and SHAP functions, and full-precision threshold are identical to the preceding implementation.

Checks covered English and Chinese results, widths from 320 to 1280 px, retention of inputs on language switching, clearing of stale results, invalid inputs and reset. Two near-threshold examples both displayed 21.4%, with different classifications according to their unrounded values. The form stays disabled if the script or model is unavailable. Native form submission is blocked by the page policy. Only synthetic examples were used for these interface checks.

## Numerical agreement with native XGBoost

| Check | Published synthetic cases | Private local cohort check |
|---|---:|---:|
| Cases | 52 | 1952 (709 + 304 + 939) |
| Maximum absolute probability difference | 1.2e-07 | 1.67e-07 |
| Maximum absolute raw-margin difference | 6.11e-07 | 1.92e-06 |
| Maximum absolute individual SHAP difference | 3.29e-07 | 8.67e-07 |
| Threshold classification disagreements | 0 | 0 |
| Maximum additivity error | 6.66e-16 | 1.33e-15 |

The reference is native XGBoost 3.1.3 with the saved 141-tree model. Probability/raw-margin/SHAP tolerance was 1e-5; additivity tolerance was 1e-10. Small differences reflect numerical precision. The model JSON and clinical threshold were not changed. The browser engine now explicitly converts inputs to float32 before split comparisons, matching native input handling even for values very close to a split.

All 52 published cases are synthetic. The 1,952 participant records were checked locally and are not published. Only aggregate agreement results are included here. These tests verify deployment consistency, not clinical accuracy or prospective clinical safety.

## Actual browser checks

Browser: WebKit, desktop default width 1280 px and mobile viewport 390 × 844 px. The following checks were performed on the revised local page:

- English synthetic screenshot example: probability 84.8%, threshold 21.4%, seven labelled numeric contributions, base value −1.311 and output margin 1.720.
- Switching to Chinese preserved input values, probability and threshold while translating result labels and instructions.
- A synthetic case with native probability 0.2137156 showed the below-threshold status and retained the instruction to consider spirometry when clinically suspected. Classification uses the unrounded probability and threshold, although percentages display one decimal place.
- Age 39 was rejected; the old probability and SHAP chart were cleared.
- Reset cleared form and results; an empty submission produced a required-input message.
- PEF 245.5 was accepted and matched the synthetic native reference.
- Chinese mobile results, contribution scale and warnings remained readable; document width and viewport width were both 390 px, without horizontal overflow.
- Automated checks additionally rejected invalid category codes, age >100 or fractional age, PEF outside 60–1200, and non-finite input values; permitted endpoint values were accepted.

No formal clinician usability questionnaire or interview study is available. These are functional and layout checks, not a formal clinical usability study. Privacy/security statements describe the implemented static, browser-local processing and HTTPS hosting.
