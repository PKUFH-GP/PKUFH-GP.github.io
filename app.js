const FEATURE_ORDER = ["sex", "age", "sq2", "sq3", "sq5", "ps5", "pef"];
const THRESHOLD = 0.2140176147222519;
const WEB_VERSION = "1.1.1";
const INPUT_DOMAINS = {
  sex: [0, 1], sq2: [0, 1, 2], sq3: [0, 1, 4, 7],
  sq5: [0, 2, 3], ps5: [0, 1, 2],
};

const I18N = {
  en: {
    pageTitle: "COPD Case-Finding Tool",
    pageDescription:
      "COPD case-finding tool to estimate risk and support decisions about confirmatory spirometry.",
    tagText: "COPD CASE-FINDING TOOL · INVESTIGATIONAL",
    heroTitle: "COPD Case-Finding Tool",
    heroDesc:
      "For adults aged 40 years or older attending primary care. Use the model at initial assessment to prioritise confirmatory spirometry.",
    formTitle: "Patient Inputs",
    labelSex: "Sex",
    labelAge: "Age, years",
    labelSq2: "Smoking index, pack-years",
    labelSq3: "BMI category",
    labelSq5: "Degree of dyspnoea",
    labelPs5: "In the past 12 months, I have done less than I used to because of my breathing problems.",
    labelPef: "Pre-bronchodilator PEF, L/min",
    pefHint: "Enter the highest acceptable reading from repeat measurements.",
    selectPlaceholder: "Please select",
    agePlaceholder: "e.g. 68",
    pefPlaceholder: "e.g. 320",
    predictBtn: "Predict",
    resetBtn: "Reset",
    resultTitle: "COPD probability estimate",
    meterLabel: "Estimated COPD probability",
    riskProbaLabel: "Predicted probability",
    riskClassLabel: "Threshold status",
    riskActionLabel: "Suggested next step",
    thresholdLabel: "Operating threshold",
    factorsTitle: "Individual SHAP contributions",
    factorsNote:
      "Red bars increase the model output; blue bars decrease it. SHAP values are in log-odds, not percentage points, and do not indicate causal effects.",
    shapScale: "SHAP contribution (log-odds)",
    shapBase: "Base value",
    shapSum: "Sum of contributions",
    shapOutput: "Model output",
    shapLink: "Probability = 1 / (1 + exp(−model output)). Values are rounded for display.",
    privacyNote: "Inputs and predictions stay in this browser and are not uploaded or saved by this tool. Loading the page, model and external fonts involves normal web requests. Version 1.1.1.",
    footerNote:
      "For investigational research use only, to support prioritisation of confirmatory spirometry. This tool does not diagnose COPD. A result below the threshold does not exclude COPD; clinical suspicion should still prompt spirometry.",
    statusIdle: "Fill in the form and click Predict.",
    statusReady: "Tool is ready. Enter patient inputs and run prediction.",
    statusLoading: "Loading the calculator. If the fields stay disabled, reload the page with JavaScript enabled.",
    statusLoadFail: "The model could not be loaded. Reload the page to try again.",
    classHigh: "Above threshold",
    classLow: "Below threshold",
    actionHigh: "Consider confirmatory spirometry",
    actionLow: "Consider spirometry if clinically suspected",
    errorMissing: "Please complete this field:",
    errorInvalid: "This field requires a valid number:",
    errorRange: "Enter age 40–100 years and PEF 60–1200 L/min, using whole years for age.",
    errorCategory: "Please select an available category:",
    featureLabels: {
      sex: "Sex",
      age: "Age",
      sq2: "Smoking index",
      sq3: "BMI category",
      sq5: "Degree of dyspnoea",
      ps5: "Reduced activity due to breathing problems",
      pef: "PEF",
    },
    valueLabels: {
      sex: { "1": "male", "0": "female" },
      sq2: { "0": "<15 pack-years", "1": "15–<30 pack-years", "2": "≥30 pack-years" },
      sq3: {
        "7": "<18.5 kg/m²",
        "4": "18.5–23.9 kg/m²",
        "1": "24.0–27.9 kg/m²",
        "0": "≥28.0 kg/m²",
      },
      sq5: {
        "0": "no dyspnoea",
        "2": "dyspnoea when hurrying/climbing slight hill",
        "3": "dyspnoea while normal walking on level ground",
      },
      ps5: {
        "0": "strongly disagree / disagree / unsure",
        "1": "agree",
        "2": "strongly agree",
      },
      ageUnit: " years",
      pefUnit: " L/min",
    },
    selectOptions: {
      sex: [
        { value: "1", label: "Male" },
        { value: "0", label: "Female" },
      ],
      sq2: [
        { value: "0", label: "<15 pack-years" },
        { value: "1", label: "15–<30 pack-years" },
        { value: "2", label: "≥30 pack-years" },
      ],
      sq3: [
        { value: "7", label: "BMI <18.5 kg/m²" },
        { value: "4", label: "BMI 18.5-23.9 kg/m²" },
        { value: "1", label: "BMI 24.0-27.9 kg/m²" },
        { value: "0", label: "BMI >=28.0 kg/m²" },
      ],
      sq5: [
        { value: "0", label: "No dyspnoea" },
        { value: "2", label: "Dyspnoea when hurrying/climbing slight hill" },
        { value: "3", label: "Dyspnoea while normal walking on level ground" },
      ],
      ps5: [
        { value: "0", label: "Strongly disagree / Disagree / Unsure" },
        { value: "1", label: "Agree" },
        { value: "2", label: "Strongly agree" },
      ],
    },
  },
  zh: {
    pageTitle: "COPD 病例发现工具",
    pageDescription:
      "COPD 病例发现工具，用于估计风险并支持转诊进行确证性肺功能检查。",
    tagText: "COPD 病例发现工具 · 研究用途",
    heroTitle: "COPD 病例发现工具",
    heroDesc:
      "适用于年龄 ≥40 岁的基层就诊者，供初次评估时判断应优先为哪些人安排确证性肺功能检查。",
    formTitle: "患者输入",
    labelSex: "性别",
    labelAge: "年龄，岁",
    labelSq2: "吸烟指数，包·年",
    labelSq3: "BMI 分级",
    labelSq5: "气促程度",
    labelPs5: "过去 12 个月，我因呼吸问题而比以前活动得少。",
    labelPef: "支气管舒张剂前呼气峰流量（PEF），L/min",
    pefHint: "请填写重复测量中符合质量要求的最高值。",
    selectPlaceholder: "请选择",
    agePlaceholder: "例如 68",
    pefPlaceholder: "例如 320",
    predictBtn: "开始预测",
    resetBtn: "重置",
    resultTitle: "风险评估结果",
    meterLabel: "预测慢阻肺风险",
    riskProbaLabel: "预测概率",
    riskClassLabel: "阈值状态",
    riskActionLabel: "建议措施",
    thresholdLabel: "模型阈值",
    factorsTitle: "本次预测的 SHAP 贡献",
    factorsNote: "红色条增加模型输出，蓝色条降低模型输出。SHAP 值的单位为 log-odds（对数优势），不是概率的百分点，也不代表因果作用。",
    shapScale: "SHAP 贡献（log-odds）",
    shapBase: "基准值",
    shapSum: "各项贡献之和",
    shapOutput: "模型输出",
    shapLink: "概率 = 1 / (1 + exp(−模型输出))。显示数值均经四舍五入。",
    privacyNote: "输入和预测在本浏览器内处理，本工具不上传或保存这些信息。加载页面、模型和外部字体仍涉及正常网络请求。版本 1.1.1。",
    footerNote:
      "本工具仅供研究，用于辅助确定确证性肺功能检查的优先级，不能诊断 COPD。低于阈值不能排除 COPD；临床怀疑者仍应进行肺功能检查。",
    statusIdle: "请填写表单后点击“开始预测”。",
    statusReady: "工具已就绪，请输入患者信息并进行预测。",
    statusLoading: "正在加载计算器。如始终无法填写，请启用 JavaScript 后刷新页面。",
    statusLoadFail: "模型加载失败，请刷新页面后重试。",
    classHigh: "高于阈值",
    classLow: "低于阈值",
    actionHigh: "建议进一步行确证性肺功能检查",
    actionLow: "临床怀疑者仍应行肺功能检查",
    errorMissing: "请完整填写字段：",
    errorInvalid: "字段需要有效数字：",
    errorRange: "年龄请输入40–100岁，PEF请输入60–1200 L/min，年龄使用整数，PEF可保留小数。",
    errorCategory: "请选择已有的分类选项：",
    featureLabels: {
      sex: "性别",
      age: "年龄",
      sq2: "吸烟指数",
      sq3: "BMI 分级",
      sq5: "气促程度",
      ps5: "因呼吸问题减少活动",
      pef: "PEF",
    },
    valueLabels: {
      sex: { "1": "男", "0": "女" },
      sq2: { "0": "<15包年", "1": "15–<30包年", "2": "≥30包年" },
      sq3: {
        "7": "<18.5 kg/m²",
        "4": "18.5–23.9 kg/m²",
        "1": "24.0–27.9 kg/m²",
        "0": "≥28.0 kg/m²",
      },
      sq5: {
        "0": "没有气促",
        "2": "快走或爬缓坡时气促",
        "3": "平地正常行走时气促",
      },
      ps5: {
        "0": "强烈反对/反对/不确定",
        "1": "同意",
        "2": "非常同意",
      },
      ageUnit: "岁",
      pefUnit: " L/min",
    },
    selectOptions: {
      sex: [
        { value: "1", label: "男" },
        { value: "0", label: "女" },
      ],
      sq2: [
        { value: "0", label: "<15 包·年" },
        { value: "1", label: "15–<30 包·年" },
        { value: "2", label: ">=30 包·年" },
      ],
      sq3: [
        { value: "7", label: "BMI <18.5 kg/m²" },
        { value: "4", label: "BMI 18.5~23.9 kg/m²" },
        { value: "1", label: "BMI 24.0~27.9 kg/m²" },
        { value: "0", label: "BMI >=28.0 kg/m²" },
      ],
      sq5: [
        { value: "0", label: "没有气促" },
        { value: "2", label: "平地急行或爬小坡时气促" },
        { value: "3", label: "平地正常行走时气促" },
      ],
      ps5: [
        { value: "0", label: "强烈反对/反对/不确定" },
        { value: "1", label: "同意" },
        { value: "2", label: "非常同意" },
      ],
    },
  },
};

const state = {
  predictor: null,
  language: "en",
  lastResult: null,
};

const els = {
  form: document.querySelector("#predict-form"),
  fields: document.querySelector("#predict-fields"),
  loadStatus: document.querySelector("#load-status"),
  pefHint: document.querySelector("#pef-hint"),
  resetBtn: document.querySelector("#reset-btn"),
  predictBtn: document.querySelector("#predict-btn"),
  langToggle: document.querySelector("#lang-toggle"),
  riskMeter: document.querySelector("#risk-meter"),
  riskPercent: document.querySelector("#risk-percent"),
  riskProba: document.querySelector("#risk-proba"),
  riskClass: document.querySelector("#risk-class"),
  riskAction: document.querySelector("#risk-action"),
  riskThreshold: document.querySelector("#risk-threshold"),
  riskThresholdLabel: document.querySelector("#risk-threshold-label"),
  riskText: document.querySelector("#risk-text"),
  shapChart: document.querySelector("#shap-chart"),
  tagText: document.querySelector("#tag-text"),
  heroTitle: document.querySelector("#hero-title"),
  heroDesc: document.querySelector("#hero-desc"),
  formTitle: document.querySelector("#form-title"),
  labelSex: document.querySelector("#label-sex"),
  labelAge: document.querySelector("#label-age"),
  labelSq2: document.querySelector("#label-sq2"),
  labelSq3: document.querySelector("#label-sq3"),
  labelSq5: document.querySelector("#label-sq5"),
  labelPs5: document.querySelector("#label-ps5"),
  labelPef: document.querySelector("#label-pef"),
  resultTitle: document.querySelector("#result-title"),
  meterLabel: document.querySelector("#meter-label"),
  riskProbaLabel: document.querySelector("#risk-proba-label"),
  riskClassLabel: document.querySelector("#risk-class-label"),
  riskActionLabel: document.querySelector("#risk-action-label"),
  factorsTitle: document.querySelector("#factors-title"),
  factorsNote: document.querySelector("#factors-note"),
  footerNote: document.querySelector("#footer-note"),
  privacyNote: document.querySelector("#privacy-note"),
  shapSummary: document.querySelector("#shap-summary"),
};

boot();

async function boot() {
  els.langToggle.checked = false;

  applyLanguage("en");

  els.langToggle.addEventListener("change", () => {
    applyLanguage(els.langToggle.checked ? "zh" : "en");
  });
  els.form.addEventListener("submit", onSubmit);
  els.resetBtn.addEventListener("click", onReset);
  els.form.addEventListener("input", () => {
    if (state.lastResult) {
      state.lastResult = null;
      renderIdle();
    }
  });

  try {
    state.predictor = await loadPredictor("./assets/xgboost_model.json");
    els.fields.disabled = false;
    els.loadStatus.hidden = true;
    if (!state.lastResult) {
      els.riskText.textContent = t().statusReady;
    }
  } catch (error) {
    console.error(error);
    els.riskText.textContent = t().statusLoadFail;
    els.predictBtn.disabled = true;
    els.loadStatus.textContent = t().statusLoadFail;
  }
}

function t() {
  return I18N[state.language];
}

function applyLanguage(lang) {
  state.language = lang;
  const tx = t();

  document.documentElement.lang = lang === "zh" ? "zh-CN" : "en";
  document.title = tx.pageTitle;
  const meta = document.querySelector('meta[name="description"]');
  if (meta) meta.setAttribute("content", tx.pageDescription);

  els.tagText.textContent = tx.tagText;
  els.heroTitle.textContent = tx.heroTitle;
  els.heroDesc.textContent = tx.heroDesc;
  els.formTitle.textContent = tx.formTitle;
  els.labelSex.textContent = tx.labelSex;
  els.labelAge.textContent = tx.labelAge;
  els.labelSq2.textContent = tx.labelSq2;
  els.labelSq3.textContent = tx.labelSq3;
  els.labelSq5.textContent = tx.labelSq5;
  els.labelPs5.textContent = tx.labelPs5;
  els.labelPef.textContent = tx.labelPef;
  els.pefHint.textContent = tx.pefHint;
  els.loadStatus.textContent = els.predictBtn.disabled ? tx.statusLoadFail : tx.statusLoading;
  els.predictBtn.textContent = tx.predictBtn;
  els.resetBtn.textContent = tx.resetBtn;
  els.resultTitle.textContent = tx.resultTitle;
  els.meterLabel.textContent = tx.meterLabel;
  els.riskProbaLabel.textContent = tx.riskProbaLabel;
  els.riskClassLabel.textContent = tx.riskClassLabel;
  els.riskActionLabel.textContent = tx.riskActionLabel;
  els.riskThresholdLabel.textContent = tx.thresholdLabel;
  els.factorsTitle.textContent = tx.factorsTitle;
  els.factorsNote.textContent = tx.factorsNote;
  els.footerNote.textContent = tx.footerNote;
  els.privacyNote.textContent = tx.privacyNote;

  const ageInput = els.form.elements.age;
  const pefInput = els.form.elements.pef;
  if (ageInput) ageInput.placeholder = tx.agePlaceholder;
  if (pefInput) pefInput.placeholder = tx.pefPlaceholder;

  renderSelectOptions(tx);

  if (state.lastResult) {
    renderResult(state.lastResult);
  } else {
    renderIdle();
    if (state.predictor) {
      els.riskText.textContent = tx.statusReady;
    }
    if (els.predictBtn.disabled) {
      els.riskText.textContent = tx.statusLoadFail;
    }
  }
}

function renderSelectOptions(tx) {
  const defs = tx.selectOptions;
  const names = ["sex", "sq2", "sq3", "sq5", "ps5"];

  for (const name of names) {
    const select = els.form.elements[name];
    if (!select) continue;
    const prev = select.value;

    select.innerHTML = "";
    const placeholder = document.createElement("option");
    placeholder.value = "";
    placeholder.textContent = tx.selectPlaceholder;
    select.appendChild(placeholder);

    for (const item of defs[name]) {
      const opt = document.createElement("option");
      opt.value = item.value;
      opt.textContent = item.label;
      select.appendChild(opt);
    }

    const hasPrev = Array.from(select.options).some((opt) => opt.value === prev);
    select.value = hasPrev ? prev : "";
  }
}

async function loadPredictor(modelPath) {
  const response = await fetch(modelPath, { cache: "no-store" });
  if (!response.ok) {
    throw new Error(`Failed to load model: ${response.status}`);
  }

  const model = await response.json();
  const learner = model?.learner;
  const featureNames = learner?.feature_names;
  const treeModel = learner?.gradient_booster?.model;
  const trees = treeModel?.trees;

  if (!Array.isArray(featureNames) || featureNames.join(",") !== FEATURE_ORDER.join(",") ||
      !Array.isArray(trees) || trees.length !== 141 ||
      learner?.objective?.name !== "binary:logistic") {
    throw new Error("Invalid model structure.");
  }

  const baseScore = parseBaseScore(learner?.learner_model_param?.base_score);
  const baseMargin = logit(baseScore);

  return { featureNames, baseMargin, trees };
}

function parseBaseScore(rawValue) {
  if (typeof rawValue === "number" && Number.isFinite(rawValue) && rawValue > 0 && rawValue < 1) return rawValue;
  if (typeof rawValue === "string") {
    const cleaned = rawValue.replace(/[\[\]\s]/g, "");
    const first = cleaned.split(",")[0];
    const val = Number(first);
    if (Number.isFinite(val) && val > 0 && val < 1) return val;
  }
  throw new Error("Invalid model base score.");
}

function onSubmit(event) {
  event.preventDefault();
  if (!state.predictor) return;

  const payload = readFormValues();
  if (!payload.valid) {
    state.lastResult = null;
    renderIdle();
    els.riskText.textContent = payload.message;
    return;
  }

  const result = predict(payload.features, state.predictor);
  state.lastResult = result;
  renderResult(result);
}

function onReset() {
  els.form.reset();
  state.lastResult = null;
  renderIdle();
  if (state.predictor) {
    els.riskText.textContent = t().statusReady;
  }
}

function readFormValues() {
  const tx = t();
  const formData = new FormData(els.form);
  const features = {};

  for (const feature of FEATURE_ORDER) {
    const value = formData.get(feature);
    const label = tx.featureLabels[feature] ?? feature;
    if (value === null || value === "") {
      return { valid: false, message: `${tx.errorMissing} ${label}` };
    }

    const num = Number(value);
    if (!Number.isFinite(num)) {
      return { valid: false, message: `${tx.errorInvalid} ${label}` };
    }
    if (INPUT_DOMAINS[feature] && !INPUT_DOMAINS[feature].includes(num)) {
      return { valid: false, message: `${tx.errorCategory} ${label}` };
    }
    if ((feature === "age" && (!Number.isInteger(num) || num < 40 || num > 100)) ||
        (feature === "pef" && (num < 60 || num > 1200))) {
      return { valid: false, message: tx.errorRange };
    }
    features[feature] = num;
  }

  return { valid: true, features };
}

function evaluateTreeSubset(tree, featureValues, subsetMask, node = 0) {
  const leftChildren = tree.left_children;
  const rightChildren = tree.right_children;

  // Leaf node: return the leaf output stored in split_conditions
  if (leftChildren[node] === -1) {
    return tree.split_conditions[node];
  }

  const featureIdx = tree.split_indices[node];
  const isConditioned = (subsetMask & (1 << featureIdx)) !== 0;

  if (isConditioned) {
    const value = featureValues[featureIdx];
    const threshold = tree.split_conditions[node];
    const goLeft = Number.isNaN(value)
      ? tree.default_left[node] === 1
      : value < threshold;
    const childNode = goLeft ? leftChildren[node] : rightChildren[node];
    return evaluateTreeSubset(tree, featureValues, subsetMask, childNode);
  }

  // Feature is not conditioned: marginalise over both children using cover weights
  const leftNode = leftChildren[node];
  const rightNode = rightChildren[node];
  const totalCover = tree.sum_hessian[node];
  const leftWeight =
    totalCover > 0 ? tree.sum_hessian[leftNode] / totalCover : 0.5;
  const rightWeight = 1 - leftWeight;

  return (
    leftWeight * evaluateTreeSubset(tree, featureValues, subsetMask, leftNode) +
    rightWeight * evaluateTreeSubset(tree, featureValues, subsetMask, rightNode)
  );
}

function computeSubsetMargins(features, predictor) {
  const { featureNames, trees, baseMargin } = predictor;
  // Native XGBoost converts numerical inputs to float32 before tree traversal.
  const featureValues = featureNames.map((name) => Math.fround(Number(features[name])));
  const numFeatures = featureNames.length;
  const numSubsets = 1 << numFeatures;

  const margins = new Array(numSubsets).fill(0);

  for (let subsetMask = 0; subsetMask < numSubsets; subsetMask++) {
    let treeScoreSum = 0;
    for (const tree of trees) {
      treeScoreSum += evaluateTreeSubset(tree, featureValues, subsetMask);
    }
    margins[subsetMask] = baseMargin + treeScoreSum;
  }

  return margins;
}

function computeShapleyValues(margins, numFeatures) {
  const shapValues = new Array(numFeatures).fill(0);

  // Precompute factorials up to numFeatures
  const factorials = new Array(numFeatures + 1).fill(1);
  for (let i = 1; i <= numFeatures; i++) {
    factorials[i] = factorials[i - 1] * i;
  }
  const nFact = factorials[numFeatures];

  for (let j = 0; j < numFeatures; j++) {
    let shap = 0;
    const featureBit = 1 << j;

    for (let subsetMask = 0; subsetMask < margins.length; subsetMask++) {
      if (subsetMask & featureBit) continue;

      const sSize = countBits(subsetMask);
      const withJ = subsetMask | featureBit;
      const weight =
        (factorials[sSize] * factorials[numFeatures - sSize - 1]) / nFact;
      shap += weight * (margins[withJ] - margins[subsetMask]);
    }

    shapValues[j] = shap;
  }

  return shapValues;
}

function countBits(x) {
  let count = 0;
  while (x) {
    count += x & 1;
    x >>= 1;
  }
  return count;
}

function predict(features, predictor) {
  const { featureNames } = predictor;

  // Exact TreeSHAP via subset enumeration (2^7 = 128 subsets for this model)
  const margins = computeSubsetMargins(features, predictor);
  const fullSubsetMask = (1 << featureNames.length) - 1;
  const outputMargin = margins[fullSubsetMask];
  const probability = sigmoid(outputMargin);
  const shapValues = computeShapleyValues(margins, featureNames.length);

  return {
    probability,
    baseValue: margins[0],
    outputMargin,
    threshold: THRESHOLD,
    isCopd: probability >= THRESHOLD,
    contributionRows: featureNames.map((name, idx) => ({
      feature: name,
      value: features[name],
      contrib: shapValues[idx],
    })),
  };
}

function renderResult(result) {
  const tx = t();
  const { probability, isCopd } = result;
  const percent = probability * 100;
  const meterColor = isCopd ? "var(--danger)" : "var(--safe)";

  els.riskMeter.style.background = `conic-gradient(${meterColor} ${probability}turn, rgba(20, 33, 39, 0.12) 0turn)`;
  els.riskPercent.textContent = `${percent.toFixed(1)}%`;
  els.riskProba.textContent = `${percent.toFixed(1)}%`;
  els.riskClass.textContent = isCopd ? tx.classHigh : tx.classLow;
  els.riskClass.style.color = isCopd ? "var(--danger)" : "var(--safe)";
  els.riskAction.textContent = isCopd ? tx.actionHigh : tx.actionLow;
  els.riskAction.style.color = isCopd ? "var(--danger)" : "var(--safe)";
  els.riskThreshold.textContent = `${(result.threshold * 100).toFixed(1)}%`;
  els.riskText.textContent = isCopd ? tx.classHigh : tx.classLow;

  renderFactors(result);
}

function renderFactors(result) {
  const tx = t();
  const rows = [...result.contributionRows].sort(
    (a, b) => Math.abs(b.contrib) - Math.abs(a.contrib)
  );

  const maxAbs = Math.max(
    1e-6,
    ...rows.map((r) => Math.abs(r.contrib))
  );

  const rowHtml = rows
    .map((row) => shapRowHtml(row, maxAbs, tx))
    .join("");

  const axis = `<div class="shap-row shap-axis-row"><span>${escapeXml(tx.shapScale)}</span><div class="shap-axis"><span>−${maxAbs.toFixed(2)}</span><span>0</span><span>+${maxAbs.toFixed(2)}</span></div></div>`;
  els.shapChart.innerHTML = rowHtml + axis;
  const sum = result.contributionRows.reduce((total, row) => total + row.contrib, 0);
  els.shapSummary.textContent = `${tx.shapBase}: ${result.baseValue.toFixed(3)}; ${tx.shapSum}: ${sum.toFixed(3)}; ${tx.shapOutput}: ${result.outputMargin.toFixed(3)} (= ${result.baseValue.toFixed(3)} + ${sum.toFixed(3)}). ${tx.shapLink}`;
}

function shapRowHtml(row, maxAbs, tx) {
  const label = formatFactorLabel(row.feature, row.value, tx);
  const isPositive = row.contrib >= 0;
  const widthPct = (Math.abs(row.contrib) / maxAbs) * 50;
  const barClass = isPositive ? "shap-bar-positive" : "shap-bar-negative";

  let barStyle;
  if (isPositive) {
    barStyle = `width: ${widthPct.toFixed(2)}%; left: 50%;`;
  } else {
    const left = 50 - widthPct;
    barStyle = `width: ${widthPct.toFixed(2)}%; left: ${left.toFixed(2)}%;`;
  }

  return `
    <div class="shap-row">
      <div class="shap-label">${escapeXml(label)} <span class="shap-value">(${row.contrib >= 0 ? "+" : ""}${row.contrib.toFixed(3)})</span></div>
      <div class="shap-bar-track">
        <div class="shap-bar ${barClass}" style="${barStyle}" aria-hidden="true"></div>
      </div>
    </div>
  `;
}

function formatFactorLabel(feature, value, tx) {
  const name = tx.featureLabels[feature] ?? feature;
  const valueMap = tx.valueLabels?.[feature];
  const isZh = state.language === "zh";

  if (feature === "age") {
    return `${name}: ${value}${tx.valueLabels.ageUnit}`;
  }

  if (feature === "pef") {
    return `${name}: ${value}${tx.valueLabels.pefUnit}`;
  }

  if (valueMap) {
    const displayValue = valueMap[String(value)] ?? String(value);
    return `${name}: ${displayValue}`;
  }

  return `${name}: ${value}`;
}

function renderEmptyFactors() {
  els.shapChart.innerHTML = "";
  els.shapSummary.textContent = "";
}

function renderIdle() {
  els.riskMeter.style.background =
    "conic-gradient(var(--brand) 0turn, rgba(20, 33, 39, 0.12) 0turn)";
  els.riskPercent.textContent = "--";
  els.riskProba.textContent = "--";
  els.riskClass.textContent = "--";
  els.riskClass.style.color = "inherit";
  els.riskAction.textContent = "--";
  els.riskAction.style.color = "inherit";
  els.riskThreshold.textContent = "--";
  els.riskText.textContent = t().statusIdle;
  renderEmptyFactors();
}

function sigmoid(x) {
  if (x >= 0) {
    const z = Math.exp(-x);
    return 1 / (1 + z);
  }
  const z = Math.exp(x);
  return z / (1 + z);
}

function logit(p) {
  const clipped = Math.min(1 - 1e-12, Math.max(1e-12, p));
  return Math.log(clipped / (1 - clipped));
}

function escapeXml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}
