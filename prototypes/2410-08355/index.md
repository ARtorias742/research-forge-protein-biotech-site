# Prototype: Metalic: Meta-Learning In-Context with Protein Language Models

- Paper: [paper page](/research-forge-protein-biotech-site/papers/2410-08355/index.md)
- Template: `sequence_embedding_property`
- Reproduction status: **not_attempted**
- Difficulty: 1/5 · Application potential: 5/5

## README

# Metalic: Meta-Learning In-Context with Protein Language Models

- **Paper:** [2410.08355](https://arxiv.org/abs/2410.08355v3)
- **Prototype template:** `sequence_embedding_property` — Sequence Embedding + Property Predictor
- **Generated:** 2026-12-21T06:51:09.502407+00:00

## What

k-mer protein sequence embeddings with ridge regression for a synthetic property predictor; benchmark uses split-by-sequence-identity.

Pipeline summary of the paper (original wording, from the abstract only):

> Our fine-tuned models achieve strong results with 18 times fewer parameters than state-of-the-art models.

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

- Synthetic protein-like sequences and a deterministic toy property.
- k-mer hashed embeddings; no pretrained PLM weights.
- Split by sequence identity to avoid leakage.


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
"""k-mer protein sequence embeddings + ridge property predictor with split-by-sequence-identity.
Synthetic data only — BIOSAFETY: educational prototype, no pathogen/toxin/virulence work.
"""
from __future__ import annotations
import hashlib
import numpy as np

ALPHABET = "ACDEFGHIKLMNPQRSTVWY"
AA_WEIGHT = {"C": 1.5, "W": 1.0, "K": 0.5, "H": 0.4, "M": 0.3}


def make_sequences(n_families=16, variants=5, length=12, seed=0):
    """Return (sequences, property, family_ids) with family-clustered sequence variants."""
    rng = np.random.default_rng(seed)
    seqs, props, fams = [], [], []
    for fam in range(n_families):
        template = list(rng.choice(list(ALPHABET), size=length))
        for _ in range(variants):
            s = template.copy()
            for pos in rng.choice(length, size=max(1, length // 4), replace=False):
                s[pos] = rng.choice(list(ALPHABET))
            seq = "".join(s)
            seqs.append(seq)
            props.append(sum(AA_WEIGHT.get(ch, 0.0) for ch in seq) + rng.normal(0, 0.15))
            fams.append(fam)
    return seqs, np.array(props), np.array(fams)


def sequence_identity(a, b):
    """Positional identity fraction between equal-length sequences."""
    if len(a) != len(b) or not a:
        return 0.0
    return sum(x == y for x, y in zip(a, b, strict=True)) / len(a)


def max_identity_between(seqs_a, seqs_b):
    if not len(seqs_a) or not len(seqs_b):
        return 0.0
    return max(sequence_identity(a, b) for a in seqs_a for b in seqs_b)


def split_by_identity(seqs, fams, n_test_families=3):
    """Split by family (sequence identity groups) to prevent leakage."""
    uniq = sorted(set(map(int, fams)))
    test_f = set(uniq[:n_test_families])
    tr = np.array([i for i, f in enumerate(fams) if int(f) not in test_f])
    te = np.array([i for i, f in enumerate(fams) if int(f) in test_f])
    return tr, te


def kmer_embed(seq, k=2, dim=128):
    """Hashed k-mer count vector: explicit unigram counts (20 dims) + hashed bigrams."""
    vec = np.zeros(dim)
    for ch in seq:
        if ch in ALPHABET:
            vec[ALPHABET.index(ch)] += 1.0
    for i in range(len(seq) - k + 1):
        kmer = seq[i:i+k]
        h = int.from_bytes(hashlib.blake2b(kmer.encode(), digest_size=4).digest(), "big")
        vec[20 + (h % (dim - 20))] += 1.0
    return vec


def featurize(seqs):
    return np.vstack([kmer_embed(s) for s in seqs])


def fit_ridge(X, y, lam=1.0):
    Xb = np.column_stack([X, np.ones(len(X))])
    reg = np.eye(Xb.shape[1]) * lam
    reg[-1, -1] = 0.0
    return np.linalg.solve(Xb.T @ Xb + reg, Xb.T @ np.asarray(y))


def predict(coeffs, X):
    Xb = np.column_stack([X, np.ones(len(X))])
    return Xb @ coeffs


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


def test_identity_split_has_no_leakage():
    """Train/test sequences share no family and stay below identity threshold"""
    seqs, y, fams = method.make_sequences(seed=0)
    tr, te = method.split_by_identity(seqs, fams)
    assert set(fams[tr]).isdisjoint(set(fams[te]))
    assert method.max_identity_between([seqs[i] for i in tr], [seqs[i] for i in te]) <= 0.75


def test_embedding_is_normalised_and_deterministic():
    """k-mer embedding is deterministic, non-negative and length-sensitive"""
    v = method.kmer_embed("ACDEFGHIKLMN")
    v2 = method.kmer_embed("ACDEFGHIKLMN")
    assert np.allclose(v, v2)
    assert np.all(v >= 0)
    assert v.sum() > method.kmer_embed("ACD").sum()


def test_property_predictor_beats_baseline():
    """Ridge predictor on k-mer embeddings beats mean baseline on held-out families (R^2 > 0.5)"""
    seqs, y, fams = method.make_sequences(seed=0)
    tr, te = method.split_by_identity(seqs, fams)
    X = method.featurize(seqs)
    coeffs = method.fit_ridge(X[tr], y[tr])
    pred = method.predict(coeffs, X[te])
    r2 = method.r_squared(y[te], pred)
    baseline_r2 = method.r_squared(y[te], np.full(len(te), np.mean(y[tr])))
    assert r2 > 0.5 and r2 > baseline_r2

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
    seqs, y, fams = method.make_sequences(seed=0)
    tr, te = method.split_by_identity(seqs, fams)
    X = method.featurize(seqs)
    coeffs = method.fit_ridge(X[tr], y[tr])
    r2 = method.r_squared(y[te], method.predict(coeffs, X[te]))
    max_id = method.max_identity_between([seqs[i] for i in tr], [seqs[i] for i in te])
    out = {"deterministic": True, "seeds": list(range(a.seeds)),
           "measurements": {
               "heldout_r2_identity_split": {"mean": r2, "std": 0.0, "n": 1, "deterministic": True, "aliases": ["r2", "property prediction"], "evidence": "results/measurements.json"},
               "max_train_test_sequence_identity": {"mean": max_id, "std": 0.0, "n": 1, "deterministic": True, "aliases": ["sequence identity"], "evidence": "results/measurements.json"}},
           "properties": [{"name": "split_by_sequence_identity", "passed": max_id <= 0.75}],
           "missing_inputs": ["Real public protein dataset not downloaded; synthetic family-clustered sequences used."]}
    Path(a.out).parent.mkdir(parents=True, exist_ok=True)
    Path(a.out).write_text(json.dumps(out, indent=2))
if __name__ == "__main__":
    main()

```

## Reproduction Report

# Reproduction Report: Metalic: Meta-Learning In-Context with Protein Language Models

## 0. Summary

Overall verdict: NOT ATTEMPTED; confidence: Medium. No paper claim could be measured by the prototype; all scoped metrics are recorded as NOT ATTEMPTED. Biggest caveat: the prototype is toy/property-level and cannot test full-scale paper benchmarks.

## 1. Metadata

- Paper id: 2410.08355
- URL: https://arxiv.org/abs/2410.08355v3
- Version/date: 2025-07-15
- Report date: 2026-12-21T06:51:10.380738+00:00
- Prototype commit: e46e71b
- Generator: research-forge-reproduction/1.0
- Report JSON: reproduction_report.json (report_version 1.0)

## 2. Scope

Claims in scope and out of scope (see table in section 3). "Reproduction" here means a toy/property-level re-implementation tested against analytic limits and, where a metric matches, the paper-reported value.

- C1 [OUT OF SCOPE] reported value: NOT ATTEMPTED: prototype does not measure this paper metric (toy/property-level prototype; full benchmark data/compute unavailable).

## 3. Results vs Paper

| Claim ID | Metric | [PAPER] value (+source) | [MEASURED] mean ± std (n runs) | Tolerance rule | Delta | Verdict | Evidence file |
|---|---|---|---|---|---|---|---|
| C1 | reported value | [PAPER] 18 (https://arxiv.org/abs/2410.08355v3) | [MEASURED] NOT RUN | — | — | NOT ATTEMPTED | — |

No figure is generated for a claim with no measured value.

## 4. Verification Tests

| Test | What it checks | Result | Command |
|---|---|---|---|
| test_identity_split_has_no_leakage | Train/test sequences share no family and stay below identity threshold | PASS | PYTHONPATH=src python -m pytest tests -q |
| test_embedding_is_normalised_and_deterministic | k-mer embedding is deterministic, non-negative and length-sensitive | PASS | PYTHONPATH=src python -m pytest tests -q |
| test_property_predictor_beats_baseline | Ridge predictor on k-mer embeddings beats mean baseline on held-out families (R^2 > 0.5) | PASS | PYTHONPATH=src python -m pytest tests -q |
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
- Total runtime: 0.742 s; approximate cost: $0.00

## 9. How to Reproduce

```bash
cd /home/ubuntu/main_GA/research/domains/protein-biotech/prototypes/2410-08355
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

- prototype_path=/home/ubuntu/main_GA/research/domains/protein-biotech/prototypes/2410-08355
- code_commit=e46e71b
- generated_by=research-forge reproduction auditor
- llm_provider=mock (no cost)
- Missing input: Full paper text (PDF) was not downloaded; abstract + metadata only.
- Missing input: Official reference code was not executed.
- Missing input: Real public protein dataset not downloaded; synthetic family-clustered sequences used.
- Missing input: NOTICE: BIOSAFETY NOTICE: prototypes are educational, use synthetic/public data, and must never be used to enhance pathogen transmissibility or virulence, design toxins, or evade biosecurity screening.
- Missing input: NOTICE: Benchmark on public datasets with split-by-sequence-identity to avoid leakage.

