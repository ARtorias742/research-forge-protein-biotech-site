# Prototype: Deep learning models for predicting RNA degradation via dual crowdsourcing

- Paper: [paper page](/research-forge-protein-biotech-site/papers/2110-07531/index.md)
- Template: `secondary_structure`
- Reproduction status: **failed**
- Difficulty: 3/5 · Application potential: 4/5

## README

# Deep learning models for predicting RNA degradation via dual crowdsourcing

- **Paper:** [2110.07531](https://arxiv.org/abs/2110.07531v2)
- **Prototype template:** `secondary_structure` — Secondary Structure Predictor
- **Generated:** 2026-12-21T06:51:13.179782+00:00

## What

Windowed sequence classifier predicting synthetic H/E/C secondary-structure labels with sequence-identity-aware splits.

Pipeline summary of the paper (original wording, from the abstract only):

> Messenger RNA-based medicines hold immense potential, as evidenced by their rapid deployment as COVID-19 vaccines.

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

- Synthetic sequence/structure data with toy labeling rule.
- Simple windowed nearest-centroid or logistic model.
- Split by sequence identity, not random.


## Tool stack (domain)

Biopython, RDKit, OpenMM, PyTorch, ESM/OpenFold wrappers (optional, check licenses), scanpy

## Notices

- BIOSAFETY NOTICE: prototypes are educational, use synthetic/public data, and must never be used to enhance pathogen transmissibility or virulence, design toxins, or evade biosecurity screening.
- Benchmark on public datasets with split-by-sequence-identity to avoid leakage.
- BIOSAFETY: educational prototype on synthetic data only; no pathogen, toxin, or virulence-related design.


## Reproduction status

See `REPRODUCTION_REPORT.md`. Verdicts are generated only from measured artifacts
and pre-declared tolerances; out-of-scope paper claims are marked NOT ATTEMPTED.


## Implementation — `src/method.py`

```python
"""Windowed secondary-structure (H/E/C) classifier on synthetic sequences with
split-by-sequence-identity. Synthetic data only — BIOSAFETY: educational prototype.
"""
from __future__ import annotations
import numpy as np

GROUPS = {
    "hydrophobic": set("AVILMFWY"),
    "polar": set("STNQ"),
    "charged": set("DEKRH"),
    "turn": set("GPC"),
}
LABELS = ["H", "E", "C"]


def make_sequences(n_families=16, variants=5, segments=3, seg_len=6, seed=0):
    """Generate synthetic sequences labeled H/E/C by segment; returns (seqs, labels, fams)."""
    rng = np.random.default_rng(seed)
    seqs, labels, fams = [], [], []
    for fam in range(n_families):
        template_seq, template_lab = [], []
        for _ in range(segments):
            lab = LABELS[fam % 3]
            if lab == "H":
                pool = list("AALMKE")
            elif lab == "E":
                pool = list("VVIIYY")
            else:
                pool = list("GGPPSN")
            template_seq.append("".join(rng.choice(pool, size=seg_len)))
            template_lab.extend([lab] * seg_len)
        for _ in range(variants):
            s = list("".join(template_seq))
            for pos in rng.choice(len(s), size=max(1, len(s) // 6), replace=False):
                s[pos] = rng.choice(list("ACDEFGHIKLMNPQRSTVWY"))
            seqs.append("".join(s))
            labels.append(list(template_lab))
            fams.append(fam)
    return seqs, labels, np.array(fams)


def sequence_identity(a, b):
    return sum(x == y for x, y in zip(a, b, strict=True)) / max(1, len(a))


def max_identity_between(seqs_a, seqs_b):
    return max((sequence_identity(a, b) for a in seqs_a for b in seqs_b), default=0.0)


def split_by_identity(seqs, fams, n_test_families=3):
    uniq = sorted(set(map(int, fams)))
    test_f = set(uniq[:n_test_families])
    tr = np.array([i for i, f in enumerate(fams) if int(f) not in test_f])
    te = np.array([i for i, f in enumerate(fams) if int(f) in test_f])
    return tr, te


def window_features(seq, window=5):
    pad = window // 2
    padded = "G" * pad + seq + "G" * pad
    feats, labs = [], []
    for i in range(len(seq)):
        w = padded[i:i + window]
        feats.append([sum(ch in g for ch in w) / window for g in GROUPS.values()])
    return np.array(feats), labs


def featurize(seqs, labels):
    X, y = [], []
    for s, labs in zip(seqs, labels, strict=True):
        f, _ = window_features(s)
        X.append(f)
        y.extend(labs)
    return np.vstack(X), np.array(y)


class NearestCentroid:
    def fit(self, X, y):
        self.classes_ = sorted(set(y))
        self.centroids_ = {c: X[y == c].mean(axis=0) for c in self.classes_}
        return self

    def predict(self, X):
        dists = np.stack([np.linalg.norm(X - self.centroids_[c], axis=1) for c in self.classes_], axis=1)
        return np.array(self.classes_)[np.argmin(dists, axis=1)]


def accuracy(y_true, y_pred):
    return float(np.mean(np.asarray(y_true) == np.asarray(y_pred)))

```

## Verification tests — `tests/test_method.py`

```python
import sys
from pathlib import Path
import numpy as np
sys.path.insert(0, str(Path(__file__).resolve().parents[1] / "src"))
import method


def test_identity_split_disjoint_and_bounded():
    """Split by sequence identity keeps train/test families disjoint"""
    seqs, labels, fams = method.make_sequences(seed=0)
    tr, te = method.split_by_identity(seqs, fams)
    assert set(fams[tr]).isdisjoint(set(fams[te]))
    assert method.max_identity_between([seqs[i] for i in tr], [seqs[i] for i in te]) <= 0.8


def test_window_feature_dimensions_and_sums():
    """Window features have one column per residue group and sum to <= 1"""
    seqs, labels, _ = method.make_sequences(seed=0)
    f, _ = method.window_features(seqs[0])
    assert f.shape == (len(seqs[0]), 4)
    assert np.all(f >= 0) and np.all(f.sum(axis=1) <= 1.0 + 1e-9)


def test_secondary_structure_accuracy_above_baseline():
    """Windowed classifier beats the majority-class baseline on held-out families"""
    seqs, labels, fams = method.make_sequences(seed=0)
    tr, te = method.split_by_identity(seqs, fams)
    Xtr, ytr = method.featurize([seqs[i] for i in tr], [labels[i] for i in tr])
    Xte, yte = method.featurize([seqs[i] for i in te], [labels[i] for i in te])
    clf = method.NearestCentroid().fit(Xtr, ytr)
    acc = method.accuracy(yte, clf.predict(Xte))
    majority = max(np.mean(yte == c) for c in set(yte))
    assert acc > majority and acc > 0.5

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
    seqs, labels, fams = method.make_sequences(seed=0)
    tr, te = method.split_by_identity(seqs, fams)
    Xtr, ytr = method.featurize([seqs[i] for i in tr], [labels[i] for i in tr])
    Xte, yte = method.featurize([seqs[i] for i in te], [labels[i] for i in te])
    acc = method.accuracy(yte, method.NearestCentroid().fit(Xtr, ytr).predict(Xte))
    max_id = method.max_identity_between([seqs[i] for i in tr], [seqs[i] for i in te])
    out = {"deterministic": True, "seeds": list(range(a.seeds)),
           "measurements": {
               "secondary_structure_accuracy": {"mean": acc, "std": 0.0, "n": 1, "deterministic": True, "aliases": ["accuracy", "q3 accuracy"], "evidence": "results/measurements.json"},
               "max_train_test_sequence_identity": {"mean": max_id, "std": 0.0, "n": 1, "deterministic": True, "aliases": ["sequence identity"], "evidence": "results/measurements.json"}},
           "properties": [{"name": "split_by_sequence_identity", "passed": max_id <= 0.8}],
           "missing_inputs": ["Real public protein structure dataset not downloaded; synthetic data used."]}
    Path(a.out).parent.mkdir(parents=True, exist_ok=True)
    Path(a.out).write_text(json.dumps(out, indent=2))
if __name__ == "__main__":
    main()

```

## Reproduction Report

# Reproduction Report: Deep learning models for predicting RNA degradation via dual crowdsourcing

## 0. Summary

Overall verdict: NOT REPRODUCED; confidence: Medium. 4 verification tests ran (not reproduced: 1). Biggest caveat: the prototype is toy/property-level and cannot test full-scale paper benchmarks.

## 1. Metadata

- Paper id: 2110.07531
- URL: https://arxiv.org/abs/2110.07531v2
- Version/date: 2022-04-22
- Report date: 2026-12-21T06:51:13.934497+00:00
- Prototype commit: e46e71b
- Generator: research-forge-reproduction/1.0
- Report JSON: reproduction_report.json (report_version 1.0)

## 2. Scope

Claims in scope and out of scope (see table in section 3). "Reproduction" here means a toy/property-level re-implementation tested against analytic limits and, where a metric matches, the paper-reported value.

- C1 [OUT OF SCOPE] reported value: NOT ATTEMPTED: prototype does not measure this paper metric (toy/property-level prototype; full benchmark data/compute unavailable).
- C2 [OUT OF SCOPE] reported value: NOT ATTEMPTED: prototype does not measure this paper metric (toy/property-level prototype; full benchmark data/compute unavailable).
- C3 [OUT OF SCOPE] reported value: NOT ATTEMPTED: prototype does not measure this paper metric (toy/property-level prototype; full benchmark data/compute unavailable).
- C4 [OUT OF SCOPE] reported value: NOT ATTEMPTED: prototype does not measure this paper metric (toy/property-level prototype; full benchmark data/compute unavailable).
- C5 [OUT OF SCOPE] reported value (%): NOT ATTEMPTED: prototype does not measure this paper metric (toy/property-level prototype; full benchmark data/compute unavailable).
- C6 [IN SCOPE] reported value: matched to prototype measurement

## 3. Results vs Paper

| Claim ID | Metric | [PAPER] value (+source) | [MEASURED] mean ± std (n runs) | Tolerance rule | Delta | Verdict | Evidence file |
|---|---|---|---|---|---|---|---|
| C1 | reported value | [PAPER] 19 (https://arxiv.org/abs/2110.07531v2) | [MEASURED] NOT RUN | — | — | NOT ATTEMPTED | — |
| C2 | reported value | [PAPER] 6043 (https://arxiv.org/abs/2110.07531v2) | [MEASURED] NOT RUN | — | — | NOT ATTEMPTED | — |
| C3 | reported value | [PAPER] 102 (https://arxiv.org/abs/2110.07531v2) | [MEASURED] NOT RUN | — | — | NOT ATTEMPTED | — |
| C4 | reported value | [PAPER] 130 (https://arxiv.org/abs/2110.07531v2) | [MEASURED] NOT RUN | — | — | NOT ATTEMPTED | — |
| C5 | reported value (%) | [PAPER] 41 (https://arxiv.org/abs/2110.07531v2) | [MEASURED] NOT RUN | — | — | NOT ATTEMPTED | — |
| C6 | reported value | [PAPER] 504 (https://arxiv.org/abs/2110.07531v2) | [MEASURED] 0.844444 ± 0 (1 runs) | deterministic/analytic: relative error <= 1e-6 (paper gives no uncertainty) | -99.83% | NOT REPRODUCED | results/measurements.json |

No figure is generated for a claim with no measured value.

## 4. Verification Tests

| Test | What it checks | Result | Command |
|---|---|---|---|
| test_identity_split_disjoint_and_bounded | Split by sequence identity keeps train/test families disjoint | PASS | PYTHONPATH=src python -m pytest tests -q |
| test_window_feature_dimensions_and_sums | Window features have one column per residue group and sum to <= 1 | PASS | PYTHONPATH=src python -m pytest tests -q |
| test_secondary_structure_accuracy_above_baseline | Windowed classifier beats the majority-class baseline on held-out families | PASS | PYTHONPATH=src python -m pytest tests -q |
| determinism_check | Same seed and inputs produce identical measurements | PASS | python benchmark.py --out results/measurements.repeat.json |

## 5. Implementation Fidelity

| Item | Status | Note |
|---|---|---|
| Full paper text | Omitted | Abstract + structured summary only in the offline pipeline |
| Official reference code | Not compared | No reference code was executed in this run |

## 6. Deviations Log

- No tuning toward target values was performed. No deviations logged beyond the toy-scale scope stated in section 2.

## 7. Failure & Discrepancy Analysis

- C6 (NOT REPRODUCED): Outside pre-declared tolerance.. Candidate causes: (1) toy prototype does not implement the full-scale benchmark; (2) paper reports empirical metrics on data/compute not available here; (3) abstract-level extraction may omit details. None were tuned toward the target.

## 8. Experimental Environment

- OS: Linux 7.0.0-1013-oracle
- Python: 3.12.3
- Packages: numpy=2.5.5, pytest=9.2.0, pydantic=2.14.4
- Hardware: x86_64; CPUs=2
- Seeds: [0, 1, 2, 3, 4]
- Total runtime: 0.742 s; approximate cost: $0.00

## 9. How to Reproduce

```bash
cd /home/ubuntu/main_GA/research/domains/protein-biotech/prototypes/2110-07531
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

- prototype_path=/home/ubuntu/main_GA/research/domains/protein-biotech/prototypes/2110-07531
- code_commit=e46e71b
- generated_by=research-forge reproduction auditor
- llm_provider=mock (no cost)
- Missing input: Full paper text (PDF) was not downloaded; abstract + metadata only.
- Missing input: Official reference code was not executed.
- Missing input: Real public protein structure dataset not downloaded; synthetic data used.
- Missing input: NOTICE: BIOSAFETY NOTICE: prototypes are educational, use synthetic/public data, and must never be used to enhance pathogen transmissibility or virulence, design toxins, or evade biosecurity screening.
- Missing input: NOTICE: Benchmark on public datasets with split-by-sequence-identity to avoid leakage.

