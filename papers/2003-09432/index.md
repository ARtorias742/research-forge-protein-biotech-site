# Distinguishing Cell Phenotype Using Cell Epigenotype

- Paper: [2003.09432](https://arxiv.org/abs/2003.09432v1)
- Authors: Thomas P. Wytock, Adilson E. Motter
- Published: 2020-03-20 · Venue: Science Advances 6(12): eaax7798 (2020)
- Citations: 0 (0 influential)
- Rank: #4 · Score: 0.1449
- Topics: Single-Cell Analysis

## Abstract

The relationship between microscopic observations and macroscopic behavior is a fundamental open question in biophysical systems. Here, we develop a unified approach that---in contrast with existing methods---predicts cell type from macromolecular data even when accounting for the scale of human tissue diversity and limitations in the available data. We achieve these benefits by applying a k-nearest-neighbors algorithm after projecting our data onto the eigenvectors of the correlation matrix inferred from many observations of gene expression or chromatin conformation. Our approach identifies variations in epigenotype that impact cell type, thereby supporting the cell type attractor hypothesis and representing the first step toward model-independent control strategies in biological systems.

## Summary (pipeline, original wording)

- **Problem:** The relationship between microscopic observations and macroscopic behavior is a fundamental open question in biophysical systems.
- **Method:** Here, we develop a unified approach that---in contrast with existing methods---predicts cell type from macromolecular data even when accounting for the scale of human tissue diversity and limitations in the available data.
- **Key result:** We achieve these benefits by applying a k-nearest-neighbors algorithm after projecting our data onto the eigenvectors of the correlation matrix inferred from many observations of gene expression or chromatin conformation.
- **Claimed novelty:** Our approach identifies variations in epigenotype that impact cell type, thereby supporting the cell type attractor hypothesis and representing the first step toward model-independent control strategies in biological systems.
- **Confidence:** 0.75
- **Unsupported claims flagged:** none
- **Assumptions:** Not explicitly stated in the abstract.
- **Limitations:** Here, we develop a unified approach that---in contrast with existing methods---predicts cell type from macromolecular data even when accounting for the scale of human tissue diversity and limitations in the available data.
- **Datasets:** none
- **Equations (LaTeX):** none
- **Source:** https://arxiv.org/abs/2003.09432v1

## Buildability

- Method family: scrna_clustering
- Reproducibility difficulty: 4/5 — baseline: method requires re-implementation from the abstract; +1: no code link found; -1: matches a domain prototype template (scrna_clustering); +1: no reported numeric results in the abstract
- Application potential: 4/5 — baseline: potential for adaptation is plausible but unverified; +1: aligned with a practical prototype template (scrna_clustering); +1: practical cues: control
- Compute: CPU-sufficient prototype; original compute not fully specified in the abstract.
- Algorithm steps: Here, we develop a unified approach that---in contrast with existing methods---predicts cell type from macromolecular data even when accounting for the scale of human tissue diversity and limitations in the available dat; We achieve these benefits by applying a k-nearest-neighbors algorithm after projecting our data onto the eigenvectors of the correlation matrix inferred from many observations of gene expression or chromatin conformation; Our approach identifies variations in epigenotype that impact cell type, thereby supporting the cell type attractor hypothesis and representing the first step toward model-independent control strategies in biological sys
- Inputs: paper abstract and metadata; toy/synthetic inputs per template scrna_clustering
- Outputs: measured properties / benchmark results; REPRODUCTION_REPORT.md

## Implementation

- Status: **not_attempted** · Template: `scrna_clustering`
- Files: `README.md`, `benchmark.py`, `demo.ipynb`, `requirements.txt`, `src/method.py`, `tests/test_method.py`
- [Prototype & source code](/research-forge-protein-biotech-site/prototypes/2003-09432/index.md)
- [REPRODUCTION_REPORT.md](/research-forge-protein-biotech-site/prototypes/2003-09432/index.md#reproduction-report)

```python
"""Synthetic single-cell RNA-seq normalization, variable-gene selection, k-means clustering
and Adjusted Rand Index evaluation. Synthetic data only — educational workflow.
"""
from __future__ import annotations
import numpy as np


def make_counts(n_cells=60, n_genes=30, n_types=3, seed=0):
    rng = np.random.default_rng(seed)
    types = np.repeat(np.arange(n_types), n_cells // n_types)
    if len(types) < n_cells:
        types = np.concatenate([types, [n_types - 1] * (n_cells - len(types))])
    base = rng.gamma(shape=1.5, scale=2.0, size=(n_cells, n_genes))
    markers = [0, 1, 2]
    for c in range(n_cells):
        t = types[c]
        base[c, markers[t] * 5: markers[t] * 5 + 5] += 12.0
    counts = rng.poisson(base).astype(float)
    return counts, types


def normalize_log1p(counts):
    lib = counts.sum(axis=1, keepdims=True)
    lib[lib == 0] = 1.0
    return np.log1p(counts / lib * np.median(lib.sum(axis=1)))


def select_variable_genes(X, n_genes=10):
    var = X.var(axis=0)
    idx = np.argsort(var)[::-1][:n_genes]
    return X[:, idx]


def kmeans(X, k=3, seed=0, iterations=50):
    rng = np.random.default_rng(seed)
    # deterministic k-means++-style init
    centers = [X[rng.integers(len(X))]]
    for _ in range(1, k):
        d = np.min(np.stack([np.sum((X - c) ** 2, axis=1) for c in centers]), axis=0)
        probs = d / d.sum() if d.sum() > 0 else np.ones(len(X)) / len(X)
        centers.append(X[rng.choice(len(X), p=probs)])
    centers = np.array(centers)
    labels = np.zeros(len(X), dtype=int)
    for _ in range(iterations):
        dists = np.stack([np.sum((X - c) ** 2, axis=1) for c in centers], axis=1)
        new_labels = np.argmin(dists, axis=1)
        if np.array_equal(new_labels, labels):
            break
        labels = new_labels
        for j in range(k):
            members = X[labels == j]
            if len(members):
                centers[j] = members.mean(axis=0)
    return labels, centers


def adjusted_rand_index(a, b):
    a = np.asarray(a); b = np.asarray(b)
    n = len(a)
    if n < 2:
        return 1.0
    comb = lambda x: x * (x - 1) / 2.0
    # contingency table
    classes_a = sorted(set(a.tolist())); classes_b = sorted(set(b.tolist()))
    table = np.array([[np.sum((a == ca) & (b == cb)) for cb in classes_b] for ca in classes_a])
    sum_ij = float(np.sum(comb(table)))
    sum_i = float(np.sum(comb(table.sum(axis=1))))
    sum_j = float(np.sum(comb(table.sum(axis=0))))
    total = comb(n)
    expected = sum_i * sum_j / total if total > 0 else 0.0
    max_index = 0.5 * (sum_i + sum_j)
    denom = max_index - expected
    return 1.0 if denom == 0 else (sum_ij - expected) / denom


def pipeline(seed=0):
    counts, types = make_counts(seed=seed)
    X = normalize_log1p(counts)
    X = select_variable_genes(X, 10)
    X = (X - X.mean(axis=0)) / (X.std(axis=0) + 1e-9)
    labels, _centers = kmeans(X, k=3, seed=seed)
    return adjusted_rand_index(types, labels), labels, types
```
