"""Generate synthetic native XGBoost references; optional private cohort check.
No training or model modification. Private cases must be saved outside the repository.
"""
import argparse
import hashlib
import json
from pathlib import Path
import numpy as np
import pandas as pd
import xgboost as xgb

ROOT = Path(__file__).resolve().parents[1]
FIELDS = ['sex', 'age', 'sq2', 'sq3', 'sq5', 'ps5', 'pef']
THRESHOLD = 0.2140176147222519
SEED = 20261011
MODEL = ROOT / 'assets/xgboost_model.json'
BASE = dict(zip(FIELDS, [1, 69, 1, 4, 2, 1, 245]))

def references(booster, rows):
    frame = pd.DataFrame([row['inputs'] for row in rows])[FIELDS]
    matrix = xgb.DMatrix(frame)
    probabilities = booster.predict(matrix)
    margins = booster.predict(matrix, output_margin=True)
    contributions = booster.predict(matrix, pred_contribs=True, approx_contribs=False)
    for index, row in enumerate(rows):
        row['expected'] = {
            'probability': float(probabilities[index]),
            'output_margin': float(margins[index]),
            'base_value': float(contributions[index, -1]),
            'shap': [float(v) for v in contributions[index, :-1]],
            'above_threshold': bool(probabilities[index] >= THRESHOLD),
        }
    return rows

def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--private-data-dir', type=Path)
    parser.add_argument('--private-output', type=Path)
    args = parser.parse_args()
    booster = xgb.Booster()
    booster.load_model(MODEL)
    rows = [{'id': 'screenshot_example', 'scope': 'interface', 'inputs': BASE.copy()}]
    for feature, values in {'sex': [0, 1], 'sq2': [0, 1, 2], 'sq3': [0, 1, 4, 7],
                            'sq5': [0, 2, 3], 'ps5': [0, 1, 2],
                            'age': [40, 65, 100], 'pef': [60, 245.5, 1200]}.items():
        for value in values:
            rows.append({'id': f'{feature}_{value}', 'scope': 'interface',
                         'inputs': {**BASE, feature: value}})
    # Deliberately synthetic, deterministic cases close to the fixed threshold.
    rng = np.random.default_rng(SEED)
    pool = pd.DataFrame({
        'sex': rng.choice([0, 1], 4096), 'age': rng.integers(40, 101, 4096),
        'sq2': rng.choice([0, 1, 2], 4096), 'sq3': rng.choice([0, 1, 4, 7], 4096),
        'sq5': rng.choice([0, 2, 3], 4096), 'ps5': rng.choice([0, 1, 2], 4096),
        'pef': rng.integers(60, 1201, 4096),
    })[FIELDS]
    prob = booster.predict(xgb.DMatrix(pool))
    for side, mask in [('below', prob < THRESHOLD), ('above', prob >= THRESHOLD)]:
        positions = np.flatnonzero(mask)
        chosen = positions[np.argsort(abs(prob[positions] - THRESHOLD))[:3]]
        for i, pos in enumerate(chosen):
            rows.append({'id': f'threshold_{side}_{i}', 'scope': 'interface',
                         'inputs': {key: int(value) for key, value in pool.iloc[pos].items()}})
    model = json.loads(MODEL.read_text())
    # Include both adjacent float32 values and nearby float64 values that round
    # to the same float32 split; these are numerical-engine, not UI, tests.
    for feature in ['age', 'pef']:
        idx = FIELDS.index(feature)
        splits = sorted({float(condition) for tree in model['learner']['gradient_booster']['model']['trees']
                         for j, condition in enumerate(tree['split_conditions'])
                         if tree['left_children'][j] != -1 and tree['split_indices'][j] == idx})
        for split in [splits[0], splits[len(splits)//2], splits[-1]]:
            boundary = np.float32(split)
            values = [float(np.nextafter(boundary, np.float32(-np.inf))),
                      float(boundary) - 1e-10, float(boundary),
                      float(np.nextafter(boundary, np.float32(np.inf)))]
            for i, value in enumerate(values):
                rows.append({'id': f'split_{feature}_{split}_{i}', 'scope': 'numerical_engine',
                             'inputs': {**BASE, feature: value}})
    output = {
        'web_version': '1.1.0', 'model_sha256': hashlib.sha256(MODEL.read_bytes()).hexdigest(),
        'generator': {'xgboost': xgb.__version__, 'numpy': np.__version__,
                      'pandas': pd.__version__, 'synthetic_seed': SEED},
        'feature_order': FIELDS, 'threshold': THRESHOLD,
        'note': 'All published inputs are synthetic; no participant records are included.',
        'absolute_tolerance': 1e-5, 'cases': references(booster, rows),
    }
    (ROOT / 'validation/test_cases.json').write_text(json.dumps(output, indent=2) + '\n')
    print(f'Published synthetic cases: {len(rows)}')
    if args.private_data_dir:
        if not args.private_output or ROOT == args.private_output.resolve() or ROOT in args.private_output.resolve().parents:
            parser.error('Private case output must be explicitly specified outside the repository.')
        private_rows = []
        for filename in ['retrain_update.csv', 'reval_update.csv', 'retest_update.csv']:
            frame = pd.read_csv(args.private_data_dir / filename)[FIELDS]
            for i, row in frame.iterrows():
                private_rows.append({'id': f'{filename}:{i+1}',
                                     'inputs': {key: float(value) for key, value in row.items()}})
        output['cases'] = references(booster, private_rows)
        output['note'] = 'Private local verification; do not publish these participant inputs.'
        args.private_output.write_text(json.dumps(output))
        print(f'Private local cases: {len(private_rows)}')

if __name__ == '__main__':
    main()
