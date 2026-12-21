# Deep learning models for predicting RNA degradation via dual crowdsourcing

- Paper: [2110.07531](https://arxiv.org/abs/2110.07531v2)
- Authors: Hannah K. Wayment-Steele, Wipapat Kladwang, Andrew M. Watkins, Do Soon Kim, Bojan Tunguz, Walter Reade, Maggie Demkin, Jonathan Romano, Roger Wellington-Oguri, John J. Nicol, Jiayang Gao, Kazuki Onodera, Kazuki Fujikawa, Hanfei Mao, Gilles Vandewiele, Michele Tinti, Bram Steenwinckel, Takuya Ito, Taiga Noumi, Shujun He, Keiichiro Ishi, Youhan Lee, Fatih Öztürk, Anthony Chiu, Emin Öztürk, Karim Amer, Mohamed Fares, Eterna Participants, Rhiju Das
- Published: 2021-10-14 · Venue: unknown
- Citations: 0 (0 influential)
- Rank: #13 · Score: 0.0480
- Topics: Docking & Drug Discovery, Genomics, Structure Prediction

## Abstract

Messenger RNA-based medicines hold immense potential, as evidenced by their rapid deployment as COVID-19 vaccines. However, worldwide distribution of mRNA molecules has been limited by their thermostability, which is fundamentally limited by the intrinsic instability of RNA molecules to a chemical degradation reaction called in-line hydrolysis. Predicting the degradation of an RNA molecule is a key task in designing more stable RNA-based therapeutics. Here, we describe a crowdsourced machine learning competition ("Stanford OpenVaccine") on Kaggle, involving single-nucleotide resolution measurements on 6043 102-130-nucleotide diverse RNA constructs that were themselves solicited through crowdsourcing on the RNA design platform Eterna. The entire experiment was completed in less than 6 months, and 41% of nucleotide-level predictions from the winning model were within experimental error of the ground truth measurement. Furthermore, these models generalized to blindly predicting orthogonal degradation data on much longer mRNA molecules (504-1588 nucleotides) with improved accuracy compared to previously published models. Top teams integrated natural language processing architectures and data augmentation techniques with predictions from previous dynamic programming models for RNA secondary structure. These results indicate that such models are capable of representing in-line hydrolysis with excellent accuracy, supporting their use for designing stabilized messenger RNAs. The integration of two crowdsourcing platforms, one for data set creation and another for machine learning, may be fruitful for other urgent problems that demand scientific discovery on rapid timescales.

## Summary (pipeline, original wording)

- **Problem:** However, worldwide distribution of mRNA molecules has been limited by their thermostability, which is fundamentally limited by the intrinsic instability of RNA molecules to a chemical degradation reaction called in-line hydrolysis.
- **Method:** However, worldwide distribution of mRNA molecules has been limited by their thermostability, which is fundamentally limited by the intrinsic instability of RNA molecules to a chemical degradation reaction called in-line hydrolysis.
- **Key result:** Messenger RNA-based medicines hold immense potential, as evidenced by their rapid deployment as COVID-19 vaccines.
- **Claimed novelty:** Novelty is not explicitly claimed in the abstract.
- **Confidence:** 0.908
- **Unsupported claims flagged:** claimed_novelty: little lexical support in abstract
- **Assumptions:** Not explicitly stated in the abstract.
- **Limitations:** However, worldwide distribution of mRNA molecules has been limited by their thermostability, which is fundamentally limited by the intrinsic instability of RNA molecules to a chemical degradation reaction called in-line hydrolysis.
- **Datasets:** none
- **Equations (LaTeX):** none
- **Source:** https://arxiv.org/abs/2110.07531v2
- **Key numbers:**
  - 19 reported value — Messenger RNA-based medicines hold immense potential, as evidenced by their rapid deployment as COVID-19 vaccines. (source: https://arxiv.org/abs/2110.07531v2)
  - 6043 reported value — Here, we describe a crowdsourced machine learning competition ("Stanford OpenVaccine") on Kaggle, involving single-nucleotide resolution measurements on 6043 102-130-nucleotide diverse RNA constructs  (source: https://arxiv.org/abs/2110.07531v2)
  - 102 reported value — Here, we describe a crowdsourced machine learning competition ("Stanford OpenVaccine") on Kaggle, involving single-nucleotide resolution measurements on 6043 102-130-nucleotide diverse RNA constructs  (source: https://arxiv.org/abs/2110.07531v2)
  - 130 reported value — Here, we describe a crowdsourced machine learning competition ("Stanford OpenVaccine") on Kaggle, involving single-nucleotide resolution measurements on 6043 102-130-nucleotide diverse RNA constructs  (source: https://arxiv.org/abs/2110.07531v2)
  - 41 reported value (%) — The entire experiment was completed in less than 6 months, and 41% of nucleotide-level predictions from the winning model were within experimental error of the ground truth measurement. (source: https://arxiv.org/abs/2110.07531v2)
  - 504 reported value — Furthermore, these models generalized to blindly predicting orthogonal degradation data on much longer mRNA molecules (504-1588 nucleotides) with improved accuracy compared to previously published mod (source: https://arxiv.org/abs/2110.07531v2)

## Buildability

- Method family: secondary_structure
- Reproducibility difficulty: 3/5 — baseline: method requires re-implementation from the abstract; +1: no code link found; -1: matches a domain prototype template (secondary_structure)
- Application potential: 4/5 — baseline: potential for adaptation is plausible but unverified; +1: aligned with a practical prototype template (secondary_structure); +1: practical cues: design, deploy, prediction
- Compute: CPU-sufficient prototype; original compute not fully specified in the abstract.
- Algorithm steps: Messenger RNA-based medicines hold immense potential, as evidenced by their rapid deployment as COVID-19 vaccines.; However, worldwide distribution of mRNA molecules has been limited by their thermostability, which is fundamentally limited by the intrinsic instability of RNA molecules to a chemical degradation reaction called in-line ; Here, we describe a crowdsourced machine learning competition ("Stanford OpenVaccine") on Kaggle, involving single-nucleotide resolution measurements on 6043 102-130-nucleotide diverse RNA constructs that were themselves
- Inputs: paper abstract and metadata; toy/synthetic inputs per template secondary_structure
- Outputs: measured properties / benchmark results; REPRODUCTION_REPORT.md

## Implementation

- Status: **failed** · Template: `secondary_structure`
- Files: `README.md`, `benchmark.py`, `demo.ipynb`, `requirements.txt`, `src/method.py`, `tests/test_method.py`
- [Prototype & source code](/research-forge-protein-biotech-site/prototypes/2110-07531/index.md)
- [REPRODUCTION_REPORT.md](/research-forge-protein-biotech-site/prototypes/2110-07531/index.md#reproduction-report)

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
