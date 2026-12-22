# Presentation Claim Audit (`PRESENTATION_CLAIM_AUDIT.md`)

**Target Deck:** `presentation/AGV_Routing_Research_Presentation_v3.pptx`  
**Audit Date:** 2026-12-22

Every numerical value in the v3 presentation is traced below to its exact source, units, sample count, and status (illustrative / simulated / measured). Deprecated/imprecise v1–v2 claims (e.g. `"within 2.7% to 7.0% at most"`, `"30 random cases per setting"`, `"real AGV energy savings"`, `"globally optimal"`) have been removed or corrected.

| Slide | Numerical Claim | Source File & Row/Field | Units & Sample Count | Status |
|---|---|---|---|---|
| S2 | 6 m, 5 turns (22.9 s, 43.9 J) vs 1 turn (14.2 s, 32.8 J) | `python/energy_model.py` (`EnergyParams` defaults, `v=0.5`) | s, J; deterministic formula | **Illustrative** (toy parameters `[ASSUMED]`) |
| S5 | Worked 90° turn: `T_cont=4.171 s`, `dur=5`, `T_quant=0.829 s`, `E=8.034 J` | `python/energy_model.py` (`move_kinematics`, `move_energy`) | s, steps, J; deterministic | **Illustrative** (toy parameters `[ASSUMED]`) |
| S6 | `w_t=1, w_e=1`: `q*=0.397 m/s`, `C(0.5)=7.00 < C(0.3)=7.05` | `python/test_energy_model.py` (`test_4_speed_selection_vs_bruteforce`) | m/s, cost/m; exact check | **Verified analytical/unit test** |
| S7 | Consistency: 0 violations in 14,400 checks | `results/lemmas.json` (`consistency.checked=14400`, `violations=0`) | state-action pairs | **Simulated / Verified** |
| S8 | 27 tests pass in 0.47 s | `docs/TEST_REPORT.md` (`unittest discover`) | tests, s | **Measured (local test run)** |
| S9 | Moving AI 4-conn check: `6=6, 16=16, 26=26, 174=174` | `results/v3/exp_ghi_topology_blockage.json` (`exp_h_movingai_4conn_checks`) | edges (4 maps) | **Verified** |
| S10 | `8x8_N8`: `B1_dist` `+6.15%` `J_norm` (`p_holm=1.2e-4`), `+3.84%` energy, `+26.4%` turns | `results/v3/exp_abj_unified.json` (`summaries["8x8_N8"][0]`) | %, `n=19` paired seeds | **Simulated (toy params)** |
| S10 | `10x10_N14`: `B1_dist` `+6.37%` `J_norm`, `B2_turn` `+1.84%`, `B3_fixed_speed` `+1.36%` | `results/v3/exp_abj_unified.json` (`summaries["10x10_N14"]`) | %, `n=19` paired seeds | **Simulated (toy params)** |
| S10 | Dynamic edge blockage: `13/14` (`92.9%`) in `9.1 ms` mean | `results/v3/exp_ghi_topology_blockage.json` (`exp_i_dynamic_blockage`) | instances, %, ms (`n=14`) | **Simulated (toy params)** |
| S10 | Moving AI (`Full_K10`): `10/10` on `empty-16-16` & `random-32-32-10` (gap `0.12%–3.81%`); `5/5` on `warehouse` `N=5,10` (gap `<=0.03%`) | `results/bench_movingai.json` (`summary`) | solved/attempted, % | **Simulated (partial 240s-guarded run)** |
| S10 | SafeLog (`K=10`): `X=0` `33%` (`N=10`), `0%` (`N=20,40`); `X>=5` `100%` | `results/bench_safelog.json` (`summary`) | % (`n=1..6` blocks per cell) | **Simulated (partial 240s-guarded run)** |
| S11 | Best-of-K (`8x8, N=10`): `K=1` 80% (gap 12.1%), `K=10` 95% (gap 7.5%), `repair_v3` `J_norm` `73.15 -> 72.99` | `results/v3/exp_ef_coordination.json` (`summary`) | %, `n=20` seeds | **Simulated (toy params)** |
| S11 | Start-cell reservation (`D=6, K=1`): `22/30` & `21/30 -> 30/30` | `results/start_reserve.json` (`summaries`) | solved/attempted (`n=30`) | **Simulated (toy params)** |
| S11 | Congestion (`kappa > 0`): `p_holm = 1.0` | `results/v3/exp_d_congestion.json` (`comparisons`) | p-value (`n=20` seeds) | **Simulated (negative result)** |
| S11 | Exploratory lifelong (`n=3` seeds) | `results/lifelong.json` (`comparisons`) | `n=3` paired seeds | **Exploratory / incomplete** |
| S12 | `8x8_N8` INR proxy: `B4_full` `₹0.92` vs `B1_dist` `₹1.02` (`+10.9%`) | `results/v3/exp_abj_unified.json` (`total_cost_INR`) | INR (`n=19`), `₹8/kWh`, `₹120/hr` | **Illustrative (`[ASSUMED]` tariffs)** |
| S12 | GTernal: `14.1%` train `R²`, `24.6%` test `R²`, `P0` share `95.7%` | `results/energy_sanity.json` | %, `32k` train / `8k` test | **Measured (different small robot, sanity check only)** |
