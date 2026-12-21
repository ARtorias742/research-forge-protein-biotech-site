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

## Prototype

- Status: **not_attempted** · Template: `scrna_clustering`
- [Prototype page](/research-forge-protein-biotech-site/prototypes/2003-09432/index.md)
- [REPRODUCTION_REPORT.md](/research-forge-protein-biotech-site/prototypes/2003-09432/index.md#reproduction-report)
