# Independent Test & Validation Report (`INDEPENDENT_TEST_REPORT.md`)

**Date:** 2026-12-22  
**Branch:** `independent-audit-v3`

## 1. Unit & Integration Test Suite
**Command:** `python -m unittest discover -s python -p "test_*.py" -v`  
**Result:** **27 tests ran in 0.330 s — OK (0 failures, 0 errors)**

## 2. Independent Mathematical & Reservation Verification
**Command:** `python python\verify_math_and_reservations.py`  
**Output:** `results/verification/math_reservations_check.json`
- Normalised objective (`W_t=1,0; 0,1; 0.5,0.5` + 3 invalid cases): **PASS**
- Speed derivation (`q*` vs brute-force across 6 weight regimes): **PASS**
- Heuristic admissibility & consistency across 4 `(W_t, W_E)` configs (`0` violations): **PASS**
- Reservation conflict matrix (8 deterministic conflict/headway/remove cases): **PASS**
- Dynamic blockage 14-instance reproduction: **13 / 14 recovered** (per-seed details recorded)

## 3. Independent Experiment Reproduction
**Command:** `python python\verify_experiments.py`  
**Elapsed:** `94.9 s` (`completed: True`, `termination_reason: completed`)  
**Output:** `results/verification/reproduced_v3_experiments.json`
- Exp A/B/J (`8x8_N8`, `10x10_N14`): **Exact match** (`diff <= 8.88e-16`)
- Exp C (Sensitivity Low/Nominal/High): **Exact match** (`95.26 s -> 119.97 s -> 121.12 s`)
- Exp D (Congestion `kappa in {0..2}`): **Exact match** (`p_holm = 1.0`)
- Exp E/F (Coordination `K=1..10`, repair, `longest_first` vs `shortest_first`): **Exact match**

## 4. JSON Integrity Validation
**Command:** `python python\validate_all_json.py`  
**Result:** **Validated 7 JSON files (`results/v3/*.json` + `results/verification/*.json`) with 0 NaN/Inf errors.**
