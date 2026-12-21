# Integrating Chemical Language and Molecular Graph in Multimodal Fused Deep Learning for Drug Property Prediction

- Paper: [2312.17495](https://arxiv.org/abs/2312.17495v2)
- Authors: Xiaohua Lu, Liangxu Xie, Lei Xu, Rongzhi Mao, Shan Chang, Xiaojun Xu
- Published: 2023-12-29 · Venue: unknown
- Citations: 0 (0 influential)
- Rank: #7 · Score: 0.0887
- Topics: Docking & Drug Discovery, Structure Prediction, Protein Language Models

## Abstract

Accurately predicting molecular properties is a challenging but essential task in drug discovery. Recently, many mono-modal deep learning methods have been successfully applied to molecular property prediction. However, the inherent limitation of mono-modal learning arises from relying solely on one modality of molecular representation, which restricts a comprehensive understanding of drug molecules and hampers their resilience against data noise. To overcome the limitations, we construct multimodal deep learning models to cover different molecular representations. We convert drug molecules into three molecular representations, SMILES-encoded vectors, ECFP fingerprints, and molecular graphs. To process the modal information, Transformer-Encoder, bi-directional gated recurrent units (BiGRU), and graph convolutional network (GCN) are utilized for feature learning respectively, which can enhance the model capability to acquire complementary and naturally occurring bioinformatics information. We evaluated our triple-modal model on six molecule datasets. Different from bi-modal learning models, we adopt five fusion methods to capture the specific features and leverage the contribution of each modal information better. Compared with mono-modal models, our multimodal fused deep learning (MMFDL) models outperform single models in accuracy, reliability, and resistance capability against noise. Moreover, we demonstrate its generalization ability in the prediction of binding constants for protein-ligand complex molecules in the refined set of PDBbind. The advantage of the multimodal model lies in its ability to process diverse sources of data using proper models and suitable fusion methods, which would enhance the noise resistance of the model while obtaining data diversity.

## Summary (pipeline, original wording)

- **Problem:** However, the inherent limitation of mono-modal learning arises from relying solely on one modality of molecular representation, which restricts a comprehensive understanding of drug molecules and hampers their resilience against data noise.
- **Method:** Recently, many mono-modal deep learning methods have been successfully applied to molecular property prediction.
- **Key result:** Compared with mono-modal models, our multimodal fused deep learning (MMFDL) models outperform single models in accuracy, reliability, and resistance capability against noise.
- **Claimed novelty:** Novelty is not explicitly claimed in the abstract.
- **Confidence:** 0.708
- **Unsupported claims flagged:** claimed_novelty: little lexical support in abstract
- **Assumptions:** Not explicitly stated in the abstract.
- **Limitations:** However, the inherent limitation of mono-modal learning arises from relying solely on one modality of molecular representation, which restricts a comprehensive understanding of drug molecules and hampers their resilience against data noise.; To overcome the limitations, we construct multimodal deep learning models to cover different molecular representations.
- **Datasets:** none
- **Equations (LaTeX):** none
- **Source:** https://arxiv.org/abs/2312.17495v2

## Buildability

- Method family: ligand_property
- Reproducibility difficulty: 4/5 — baseline: method requires re-implementation from the abstract; +1: no code link found; -1: matches a domain prototype template (ligand_property); +1: no reported numeric results in the abstract
- Application potential: 4/5 — baseline: potential for adaptation is plausible but unverified; +1: aligned with a practical prototype template (ligand_property); +1: practical cues: prediction
- Compute: CPU-sufficient prototype; original compute not fully specified in the abstract.
- Algorithm steps: To overcome the limitations, we construct multimodal deep learning models to cover different molecular representations.; We convert drug molecules into three molecular representations, SMILES-encoded vectors, ECFP fingerprints, and molecular graphs.; We evaluated our triple-modal model on six molecule datasets.; Different from bi-modal learning models, we adopt five fusion methods to capture the specific features and leverage the contribution of each modal information better.; Moreover, we demonstrate its generalization ability in the prediction of binding constants for protein-ligand complex molecules in the refined set of PDBbind.
- Inputs: paper abstract and metadata; toy/synthetic inputs per template ligand_property
- Outputs: measured properties / benchmark results; REPRODUCTION_REPORT.md

## Implementation

- Status: **not_attempted** · Template: `ligand_property`
- Files: `README.md`, `benchmark.py`, `demo.ipynb`, `requirements.txt`, `src/method.py`, `tests/test_method.py`
- [Prototype & source code](/research-forge-protein-biotech-site/prototypes/2312-17495/index.md)
- [REPRODUCTION_REPORT.md](/research-forge-protein-biotech-site/prototypes/2312-17495/index.md#reproduction-report)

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
