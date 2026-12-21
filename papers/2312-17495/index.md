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

## Prototype

- Status: **not_attempted** · Template: `ligand_property`
- [Prototype page](/research-forge-protein-biotech-site/prototypes/2312-17495/index.md)
- [REPRODUCTION_REPORT.md](/research-forge-protein-biotech-site/prototypes/2312-17495/index.md#reproduction-report)
