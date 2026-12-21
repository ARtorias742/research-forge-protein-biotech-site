# Prototype: mdRNAcat: A Molecular Dynamics RNA Catalog of REST2 Conformational Ensembles

- Paper: [paper page](/research-forge-protein-biotech-site/papers/2610-35204/index.md)
- Template: `md_toy`
- Reproduction status: **not_attempted**
- Difficulty: 3/5 · Application potential: 4/5

## README

# mdRNAcat: A Molecular Dynamics RNA Catalog of REST2 Conformational Ensembles

- **Paper:** [2610.35204](https://arxiv.org/abs/2610.35204v2)
- **Prototype template:** `md_toy` — Toy Molecular Dynamics
- **Generated:** 2026-12-21T06:51:10.398729+00:00

## What

Velocity-Verlet integration of a toy Lennard-Jones dimer/chain with energy-conservation checks.

Pipeline summary of the paper (original wording, from the abstract only):

> Here, we introduce mdRNAcat, a curated dataset of all-atom molecular dynamics (MD) simulations of 48 RNA systems selected to promote sequence diversity.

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

- Dimensionless Lennard-Jones units.
- Velocity-Verlet integrator with small timestep.
- Energy conservation checked in unit tests.


## Tool stack (domain)

Biopython, RDKit, OpenMM, PyTorch, ESM/OpenFold wrappers (optional, check licenses), scanpy

## Notices

- BIOSAFETY NOTICE: prototypes are educational, use synthetic/public data, and must never be used to enhance pathogen transmissibility or virulence, design toxins, or evade biosecurity screening.
- Benchmark on public datasets with split-by-sequence-identity to avoid leakage.
- BIOSAFETY: educational physics simulation only; no biological or chemical protocols.


## Reproduction status

See `REPRODUCTION_REPORT.md`. Verdicts are generated only from measured artifacts
and pre-declared tolerances; out-of-scope paper claims are marked NOT ATTEMPTED.


## Reproduction Report

# Reproduction Report: mdRNAcat: A Molecular Dynamics RNA Catalog of REST2 Conformational Ensembles

## 0. Summary

Overall verdict: NOT ATTEMPTED; confidence: Medium. No paper claim could be measured by the prototype; all scoped metrics are recorded as NOT ATTEMPTED. Biggest caveat: the prototype is toy/property-level and cannot test full-scale paper benchmarks.

## 1. Metadata

- Paper id: 2610.35204
- URL: https://arxiv.org/abs/2610.35204v2
- Version/date: 2026-10-27
- Report date: 2026-12-21T06:51:11.449351+00:00
- Prototype commit: e46e71b
- Generator: research-forge-reproduction/1.0
- Report JSON: reproduction_report.json (report_version 1.0)

## 2. Scope

Claims in scope and out of scope (see table in section 3). "Reproduction" here means a toy/property-level re-implementation tested against analytic limits and, where a metric matches, the paper-reported value.

- C1 [OUT OF SCOPE] reported value: NOT ATTEMPTED: prototype does not measure this paper metric (toy/property-level prototype; full benchmark data/compute unavailable).
- C2 [OUT OF SCOPE] reported value: NOT ATTEMPTED: prototype does not measure this paper metric (toy/property-level prototype; full benchmark data/compute unavailable).
- C3 [OUT OF SCOPE] reported value: NOT ATTEMPTED: prototype does not measure this paper metric (toy/property-level prototype; full benchmark data/compute unavailable).
- C4 [OUT OF SCOPE] reported value: NOT ATTEMPTED: prototype does not measure this paper metric (toy/property-level prototype; full benchmark data/compute unavailable).
- C5 [OUT OF SCOPE] reported value: NOT ATTEMPTED: prototype does not measure this paper metric (toy/property-level prototype; full benchmark data/compute unavailable).

## 3. Results vs Paper

| Claim ID | Metric | [PAPER] value (+source) | [MEASURED] mean ± std (n runs) | Tolerance rule | Delta | Verdict | Evidence file |
|---|---|---|---|---|---|---|---|
| C1 | reported value | [PAPER] 48 (https://arxiv.org/abs/2610.35204v2) | [MEASURED] NOT RUN | — | — | NOT ATTEMPTED | — |
| C2 | reported value | [PAPER] 32 (https://arxiv.org/abs/2610.35204v2) | [MEASURED] NOT RUN | — | — | NOT ATTEMPTED | — |
| C3 | reported value | [PAPER] 200 (https://arxiv.org/abs/2610.35204v2) | [MEASURED] NOT RUN | — | — | NOT ATTEMPTED | — |
| C4 | reported value | [PAPER] 300 (https://arxiv.org/abs/2610.35204v2) | [MEASURED] NOT RUN | — | — | NOT ATTEMPTED | — |
| C5 | reported value | [PAPER] 100 (https://arxiv.org/abs/2610.35204v2) | [MEASURED] NOT RUN | — | — | NOT ATTEMPTED | — |

No figure is generated for a claim with no measured value.

## 4. Verification Tests

| Test | What it checks | Result | Command |
|---|---|---|---|
| test_equilibrium_separation_zero_force | Lennard-Jones force is zero at r = 2^(1/6) sigma (potential minimum) | PASS | PYTHONPATH=src python -m pytest tests -q |
| test_force_is_negative_potential_gradient | Numerical -dV/dr matches the analytic Lennard-Jones force | PASS | PYTHONPATH=src python -m pytest tests -q |
| test_energy_conservation_velocity_verlet | Total energy drift is small over 500 steps of velocity-Verlet | PASS | PYTHONPATH=src python -m pytest tests -q |
| test_forces_are_newton_third_law | Forces on two particles are equal and opposite | PASS | PYTHONPATH=src python -m pytest tests -q |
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
- Total runtime: 1.038 s; approximate cost: $0.00

## 9. How to Reproduce

```bash
cd /home/ubuntu/main_GA/research/domains/protein-biotech/prototypes/2610-35204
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

- prototype_path=/home/ubuntu/main_GA/research/domains/protein-biotech/prototypes/2610-35204
- code_commit=e46e71b
- generated_by=research-forge reproduction auditor
- llm_provider=mock (no cost)
- Missing input: Full paper text (PDF) was not downloaded; abstract + metadata only.
- Missing input: Official reference code was not executed.
- Missing input: NOTICE: BIOSAFETY NOTICE: prototypes are educational, use synthetic/public data, and must never be used to enhance pathogen transmissibility or virulence, design toxins, or evade biosecurity screening.
- Missing input: NOTICE: Benchmark on public datasets with split-by-sequence-identity to avoid leakage.

