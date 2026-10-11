// Verify the actual app.js calculation functions against native references.
// No browser, third-party libraries, network requests, or patient uploads.
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const assert = require('node:assert/strict');
const crypto = require('node:crypto');
const root = path.resolve(__dirname, '..');
const reference = JSON.parse(fs.readFileSync(process.argv[2] || path.join(__dirname, 'test_cases.json')));
const modelBytes = fs.readFileSync(path.join(root, 'assets/xgboost_model.json'));
assert.equal(crypto.createHash('sha256').update(modelBytes).digest('hex'), reference.model_sha256);
const model = JSON.parse(modelBytes);
const learner = model.learner;
const base = Number(learner.learner_model_param.base_score.replace(/[\[\]]/g, ''));
const predictor = {featureNames: learner.feature_names, trees: learner.gradient_booster.model.trees,
  baseMargin: Math.log(base / (1 - base))};
const source = fs.readFileSync(path.join(root, 'app.js'), 'utf8').replace(/^boot\(\);$/m, '');
assert.ok(!source.includes('\nboot();'));
const context = {document: {querySelector: () => ({})}, predictor};
vm.createContext(context);
vm.runInContext(source, context);
const calculate = vm.runInContext('predict', context);
const errors = {probability: 0, output_margin: 0, base_value: 0, shap: 0, additivity: 0};
let classificationMismatches = 0;
function compare(kind, actual, expected, tolerance) {
  const difference = Math.abs(actual - expected);
  errors[kind] = Math.max(errors[kind], difference);
  assert.ok(Number.isFinite(actual) && difference <= tolerance,
    `${kind}: actual=${actual}; expected=${expected}; difference=${difference}`);
}
for (const row of reference.cases) {
  const result = calculate(row.inputs, predictor), expected = row.expected;
  compare('probability', result.probability, expected.probability, reference.absolute_tolerance);
  compare('output_margin', result.outputMargin, expected.output_margin, reference.absolute_tolerance);
  compare('base_value', result.baseValue, expected.base_value, reference.absolute_tolerance);
  result.contributionRows.forEach((r, i) => compare('shap', r.contrib, expected.shap[i], reference.absolute_tolerance));
  compare('additivity', result.baseValue + result.contributionRows.reduce((s, r) => s + r.contrib, 0), result.outputMargin, 1e-10);
  if (result.isCopd !== expected.above_threshold) classificationMismatches++;
}
assert.equal(classificationMismatches, 0);
assert.equal(vm.runInContext('THRESHOLD', context), reference.threshold);
// Input validation: exercise the real form reader without altering the browser UI.
context.FormData = function () { this.get = key => context.formValues[key] ?? ''; };
const read = vm.runInContext('readFormValues', context);
const valid = {sex: 1, age: 69, sq2: 1, sq3: 4, sq5: 2, ps5: 1, pef: 245};
for (const [key, value] of [['age', 39], ['age', 101], ['age', 65.5], ['age', ''],
    ['pef', 59], ['pef', 1201], ['pef', 'Infinity'], ['sex', 2], ['sq2', 3],
    ['sq3', 2], ['sq5', 1], ['ps5', 4]]) {
  context.formValues = {...valid, [key]: value}; assert.equal(read().valid, false, `${key}=${value}`);
}
for (const values of [valid, {...valid, age: 40, pef: 60}, {...valid, age: 100, pef: 1200}, {...valid, pef: 245.5}]) {
  context.formValues = values; assert.equal(read().valid, true);
}
console.log(JSON.stringify({web_version: vm.runInContext('WEB_VERSION', context),
  model_sha256: reference.model_sha256, cases_checked: reference.cases.length,
  maximum_absolute_errors: errors, classification_mismatches: classificationMismatches,
  input_validation: 'passed', status: 'passed'}, null, 2));
