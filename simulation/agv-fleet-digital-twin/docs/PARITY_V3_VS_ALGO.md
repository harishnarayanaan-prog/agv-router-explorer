# Parity Check: Simulator v3 Planner vs Original `python/algo.py` Reference

All six scenarios were evaluated with (a) the simulator's unified v3 planner (`W_t=0.5, W_E=0.5, T_ref=2.0, E_ref=5.0, kappa=0.0, include_quant_idle=True`) and (b) the original `python/algo.py` reference planner (`w_t=1.0, w_e=0.5, kappa=0.5, include_quant_idle=False`).

| Scenario | v3 Energy (J) | orig Energy (J) | v3 Elapsed Time (s) | orig Time+Wait (s) | v3 Turns / Waits | orig Turns / Waits | v3 Gap % | orig Gap % |
|---|---|---|---|---|---|---|---|---|
| `scenario_1_heading_astar` | 53.03 | 52.78 | 23.00 | 22.17 | 1 / 0 | 1 / 0 | 0.00% | 0.00% |
| `scenario_2_reservation_coord` | 80.81 | 80.24 | 38.00 | 36.08 | 3 / 0 | 3 / 0 | 42.52% | 41.12% |
| `scenario_3_best_of_k` | 302.22 | 284.06 | 148.00 | 143.30 | 15 / 0 | 16 / 1 | 4.63% | 4.56% |
| `scenario_4_local_repair` | 321.77 | 316.70 | 161.00 | 149.70 | 15 / 0 | 15 / 0 | 5.00% | 4.99% |
| `scenario_5_dynamic_blockage` | 192.70 | 191.05 | 92.00 | 86.51 | 8 / 0 | 8 / 0 | 0.00% | -0.00% |
| `scenario_6_complete_fleet` | 335.60 | 329.74 | 171.00 | 157.07 | 16 / 1 | 16 / 1 | 1.74% | 1.57% |

## Causes of Differences
1. **Quantisation slack & idle energy (`T_quant`, `E_quant_idle`):** The v3 planner accounts for `T_quant = ceil(T_cont/dt)*dt - T_cont` in elapsed time and charges `P_idle * T_quant` in energy, whereas original `algo.py` `metrics()` omits `T_quant`.
2. **Objective & congestion defaults:** Original `algo.py` uses unnormalised `w_t=1.0, w_e=0.5` (`w_e/w_t = 0.5`) with `kappa = 0.5`, whereas v3 uses normalised `W_t=0.5, W_E=0.5, T_ref=2.0, E_ref=5.0` (effective `w_e/w_t = 0.4`) with `kappa = 0.0`.
3. **Time accounting:** v3 `elapsed_time_s` equals `sum(dur_steps * dt)` across all moves and waits.