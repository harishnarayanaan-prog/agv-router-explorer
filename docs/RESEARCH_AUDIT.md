# Complete Research & Code Audit (`RESEARCH_AUDIT.md`)

**Date:** 2026-12-22  
**Branch:** `research-audit-v3` (branched from `main` at `343af28`, tagged `backup-v2-2026-12-22`)  
**Scope:** Full audit of `python/`, `results/`, `docs/`, and the 7-page static website (`index.html`, `problem.html`, `math.html`, `results.html`, `business.html`, `benchmarks.html`, `honesty.html`, `app.js`, `style.css`).

---

## Summary of Findings

| ID | File / Function | Severity | Issue |
|---|---|---|---|
| A1 | `python/algo.py` (`static_cost`, `plan`, `fleet_cost`), `python/common.py` (`eval_default`) | **CRITICAL** | Dimensionally inconsistent objective `J = w_t*T + w_e*E` (adds seconds and joules without reference normalisation). |
| A2 | `python/algo.py` (`plan`, `fleet_cost`, `repair`, `cost_to_go`), `python/common.py` (`best_of_k`, `eval_default`) | **CRITICAL** | Objective mismatch across search (`plan` uses congestion multiplier `m`), candidate selection (`fleet_cost` omits `m`), evaluation (`eval_default` uses `time + waits*dt`), and heuristic (`static_cost` omits `m` and waits). |
| A3 | `python/algo.py` (`metrics`, `fleet_metrics`) | **HIGH** | `time` excludes waiting duration and scheduling quantisation slack; `fleet_metrics()["time"]` sums movement times rather than elapsed completion times `arrival_time - start_time`. |
| A4 | `python/algo.py` (`plan` line 161, `metrics`) | **HIGH** | Continuous-time vs discrete-time inconsistency: `dur = max(1, ceil(T/dt))` reserves integer slots, but `T` (not `dur*dt`) is used for time/energy accounting and quantisation slack is silently discarded. |
| A5 | `python/algo.py` (`Reservations.density`) | **HIGH** | Endpoint-vertex counting `(u, w)` over `W` steps is not edge occupancy; can exceed `1.0` (up to `2.0`), and double-penalises corridors already protected by hard reservations. |
| A6 | `python/algo.py` (`Reservations`), `python/test_algo.py` | **HIGH** | Missing configurable safety headway, start-cell reservation, clean unreserve/replan, and unit tests for swap, multi-slot, follow, parking, and headway conflicts. |
| A7 | `python/bench_movingai.py` (`verify_distance_check`) | **HIGH** | Moving AI `.scen` `optimal_length` is 8-connected (octile), whereas `algo.py` is 4-connected; benchmark must verify against an exact 4-connected shortest-path reference on the same graph. |
| A8 | `python/algo.py` (`repair`), `python/common.py` (`best_of_k`) | **MEDIUM** | `best_of_k` only tests random orders (no deterministic priority heuristics); `repair` does not assert full fleet validity or use unified objective; no deadlock cycle detection or dynamic edge-blockage replanning. |
| A9 | `python/lifelong.py`, `results/lifelong.json`, `results/bench_*.json` | **MEDIUM** | `lifelong.json` had only 3 paired seeds (underpowered for significance claims); `bench_movingai.json` and `bench_safelog.json` were partial 240s-guarded runs lacking explicit `completed`/`termination_reason` metadata. |
| A10 | `business.html`, `math.html`, `results.html`, `docs/MATHEMATICS.md` | **MEDIUM** | `business.html` lacks separate electricity (kWh -> INR), battery degradation proxy, and time cost breakdown; `MATHEMATICS.md` uses `9` turns for 10x10 cells (`a=b=9`) vs Slide 5's `10` (`a=b=10`); `results.html` must distinguish partial/exploratory runs from complete experiments. |

---

## Detailed Audit Entries

### A1. Dimensional Inconsistency in Time–Energy Objective (CRITICAL)
- **File & Function:** `python/algo.py` (`static_cost`, `plan`, `fleet_cost`), `python/common.py` (`eval_default`).
- **Current Behaviour:** Computes `J = w_t * T + w_e * E` with `w_t = 1.0`, `w_e = 0.5`, where `T` is in seconds (`s`) and `E` is in joules (`J`).
- **Why Problematic:** Adding seconds and joules without reference scaling is dimensionally inconsistent (`[cost/s]*s + [cost/J]*J`); changing units (e.g., kJ or ms) silently alters the optimisation trade-off.
- **Proposed Correction:** Introduce normalised dimensionless objective:
  $$J_{\text{norm}} = W_t \frac{T}{T_{\text{ref}}} + W_E \frac{E}{E_{\text{ref}}}, \quad W_t, W_E \ge 0,\; W_t + W_E = 1$$
  with configurable positive `T_ref` (s) and `E_ref` (J). Provide explicit mapping `w_t_eff = W_t / T_ref`, `w_e_eff = W_E / E_ref` for closed-form speed derivation.
- **Validation Test:** Unit tests verifying `J_norm` invariance, `W_t + W_E = 1` validation, and exact agreement between planner search cost and evaluator `J_norm`.

### A2. Planner, Heuristic, Candidate Selection, and Evaluator Mismatch (CRITICAL)
- **File & Function:** `python/algo.py` (`plan`, `fleet_cost`, `repair`, `cost_to_go`), `python/common.py` (`best_of_k`, `eval_default`).
- **Current Behaviour:** `plan(..., mode="full")` includes congestion multiplier `m = 1 + kappa * density**p`; `fleet_cost()` omits `m`; `best_of_k()` and `repair()` select plans using `fleet_cost()`; `eval_default()` uses `w_t*(time + waits*dt) + w_e*energy` (also omitting `m`).
- **Why Problematic:** Candidate selection (`best_of_k`, `repair`) does not minimise the same objective that A* searches, and reported `J` does not match A*'s objective when `kappa > 0`.
- **Proposed Correction:** Centralise the objective in `python/evaluation.py` with explicit functions for movement time, waiting time, movement energy, idle energy, congestion/pressure penalty, normalised route cost, and total fleet cost. Ensure A*, `best_of_k`, `repair`, and final reporting use the exact same objective definition, and `cost_to_go` is a proven lower-bound relaxation of that exact objective.
- **Validation Test:** Integration test comparing A* single-agent cost against brute-force/Dijkstra on small grids under the exact unified objective, and verifying `sum(route_cost) == fleet_cost`.

### A3. Time Accounting Excludes Waits and Confuses Movement Time with Elapsed Time (HIGH)
- **File & Function:** `python/algo.py` (`metrics`, `fleet_metrics`).
- **Current Behaviour:** `metrics()` sets `time = sum(T_move)`, excluding `waits * dt` and quantisation overhead; `fleet_metrics()` sums `m['time']`.
- **Why Problematic:** Makespan and sum-of-completion-times are reported in steps (`soc`), while `time` (s) omits waiting and quantisation time, understating elapsed task duration.
- **Proposed Correction:** Report separately: physical movement time (s), rotation time (s), stop-start time (s), waiting time (s), quantisation overhead (s), discretised scheduled elapsed time per AGV `T_elapsed_i = (arrival_step_i - start_step_i) * dt`, fleet makespan (s) `max(T_elapsed_i)`, and sum of completion times (s) `sum(T_elapsed_i)`.
- **Validation Test:** Unit test verifying `T_elapsed_i == T_move_i + T_wait_i + T_quant_i` (within floating-point tolerance) for a multi-step route with turns and waits.

### A4. Continuous-Time vs Discrete-Time Quantisation Overhead (HIGH)
- **File & Function:** `python/algo.py` (`plan` line 161, `metrics`).
- **Current Behaviour:** Reserves `dur = max(1, math.ceil(T / dt))` discrete slots, but charges energy and time only for `T`, silently discarding `T_quant = dur * dt - T`.
- **Why Problematic:** An AGV occupying a corridor/vertex for `dur * dt` seconds incurs idle/standby time `T_quant` during the rounded-up slot remainder.
- **Proposed Correction:** Track `T_cont`, `T_disc = dur * dt`, and `T_quant = T_disc - T_cont` explicitly; document the scheduling assumption (AGV occupies source vertex during `[t, t + dur - 1]` and arrives at destination at `t + dur`) and include configurable quantisation idle energy `P_idle * T_quant` (default enabled in v3 evaluation, or explicitly toggled and documented).
- **Validation Test:** Unit test checking `T_cont`, `T_disc`, `T_quant`, and quantisation idle energy on a move with non-integer `T / dt`.

### A5. Congestion `Reservations.density()` Definition (HIGH)
- **File & Function:** `python/algo.py` (`Reservations.density`).
- **Current Behaviour:** Counts vertex-time reservations at endpoints `(u, w)` in `[t - W//2, t + W//2]` and divides by `W`.
- **Why Problematic:** It is not edge occupancy; it can reach `2.0` (exceeding `1.0`), and penalises endpoints already protected by hard reservations.
- **Proposed Correction:** Implement `reservation_pressure(u, w, t, dur)` in `python/reservations.py`, counting reserved vertex/edge slots in the look-ahead window normalised by `2 * window_len * capacity` so it is strictly bounded in `[0, 1]`, clearly labelled *predicted reservation pressure* (not measured congestion). Re-run controlled ablation (`kappa = 0` vs `kappa > 0`).
- **Validation Test:** Unit test verifying `0.0 <= reservation_pressure <= 1.0` and controlled ablation comparing `kappa = 0, 0.25, 0.5, 1.0, 2.0`.

### A6. Reservation Constraints & Safety Testing (HIGH)
- **File & Function:** `python/algo.py` (`Reservations`), `python/test_algo.py`.
- **Current Behaviour:** No configurable safety headway, no start-cell reservation, no `remove()` for clean replanning, and minimal unit tests.
- **Why Problematic:** Cannot enforce headway `H_safety` or cleanly test edge/swap/multi-slot/follow/parking constraints.
- **Proposed Correction:** Create `python/reservations.py` with full vertex, opposite-swap, same-edge overlap, multi-step traversal, goal parking, start-cell reservation, configurable headway `headway_steps`, and `remove(path)` for replanning. Explicitly state it is a discrete point-agent model, not industrial safety-certified.
- **Validation Test:** Dedicated `python/test_reservations.py` covering all 10+ constraint types.

### A7. Moving AI 8-Connected vs 4-Connected Reference (HIGH)
- **File & Function:** `python/bench_movingai.py` (`verify_distance_check`).
- **Current Behaviour:** Compares 4-connected `algo.plan` distance against `.scen` `optimal_length` (8-connected octile), producing `ok: False`.
- **Why Problematic:** Not a like-for-like verification of the 4-connected planner.
- **Proposed Correction:** Compute exact 4-connected shortest-path length on the parsed graph and verify `algo.plan(..., mode="dist")` against it (`diff == 0`), while preserving the octile-vs-4-connected compatibility note.
- **Validation Test:** `verify_4conn_reference` passes with `diff == 0` on all 4 Moving AI maps.

### A8. Best-of-K Strategies, Repair Audit, Deadlock & Dynamic Blockage (MEDIUM)
- **File & Function:** `python/algo.py` (`repair`), `python/common.py` (`best_of_k`).
- **Current Behaviour:** Only random priority orders; `repair` does not assert fleet validity or use unified objective; no deadlock cycle detection or dynamic edge-blockage replanning.
- **Proposed Correction:** Add priority strategies (`random`, `shortest_first`, `longest_first`, `most_constrained`), fix `repair` to use the unified objective and explicit conflict check, add wait-for graph cycle detection and dynamic edge-blockage replanning (`Experiment I`).
- **Validation Test:** Tests for deterministic Best-of-K, repair validity, failed-plan handling, and dynamic edge blockage recovery.

### A9. Incomplete Runs & Small-Sample Labelling (MEDIUM)
- **File & Function:** `python/bench_movingai.py`, `python/bench_safelog.py`, `python/lifelong.py`, `results/*.json`.
- **Current Behaviour:** Partial runs lack standardized metadata (`completed`, `termination_reason`, `commit`, `elapsed_s`, `seeds`), and `lifelong.json` has only `n=3` paired seeds.
- **Proposed Correction:** Save v3 experiment results under `results/v3/` with full metadata; complete more seeds if feasible or explicitly label exploratory small-`n` runs without overstating significance.
- **Validation Test:** Schema validation check on all `results/v3/*.json` outputs.

### A10. Website & Documentation Consistency (MEDIUM)
- **Files:** `business.html`, `math.html`, `results.html`, `benchmarks.html`, `honesty.html`, `docs/MATHEMATICS.md`.
- **Current Behaviour:** `business.html` does not break out electricity (kWh -> INR), battery wear proxy, and time cost separately; `results.html` shows partial lifelong run without an explicit exploratory/incomplete badge; `MATHEMATICS.md` vs Slide 5 turn example (`a=b=9` vs `a=b=10`).
- **Proposed Correction:** Update all 7 HTML pages to match the corrected v3 code, formulas, cost breakdown, and honest completion labels; verify at `1280x800` and `390x844`.
- **Validation Test:** Automated browser verification on all 7 pages.
