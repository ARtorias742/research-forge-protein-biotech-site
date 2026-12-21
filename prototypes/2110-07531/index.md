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

