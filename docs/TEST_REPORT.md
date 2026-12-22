# Test Report (`TEST_REPORT.md`)

**Command:** `python -m unittest discover -s python -p "test_*.py" -v`  
**Date:** 2026-12-22  
**Branch:** `research-audit-v3`  
**Result:** **27 tests ran in 0.469s — OK (0 failures, 0 errors)**

| Test Module | Tests Covered | Outcome |
|---|---|---|
| `test_algo.py` | Legacy quick 4x4, worked example 13.1, two-AGV conflict-free check | 3/3 PASS |
| `test_energy_model.py` | Straight movement, 90° turn, 180° turn, discrete speed selection vs brute-force, quantisation slack toggle, idle energy | 6/6 PASS |
| `test_cost_model.py` | Joules-to-kWh conversion (`3.6e6`), separated INR operating cost breakdown | 2/2 PASS |
| `test_reservations.py` | Vertex conflict, opposite-direction edge swap, multi-slot edge overlap, configurable headway, goal parking, start-cell lock & `remove()`, bounded `reservation_pressure` | 7/7 PASS |
| `test_objective.py` | Normalised objective validation (`W_t + W_E = 1`), planner vs evaluator consistency, heuristic admissibility & consistency, Best-of-K reproducibility & priority strategies, local repair validity, failed-plan handling, dynamic edge blockage replanning, Moving AI 4-connected reference parser check, metric aggregation (`T_elapsed = T_move + T_wait + T_quant`, `Makespan`, `SumCompletion`) | 9/9 PASS |
