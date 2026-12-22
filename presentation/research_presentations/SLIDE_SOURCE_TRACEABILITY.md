# Slide-to-Source Traceability (`SLIDE_SOURCE_TRACEABILITY.md`)

**Date:** 2026-12-22  
**Presentations Covered:**
- **PPT 1:** `AGV_Mathematical_Modelling_and_Optimization.pptx` (23 slides)
- **PPT 2:** `AGV_Software_Logic_Unique_Solution_and_Low_Cost_Deployment.pptx` (34 slides)

---

## PPT 1 — Mathematical Modelling and Optimization (23 Slides)

| Slide | Title | Main Claims / Equations / Numbers | Source File & Function / JSON Field | Status | Tag |
|---|---|---|---|---|---|
| S1 | Title | Problem P11, repo & live site URLs | `README.md` | VERIFIED | IMPLEMENTED |
| S2 | Problem Statement | Multi-AGV shared corridors, time & energy `J_norm` | `python/algo.py`, `python/evaluation.py` | VERIFIED | IMPLEMENTED |
| S3 | Graph-Theoretic Warehouse Model | `G=(V,E)`, `DIRS`, `d=1.0 m` | `python/algo.py` (`build_grid`) | VERIFIED | IMPLEMENTED / ASSUMED `d` |
| S4 | AGV State Representation | `s=(v, theta, t)`, `2.14 MB` on `12x12 N=20` | `python/algo.py` (`plan_v3`), `tracemalloc` | VERIFIED | IMPLEMENTED |
| S5 | Heading and Turning Mathematics | `(h1-h0) mod 4`, `Δθ in {0, pi/2, pi}` | `python/energy_model.py` (`turn_angle`) | VERIFIED | IMPLEMENTED |
| S6 | Movement-Time Model | `T_cont`, `dur_steps`, `T_quant=0.829 s` (90° turn) | `python/energy_model.py` (`move_kinematics`) | VERIFIED | ASSUMED PARAMS |
| S7 | Energy-Consumption Model | `E_move`, `a0=3.0, a2=8.0, beta=1.2, gamma=0.9` | `python/energy_model.py` (`move_energy`) | VERIFIED | ASSUMED PARAMS |
| S8 | Waiting & Idle Energy | `E_idle = P_idle*T_wait`, `T_elapsed = T_move+T_wait+T_quant` | `python/evaluation.py` (`evaluate_path`) | VERIFIED | IMPLEMENTED |
| S9 | Why Distance Alone Is Not Enough | 6 m: 5 turns (`22.85 s, 43.93 J`) vs 1 turn (`14.17 s, 32.79 J`) | `python/energy_model.py` defaults | VERIFIED | ILLUSTRATIVE |
| S10 | Normalized Time-Energy Objective | `J_norm = W_t(T/T_ref) + W_E(E/E_ref)`, `W_t+W_E=1` | `python/evaluation.py` (`ObjectiveConfig`) | VERIFIED | IMPLEMENTED |
| S11 | Speed Optimization | `q* = ((W_t*E_ref)/(2*a2*W_E*T_ref))^(1/3)` | `python/verify_math_and_reservations.py` | VERIFIED | IMPLEMENTED |
| S12 | Discrete Speed Selection | `w_t=1,w_e=1`: `q*=0.397` -> `0.5` (`7.00 < 7.05`) | `python/test_energy_model.py` (`test_4`) | VERIFIED | IMPLEMENTED |
| S13 | Space-Time A* Search | `f(s)=g(s)+h(s)`, wait + move transitions | `python/algo.py` (`plan_v3`) | VERIFIED | IMPLEMENTED |
| S14 | Backward Dijkstra & Cost-to-Go | `cost_to_go_v3`, 0 consistency violations | `python/algo.py`, `verify_math_and_reservations.py` | VERIFIED | IMPLEMENTED |
| S15 | Reservation Constraints | Vertex, swap, edge, multi-slot, headway, parking | `python/reservations.py` | VERIFIED | IMPLEMENTED |
| S16 | Prioritized Multi-Agent Planning | `prioritized_v3`, `D=6` `22/30 -> 30/30` | `python/algo.py`, `results/start_reserve.json` | VERIFIED | IMPLEMENTED |
| S17 | Best-of-K Coordination | `K=1` `80%` -> `K=10` `95%`, `longest_first` `90%` | `results/v3/exp_ef_coordination.json` | VERIFIED | IMPLEMENTED |
| S18 | Lower-Bound Evaluation | `LB = sum(h_i)`, `(C_PP - LB)/LB` | `results/v3/exp_ef_coordination.json` | VERIFIED | IMPLEMENTED |
| S19 | Local Repair & Dynamic Blockage | `repair_v3`, `replan_blocked_edge` (`13/14 = 92.9%`) | `results/v3/exp_ghi_topology_blockage.json` | VERIFIED | IMPLEMENTED |
| S20 | Experimental Results | `8x8_N8` `+6.15%`, `10x10_N14` `+6.37%`, `p_holm=1.0` cong | `results/v3/exp_abj_unified.json`, `exp_d_congestion.json` | VERIFIED | IMPLEMENTED (Sim) |
| S21 | Model Assumptions & Limitations | `[ASSUMED]` params, point-agent, partial MovingAI/SafeLog | `docs/INDEPENDENT_CLAIM_AUDIT.md` | VERIFIED | LIMITATION |
| S22 | Mathematical Contributions | Integrated, normalised, audited formulation | `docs/RESEARCH_DEFENCE_GUIDE.md` | VERIFIED | IMPLEMENTED |
| S23 | Conclusion | Summary of mathematical framework | `docs/FINAL_COMPLETION_REPORT.md` | VERIFIED | IMPLEMENTED |

---

## PPT 2 — Software Architecture, Algorithmic Logic & Embedded Deployment (34 Slides)

| Slide(s) | Title / Section | Main Claims / Numbers | Source File / Function / JSON | Status | Tag |
|---|---|---|---|---|---|
| S1–S4 | Problem, Baselines, 11-Stage Solution | Baselines `B1..B4`, `+6.15%..+6.37%`, stages 1–10 vs 11 | `results/v3/exp_abj_unified.json`, `python/algo.py` | VERIFIED | IMPLEMENTED + PROPOSED |
| S5 | Complete Algorithmic Flowchart | End-to-end flowchart matching `algo.py` + dashed HW | `python/algo.py`, `reservations.py`, `evaluation.py` | VERIFIED | IMPLEMENTED + PROPOSED |
| S6–S19 | Software Modules & Coordination | `energy_model.py`, `cost_model.py`, `reservations.py`, `evaluation.py`, `algo.py`, `13/14` (`92.9%`), `73.15 -> 72.99` | `python/*.py`, `results/v3/exp_ef_coordination.json`, `exp_ghi_topology_blockage.json` | VERIFIED | IMPLEMENTED |
| S20–S24 | Real AGV Execution, Comm & Safety | Central vs onboard split, JSON telemetry, independent E-stop | `presentation/research_presentations/RASPBERRY_PI_FEASIBILITY.md` | N/A (Design) | PROPOSED HW |
| S25–S29 | Raspberry Pi 4 & Low-Cost HW | Stdlib-only, `0.64 MB`/`2.14 MB` host RAM, 3-tier Pi 4 + ESP32 | `RASPBERRY_PI_FEASIBILITY.md`, `tracemalloc` (x86 host) | UNVERIFIED ON PI 4 | PROPOSED HW |
| S30–S34 | Unique Solution, Results, Limits, Conclusion | `+6.1489%`, `+6.3654%`, `16/20->19/20`, `18/20` vs `15/20`, `13/14`, `p_holm=1.0` | `results/v3/*.json`, `results/verification/reproduced_v3_experiments.json` | VERIFIED | IMPLEMENTED (Sim) |
