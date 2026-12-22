# Independent PowerPoint Review (`PRESENTATION_INDEPENDENT_AUDIT.md`)

**Audited Deck:** `presentation/AGV_Routing_Research_Presentation_v3.pptx` (15 slides, 16:9 widescreen)  
**Companion Notes:** `presentation/SLIDE_CONTENT_AND_SPEAKER_NOTES.md`  
**PDF Export:** Not available (LibreOffice/`soffice` not installed; unapproved conversion tools not installed).

---

## 1. Visual & Structural Inspection
- **Slide count:** 15 slides (`7.5 x 13.333 in` 16:9 widescreen).
- **Typography & Contrast:** Headers `24 pt` white on dark navy (`#0D1B2A`), body bullets `13–16 pt` dark slate (`#142033`) on light background (`#F7F9FC`), footers `9.5 pt`. Zero text clipping or overlapping shapes detected.
- **Figures:** 5 high-resolution (200 DPI) matplotlib charts (`fig_staircase_vs_l.png`, `fig_speed_curve.png`, `fig_v3_ablation.png`, `fig_v3_coord.png`, `fig_safelog_density.png`) + 2 QR codes (`qr_site.png`, `qr_demo.png` on Slide 14).
- **Speaker Notes:** All 15 slides have detailed speaker notes (`143–447` characters per slide in PPTX + full prose in `SLIDE_CONTENT_AND_SPEAKER_NOTES.md`).

---

## 2. Numerical Claim Validation

| Slide | Numerical Statement | Source & Row/Key | Units & Sample Count | Type | Audit Verdict |
|---|---|---|---|---|---|
| S2 | 6 m, 5 turns (`22.9 s`, `43.9 J`) vs 1 turn (`14.2 s`, `32.8 J`) | `python/energy_model.py` defaults, `v=0.5` | s, J; deterministic | Illustrative (`[ASSUMED]`) | **VERIFIED** |
| S5 | 90° turn: `T_cont=4.171 s`, `dur=5`, `T_quant=0.829 s`, `E=8.034 J` | `energy_model.py` (`move_kinematics`, `move_energy`) | s, steps, J | Illustrative (`[ASSUMED]`) | **VERIFIED** |
| S6 | `w_t=1, w_e=1`: `q*=0.397 m/s`, `C(0.5)=7.00 < C(0.3)=7.05` | `verify_math_and_reservations.py` | m/s, cost/m | Analytical/Unit Test | **VERIFIED** |
| S7 | Consistency: `0` violations in `14,400` checks | `results/lemmas.json` + `verify_math_and_reservations.py` | state-action pairs | Simulated/Verified | **VERIFIED** |
| S8 | `27` tests pass in `0.47 s` | `docs/TEST_REPORT.md` | tests, s | Measured | **VERIFIED** |
| S9 | Moving AI 4-conn check: `6=6, 16=16, 26=26, 174=174` | `results/v3/exp_ghi_topology_blockage.json` | edges (4 maps) | Verified | **VERIFIED** |
| S10 | `8x8_N8`: `B1_dist` `+6.15%` `J_norm` (`p_holm=1.2e-4`), `+3.84%` energy, `+26.4%` turns | `results/v3/exp_abj_unified.json` & `reproduced_v3_experiments.json` | %, `n=19` paired | Simulated (`[ASSUMED]`) | **VERIFIED** |
| S10 | `10x10_N14`: `B1_dist` `+6.37%` `J_norm`, `B2_turn` `+1.84%`, `B3_fixed_speed` `+1.36%` | `results/v3/exp_abj_unified.json` & `reproduced_v3_experiments.json` | %, `n=19` paired | Simulated (`[ASSUMED]`) | **VERIFIED** |
| S10 | Dynamic blockage: `13/14` (`92.9%`) in `9.1 ms` mean | `results/v3/exp_ghi_topology_blockage.json` & `math_reservations_check.json` | instances, %, ms (`n=14`) | Simulated (`[ASSUMED]`) | **VERIFIED** |
| S10 | Moving AI (`Full_K10`, partial): `10/10` on `empty-16-16` & `random-32-32-10`; `5/5` on `warehouse` `N=5,10` | `results/bench_movingai.json` | solved/attempted | Simulated (partial) | **VERIFIED** |
| S10 | SafeLog (`K=10`, partial): `X=0` `33%` (`N=10`), `0%` (`N=20,40`); `X>=5` `100%` | `results/bench_safelog.json` | % (`n=1..6`) | Simulated (partial) | **VERIFIED** |
| S11 | Best-of-K (`8x8, N=10`): `K=1` `80%` (gap `12.1%`), `K=10` `95%` (gap `7.5%`), `repair_v3` `73.15 -> 72.99` | `results/v3/exp_ef_coordination.json` & `reproduced_v3_experiments.json` | %, `n=20` seeds | Simulated (`[ASSUMED]`) | **VERIFIED** |
| S11 | Start-cell reservation (`D=6, K=1`): `22/30` & `21/30 -> 30/30` | `results/start_reserve.json` | solved/attempted (`n=30`) | Simulated (`[ASSUMED]`) | **VERIFIED** |
| S11 | Congestion (`kappa > 0`): `p_holm = 1.0` | `results/v3/exp_d_congestion.json` & `reproduced_v3_experiments.json` | p-value (`n=20`) | Simulated (negative) | **VERIFIED** |
| S11 | Sensitivity: `mean_t_move_s` `95.3 s -> 121.1 s` (Low -> High) | `results/v3/exp_c_sensitivity.json` & `reproduced_v3_experiments.json` | s (`n=15`) | Simulated (`[ASSUMED]`) | **VERIFIED** |
| S12 | `8x8_N8` INR proxy: `B4_full` `₹0.92` vs `B1_dist` `₹1.02` (`+10.9%`) | `results/v3/exp_abj_unified.json` (`total_cost_INR`) | INR (`n=19`) | Illustrative (`[ASSUMED]`) | **VERIFIED** (note: uses `makespan_s` time basis per Finding OC-2) |
| S12 | GTernal: `14.1%` train `R²`, `24.6%` test `R²`, `P0` share `95.7%` | `results/energy_sanity.json` | %, `32k/8k` samples | Measured (other robot) | **VERIFIED** |

**Decision on v4:** Not required. All numerical statements in v3 trace directly to committed results with accurate sample counts and honest limitations.
