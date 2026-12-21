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

## Prototype

- Status: **not_attempted** · Template: `sequence_embedding_property`
- [Prototype page](/research-forge-protein-biotech-site/prototypes/2410-08355/index.md)
- [REPRODUCTION_REPORT.md](/research-forge-protein-biotech-site/prototypes/2410-08355/index.md#reproduction-report)
