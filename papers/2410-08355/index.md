# Metalic: Meta-Learning In-Context with Protein Language Models

- Paper: [2410.08355](https://arxiv.org/abs/2410.08355v3)
- Authors: Jacob Beck, Shikha Surana, Manus McAuliffe, Oliver Bent, Thomas D. Barrett, Juan Jose Garau Luis, Paul Duckworth
- Published: 2024-10-10 · Venue: The Thirteenth International Conference on Learning Representations (ICLR 2025)
- Citations: 0 (0 influential)
- Rank: #1 · Score: 0.2779
- Topics: Protein Language Models, Protein Design, Genomics

## Abstract

Predicting the biophysical and functional properties of proteins is essential for in silico protein design. Machine learning has emerged as a promising technique for such prediction tasks. However, the relative scarcity of in vitro annotations means that these models often have little, or no, specific data on the desired fitness prediction task. As a result of limited data, protein language models (PLMs) are typically trained on general protein sequence modeling tasks, and then fine-tuned, or applied zero-shot, to protein fitness prediction. When no task data is available, the models make strong assumptions about the correlation between the protein sequence likelihood and fitness scores. In contrast, we propose meta-learning over a distribution of standard fitness prediction tasks, and demonstrate positive transfer to unseen fitness prediction tasks. Our method, called Metalic (Meta-Learning In-Context), uses in-context learning and fine-tuning, when data is available, to adapt to new tasks. Crucially, fine-tuning enables considerable generalization, even though it is not accounted for during meta-training. Our fine-tuned models achieve strong results with 18 times fewer parameters than state-of-the-art models. Moreover, our method sets a new state-of-the-art in low-data settings on ProteinGym, an established fitness-prediction benchmark. Due to data scarcity, we believe meta-learning will play a pivotal role in advancing protein engineering.

## Summary (pipeline, original wording)

- **Problem:** However, the relative scarcity of in vitro annotations means that these models often have little, or no, specific data on the desired fitness prediction task.
- **Method:** In contrast, we propose meta-learning over a distribution of standard fitness prediction tasks, and demonstrate positive transfer to unseen fitness prediction tasks.
- **Key result:** Our fine-tuned models achieve strong results with 18 times fewer parameters than state-of-the-art models.
- **Claimed novelty:** Our method, called Metalic (Meta-Learning In-Context), uses in-context learning and fine-tuning, when data is available, to adapt to new tasks.
- **Confidence:** 0.95
- **Unsupported claims flagged:** none
- **Assumptions:** When no task data is available, the models make strong assumptions about the correlation between the protein sequence likelihood and fitness scores.; Moreover, our method sets a new state-of-the-art in low-data settings on ProteinGym, an established fitness-prediction benchmark.
- **Limitations:** However, the relative scarcity of in vitro annotations means that these models often have little, or no, specific data on the desired fitness prediction task.
- **Datasets:** none
- **Equations (LaTeX):** none
- **Source:** https://arxiv.org/abs/2410.08355v3
- **Key numbers:**
  - 18 reported value — Our fine-tuned models achieve strong results with 18 times fewer parameters than state-of-the-art models. (source: https://arxiv.org/abs/2410.08355v3)

## Buildability

- Method family: sequence_embedding_property
- Reproducibility difficulty: 1/5 — baseline: method requires re-implementation from the abstract; -1: code link found in metadata; -1: matches a domain prototype template (sequence_embedding_property)
- Application potential: 5/5 — baseline: potential for adaptation is plausible but unverified; +1: existing code lowers adoption cost; +1: aligned with a practical prototype template (sequence_embedding_property); +1: practical cues: design, benchmark, prediction
- Compute: CPU-sufficient prototype; original compute not fully specified in the abstract.
- Algorithm steps: As a result of limited data, protein language models (PLMs) are typically trained on general protein sequence modeling tasks, and then fine-tuned, or applied zero-shot, to protein fitness prediction.; In contrast, we propose meta-learning over a distribution of standard fitness prediction tasks, and demonstrate positive transfer to unseen fitness prediction tasks.; Due to data scarcity, we believe meta-learning will play a pivotal role in advancing protein engineering.
- Inputs: paper abstract and metadata; toy/synthetic inputs per template sequence_embedding_property
- Outputs: measured properties / benchmark results; REPRODUCTION_REPORT.md

## Implementation

- Status: **not_attempted** · Template: `sequence_embedding_property`
- Files: `README.md`, `benchmark.py`, `demo.ipynb`, `requirements.txt`, `src/method.py`, `tests/test_method.py`
- [Prototype & source code](/research-forge-protein-biotech-site/prototypes/2410-08355/index.md)
- [REPRODUCTION_REPORT.md](/research-forge-protein-biotech-site/prototypes/2410-08355/index.md#reproduction-report)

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
