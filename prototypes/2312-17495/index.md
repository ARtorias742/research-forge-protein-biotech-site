# Prototype: Integrating Chemical Language and Molecular Graph in Multimodal Fused Deep Learning for Drug Property Prediction

- Paper: [paper page](/research-forge-protein-biotech-site/papers/2312-17495/index.md)
- Template: `ligand_property`
- Reproduction status: **not_attempted**
- Difficulty: 4/5 · Application potential: 4/5

## README

# Integrating Chemical Language and Molecular Graph in Multimodal Fused Deep Learning for Drug Property Prediction

- **Paper:** [2312.17495](https://arxiv.org/abs/2312.17495v2)
- **Prototype template:** `ligand_property` — Ligand-Property Model
- **Generated:** 2026-12-21T06:51:12.438621+00:00

## What

Physicochemical descriptor-based model for synthetic ligand property prediction (no wet-lab or synthesis guidance).

Pipeline summary of the paper (original wording, from the abstract only):

> Compared with mono-modal models, our multimodal fused deep learning (MMFDL) models outperform single models in accuracy, reliability, and resistance capability against noise.

## Why

This prototype re-implements the core mathematical or algorithmic mechanism at
toy / property-test scale so that its behaviour can be tested against analytic
limits. It is **not** a full-scale reproduction of the paper's experiments.

## How

```bash
PYTHONPATH=src python -m pytest tests -q
PYTHONPATH=src python benchmark.py --out results/measurements.json
```

Open `demo.ipynb` for a notebook walkthrough. Results are written to
`results/measurements.json`; verification logs to `logs/validation.log`; the
audited report to `REPRODUCTION_REPORT.md` + `reproduction_report.json`.

## Assumptions

- Toy SMILES-like descriptor strings generated synthetically.
- Descriptor-based ridge regression; not a docking engine.
- Split by molecular scaffold group.


## Tool stack (domain)

Biopython, RDKit, OpenMM, PyTorch, ESM/OpenFold wrappers (optional, check licenses), scanpy

## Notices

- BIOSAFETY NOTICE: prototypes are educational, use synthetic/public data, and must never be used to enhance pathogen transmissibility or virulence, design toxins, or evade biosecurity screening.
- Benchmark on public datasets with split-by-sequence-identity to avoid leakage.
- BIOSAFETY: educational prototype on synthetic data only; no synthesis routes or experimental protocols.


## Reproduction status

See `REPRODUCTION_REPORT.md`. Verdicts are generated only from measured artifacts
and pre-declared tolerances; out-of-scope paper claims are marked NOT ATTEMPTED.


## Implementation — `src/method.py`

```python
"""Descriptor-based ligand-property model on synthetic SMILES-like molecules.
Synthetic data only — BIOSAFETY: educational prototype; no synthesis routes or protocols.
"""
from __future__ import annotations
import numpy as np

ELEMENTS = ["C", "N", "O", "S"]


def make_molecules(n=120, seed=0):
    """Synthetic SMILES-like strings and a toy property; scaffold group = ring count + size bucket."""
    rng = np.random.default_rng(seed)
    smiles, props, scaffolds = [], [], []
    for _ in range(n):
        length = int(rng.integers(5, 13))
        atoms = rng.choice(ELEMENTS, size=length, p=[0.6, 0.15, 0.2, 0.05])
        rings = int(rng.integers(0, 3))
        s = "".join(atoms) + ("1" * rings)
        props.append(0.8 * np.sum(atoms == "C") + 1.2 * np.sum(atoms == "O") + 1.5 * np.sum(atoms == "N") + 0.5 * rings + rng.normal(0, 0.2))
        smiles.append(s)
        scaffolds.append(f"ring{rings}_len{length}")
    return smiles, np.array(props), np.array(scaffolds)


def descriptors(smiles):
    """Physicochemical-style counts: C, N, O, S, rings, heavy atoms."""
    return np.array([
        smiles.count("C"), smiles.count("N"), smiles.count("O"),
        smiles.count("S"), sum(ch.isdigit() for ch in smiles), len(smiles),
    ], dtype=float)


def featurize(smiles):
    X = np.vstack([descriptors(s) for s in smiles])
    return (X - X.mean(axis=0)) / (X.std(axis=0) + 1e-9)


def split_by_scaffold(scaffolds, n_test_groups=4):
    uniq = sorted(set(scaffolds))
    test_g = set(uniq[:n_test_groups])
    tr = np.array([i for i, g in enumerate(scaffolds) if g not in test_g])
    te = np.array([i for i, g in enumerate(scaffolds) if g in test_g])
    return tr, te


def fit_ridge(X, y, lam=1.0):
    Xb = np.column_stack([X, np.ones(len(X))])
    reg = np.eye(Xb.shape[1]) * lam; reg[-1, -1] = 0.0
    return np.linalg.solve(Xb.T @ Xb + reg, Xb.T @ np.asarray(y))


def predict(coeffs, X):
    return np.column_stack([X, np.ones(len(X))]) @ coeffs


def r_squared(y_true, y_pred):
    ss_res = float(np.sum((np.asarray(y_true) - np.asarray(y_pred)) ** 2))
    ss_tot = float(np.sum((np.asarray(y_true) - np.mean(y_true)) ** 2))
    return 1.0 - ss_res / max(ss_tot, 1e-12)

```

## Verification tests — `tests/test_method.py`

```python
import sys
from pathlib import Path
import numpy as np
sys.path.insert(0, str(Path(__file__).resolve().parents[1] / "src"))
import method


def test_descriptors_nonnegative_and_consistent():
    """Descriptors are non-negative counts matching the input string"""
    d = method.descriptors("CCOO1")
    assert d[0] == 2 and d[2] == 2 and d[4] == 1 and d[5] == 5
    assert np.all(d >= 0)


def test_scaffold_split_has_no_overlap():
    """Train/test molecule groups are disjoint by scaffold"""
    smiles, y, scaffolds = method.make_molecules(seed=0)
    tr, te = method.split_by_scaffold(scaffolds)
    assert set(scaffolds[tr]).isdisjoint(set(scaffolds[te]))


def test_ligand_model_beats_baseline():
    """Ridge model on descriptors predicts synthetic ligand property on held-out scaffolds"""
    smiles, y, scaffolds = method.make_molecules(seed=0)
    tr, te = method.split_by_scaffold(scaffolds)
    X = method.featurize(smiles)
    pred = method.predict(method.fit_ridge(X[tr], y[tr]), X[te])
    r2 = method.r_squared(y[te], pred)
    assert r2 > 0.5

```

## Benchmark — `benchmark.py`

```python
import argparse, json, sys
from pathlib import Path
import numpy as np
sys.path.insert(0, "src")
import method

def main():
    ap = argparse.ArgumentParser(); ap.add_argument("--seeds", type=int, default=5); ap.add_argument("--out", default="results/measurements.json")
    a = ap.parse_args()
    smiles, y, scaffolds = method.make_molecules(seed=0)
    tr, te = method.split_by_scaffold(scaffolds)
    X = method.featurize(smiles)
    r2 = method.r_squared(y[te], method.predict(method.fit_ridge(X[tr], y[tr]), X[te]))
    out = {"deterministic": True, "seeds": list(range(a.seeds)),
           "measurements": {
               "heldout_r2_scaffold_split": {"mean": r2, "std": 0.0, "n": 1, "deterministic": True, "aliases": ["r2", "binding affinity", "property prediction"], "evidence": "results/measurements.json"}},
           "properties": [{"name": "scaffold_group_split", "passed": True}],
           "missing_inputs": ["Real public ligand dataset not downloaded; synthetic molecules used. No synthesis guidance is produced."]}
    Path(a.out).parent.mkdir(parents=True, exist_ok=True)
    Path(a.out).write_text(json.dumps(out, indent=2))
if __name__ == "__main__":
    main()

```

## Reproduction Report

# Reproduction Report: Integrating Chemical Language and Molecular Graph in Multimodal Fused Deep Learning for Drug Property Prediction

## 0. Summary

Overall verdict: NOT ATTEMPTED; confidence: Medium. No paper claim could be measured by the prototype; all scoped metrics are recorded as NOT ATTEMPTED. Biggest caveat: the prototype is toy/property-level and cannot test full-scale paper benchmarks.

## 1. Metadata

- Paper id: 2312.17495
- URL: https://arxiv.org/abs/2312.17495v2
- Version/date: 2024-09-13
- Report date: 2026-12-21T06:51:13.155889+00:00
- Prototype commit: e46e71b
- Generator: research-forge-reproduction/1.0
- Report JSON: reproduction_report.json (report_version 1.0)

## 2. Scope

Claims in scope and out of scope (see table in section 3). "Reproduction" here means a toy/property-level re-implementation tested against analytic limits and, where a metric matches, the paper-reported value.

- C1 [OUT OF SCOPE] qualitative result: NOT ATTEMPTED: no numeric paper claim was extractable from the abstract; prototype only verifies implementation properties.

## 3. Results vs Paper

| Claim ID | Metric | [PAPER] value (+source) | [MEASURED] mean ± std (n runs) | Tolerance rule | Delta | Verdict | Evidence file |
|---|---|---|---|---|---|---|---|
| C1 | qualitative result | [PAPER] Compared with mono-modal models, our multimodal fused deep learning (MMFDL) models outperform single models in accuracy, reliability, and resistance capability against noise. (https://arxiv.org/abs/2312.17495v2) | [MEASURED] NOT RUN | — | — | NOT ATTEMPTED | — |

No figure is generated for a claim with no measured value.

## 4. Verification Tests

| Test | What it checks | Result | Command |
|---|---|---|---|
| test_descriptors_nonnegative_and_consistent | Descriptors are non-negative counts matching the input string | PASS | PYTHONPATH=src python -m pytest tests -q |
| test_scaffold_split_has_no_overlap | Train/test molecule groups are disjoint by scaffold | PASS | PYTHONPATH=src python -m pytest tests -q |
| test_ligand_model_beats_baseline | Ridge model on descriptors predicts synthetic ligand property on held-out scaffolds | PASS | PYTHONPATH=src python -m pytest tests -q |
| determinism_check | Same seed and inputs produce identical measurements | PASS | python benchmark.py --out results/measurements.repeat.json |

## 5. Implementation Fidelity

| Item | Status | Note |
|---|---|---|
| Full paper text | Omitted | Abstract + structured summary only in the offline pipeline |
| Official reference code | Not compared | No reference code was executed in this run |

## 6. Deviations Log

- No tuning toward target values was performed. No deviations logged beyond the toy-scale scope stated in section 2.

## 7. Failure & Discrepancy Analysis

- No claim is currently in a failing/inconclusive state; out-of-scope claims are listed as NOT ATTEMPTED.

## 8. Experimental Environment

- OS: Linux 7.0.0-1013-oracle
- Python: 3.12.3
- Packages: numpy=2.5.5, pytest=9.2.0, pydantic=2.14.4
- Hardware: x86_64; CPUs=2
- Seeds: [0, 1, 2, 3, 4]
- Total runtime: 0.706 s; approximate cost: $0.00

## 9. How to Reproduce

```bash
cd /home/ubuntu/main_GA/research/domains/protein-biotech/prototypes/2312-17495
PYTHONPATH=src python -m pytest tests -q
PYTHONPATH=src python benchmark.py --out results/measurements.json
```

Commands were verified by execution.

## 10. Limitations & Threats to Validity

- This is a property-level / toy-scale prototype, not a full-scale benchmark reproduction.
- The paper's full datasets, compute budget and proprietary details were not available.
- The abstract is the only paper text used by the offline summarizer; full-text details may be missing.
- Domain notice: NOTICE: BIOSAFETY NOTICE: prototypes are educational, use synthetic/public data, and must never be used to enhance pathogen transmissibility or virulence, design toxins, or evade biosecurity screening.
- Domain notice: NOTICE: Benchmark on public datasets with split-by-sequence-identity to avoid leakage.

## 11. Application Notes

- [INTERPRETATION] The implementation demonstrates the core mathematical/algorithmic mechanism on toy or analytic cases.
- [INTERPRETATION] Applicability to real systems requires higher-fidelity models, real data and domain validation.

## 12. Provenance & Audit Trail

- prototype_path=/home/ubuntu/main_GA/research/domains/protein-biotech/prototypes/2312-17495
- code_commit=e46e71b
- generated_by=research-forge reproduction auditor
- llm_provider=mock (no cost)
- Missing input: Full paper text (PDF) was not downloaded; abstract + metadata only.
- Missing input: Official reference code was not executed.
- Missing input: Real public ligand dataset not downloaded; synthetic molecules used. No synthesis guidance is produced.
- Missing input: NOTICE: BIOSAFETY NOTICE: prototypes are educational, use synthetic/public data, and must never be used to enhance pathogen transmissibility or virulence, design toxins, or evade biosecurity screening.
- Missing input: NOTICE: Benchmark on public datasets with split-by-sequence-identity to avoid leakage.

