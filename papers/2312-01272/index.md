# Multiscale Topology in Interactomic Network: From Transcriptome to Antiaddiction Drug Repurposing

- Paper: [2312.01272](https://arxiv.org/abs/2312.01272v1)
- Authors: Hongyan Du, Guo-Wei Wei, Tingjun Hou
- Published: 2023-12-03 · Venue: unknown
- Citations: 0 (0 influential)
- Rank: #8 · Score: 0.0785
- Topics: Docking & Drug Discovery, Synthetic Biology, Single-Cell Analysis

## Abstract

The escalating drug addiction crisis in the United States underscores the urgent need for innovative therapeutic strategies. This study embarked on an innovative and rigorous strategy to unearth potential drug repurposing candidates for opioid and cocaine addiction treatment, bridging the gap between transcriptomic data analysis and drug discovery. We initiated our approach by conducting differential gene expression analysis on addiction-related transcriptomic data to identify key genes. We propose a novel topological differentiation to identify key genes from a protein-protein interaction (PPI) network derived from DEGs. This method utilizes persistent Laplacians to accurately single out pivotal nodes within the network, conducting this analysis in a multiscale manner to ensure high reliability. Through rigorous literature validation, pathway analysis, and data-availability scrutiny, we identified three pivotal molecular targets, mTOR, mGluR5, and NMDAR, for drug repurposing from DrugBank. We crafted machine learning models employing two natural language processing (NLP)-based embeddings and a traditional 2D fingerprint, which demonstrated robust predictive ability in gauging binding affinities of DrugBank compounds to selected targets. Furthermore, we elucidated the interactions of promising drugs with the targets and evaluated their drug-likeness. This study delineates a multi-faceted and comprehensive analytical framework, amalgamating bioinformatics, topological data analysis and machine learning, for drug repurposing in addiction treatment, setting the stage for subsequent experimental validation. The versatility of the methods we developed allows for applications across a range of diseases and transcriptomic datasets.

## Summary (pipeline, original wording)

- **Problem:** The escalating drug addiction crisis in the United States underscores the urgent need for innovative therapeutic strategies.
- **Method:** We propose a novel topological differentiation to identify key genes from a protein-protein interaction (PPI) network derived from DEGs.
- **Key result:** Through rigorous literature validation, pathway analysis, and data-availability scrutiny, we identified three pivotal molecular targets, mTOR, mGluR5, and NMDAR, for drug repurposing from DrugBank.
- **Claimed novelty:** We propose a novel topological differentiation to identify key genes from a protein-protein interaction (PPI) network derived from DEGs.
- **Confidence:** 0.75
- **Unsupported claims flagged:** none
- **Assumptions:** This study delineates a multi-faceted and comprehensive analytical framework, amalgamating bioinformatics, topological data analysis and machine learning, for drug repurposing in addiction treatment, setting the stage for subsequent experimental validation.
- **Limitations:** Not explicitly stated in the abstract.
- **Datasets:** none
- **Equations (LaTeX):** none
- **Source:** https://arxiv.org/abs/2312.01272v1

## Buildability

- Method family: ligand_property
- Reproducibility difficulty: 4/5 — baseline: method requires re-implementation from the abstract; +1: no code link found; -1: matches a domain prototype template (ligand_property); +1: no reported numeric results in the abstract
- Application potential: 4/5 — baseline: potential for adaptation is plausible but unverified; +1: aligned with a practical prototype template (ligand_property); +1: practical cues: application
- Compute: CPU-sufficient prototype; original compute not fully specified in the abstract.
- Algorithm steps: We initiated our approach by conducting differential gene expression analysis on addiction-related transcriptomic data to identify key genes.; We propose a novel topological differentiation to identify key genes from a protein-protein interaction (PPI) network derived from DEGs.; Through rigorous literature validation, pathway analysis, and data-availability scrutiny, we identified three pivotal molecular targets, mTOR, mGluR5, and NMDAR, for drug repurposing from DrugBank.; We crafted machine learning models employing two natural language processing (NLP)-based embeddings and a traditional 2D fingerprint, which demonstrated robust predictive ability in gauging binding affinities of DrugBank; Furthermore, we elucidated the interactions of promising drugs with the targets and evaluated their drug-likeness.; The versatility of the methods we developed allows for applications across a range of diseases and transcriptomic datasets.
- Inputs: paper abstract and metadata; toy/synthetic inputs per template ligand_property
- Outputs: measured properties / benchmark results; REPRODUCTION_REPORT.md
