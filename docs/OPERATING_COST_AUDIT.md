# Operating-Cost Calculator Audit (`OPERATING_COST_AUDIT.md`)

**Date:** 2026-12-22  
**Audited Files:** `python/cost_model.py`, `python/benchmark_runner.py`, `business.html`, `results/v3/exp_abj_unified.json`

---

## 1. Findings

### Finding OC-1 (HIGH): `business.html` used `t_move_cont_s` instead of elapsed robot-hours (`sum_completion_s`)
- **Original Behaviour:** `business.html` computed `kwhPerRobotHour = (meanE_J / 3.6e6) * (3600 / meanT_s)` using `t_move_cont_s` (physical movement time only), and scaled `operating_cost_INR_per_hour` by `t_move_cont_s.rel_pct`.
- **Why Problematic:** `t_move_cont_s` omits waiting time (`t_wait_s`) and scheduling quantisation slack (`t_quant_s`). An AGV waiting in a corridor still consumes idle energy (`P_idle * t_wait`) and occupies fleet operating time (`T_elapsed = arrival - start`).
- **Correction:** Update `business.html` to compute energy intensity and time changes using `sum_completion_s` (`sum(T_elapsed_i)` across the fleet), while displaying `t_move_cont_s`, `t_wait_s`, and `sum_completion_s` separately, and explicitly noting that annual scaling assumes uniform utilisation and task rate (not measured).

### Finding OC-2 (MEDIUM): `benchmark_runner.py` passed `makespan_s` instead of `sum_completion_s` to `estimate_operating_cost()`
- **Original Behaviour:** `python/benchmark_runner.py` line 82 called `cm.estimate_operating_cost(ev_phys["energy_J"], ev_phys["makespan_s"], ev_phys["t_wait_s"])`.
- **Why Problematic:** `energy_J` is summed over all `N` AGVs, whereas `makespan_s` is `max(T_elapsed_i)` (one robot's horizon). Mixing fleet-summed energy with single-makespan time undercounts total robot operating hours by ~`N`× when evaluating `total_cost_INR` per run.
- **Preservation & Correction:** `results/v3/exp_abj_unified.json` is preserved immutable; we document that its `cost_INR` field reflects `makespan_s`-based time cost, and our independent verification / updated `business.html` uses `sum_completion_s` for robot-hour consistency.

### Finding OC-3: Double-counting & `[ASSUMED]` Tariffs
- `cost_model.py` separates `electricity_cost_INR` (`E_kWh * tariff`), `battery_degradation_INR` (`E_kWh * wear_proxy`, default `0.0`), and `operating_time_cost_INR` (`(T_elapsed / 3600) * op_cost`). Setting `battery_wear_INR_per_kWh = 0` by default avoids arbitrary/uncalibrated wear charges. All tariffs (`₹8/kWh`, `₹120/hr`) remain `[ASSUMED]`.

---

## 2. Three Worked Examples (`cost_model.py`, `[ASSUMED]` tariffs: `₹8/kWh`, `₹0/kWh` wear, `₹120/hr`)

| Scenario (vs Reference: `E = 300 J`, `T_elapsed = 150 s`) | `E` (J) | `E` (kWh) | Elec (`₹`) | `T_elapsed` (s) | Time Cost (`₹`) | Total (`₹`) | Interpretation |
|---|---|---|---|---|---|---|---|
| **Reference** | `300.0` | `8.33e-5` | `0.00067` | `150.0` | `5.0000` | `5.00067` | Baseline |
| **1. Energy down, Time up** (slower speed `v=0.3`) | `240.0` (`-20%`) | `6.67e-5` | `0.00053` | `190.0` (`+26.7%`) | `6.3333` | `6.33387` | Saving electricity raises total INR cost because time cost dominates |
| **2. Energy up, Time down** (faster speed `v=0.7`) | `360.0` (`+20%`) | `1.00e-4` | `0.00080` | `120.0` (`-20%`) | `4.0000` | `4.00080` | Faster travel uses more kWh but lowers total INR cost |
| **3. Both Energy & Time down** (fewer turns: L-route vs staircase) | `240.0` (`-20%`) | `6.67e-5` | `0.00053` | `120.0` (`-20%`) | `4.0000` | `4.00053` | Eliminating unnecessary turns reduces both energy and time |

**Why no real commercial savings are established:** All physical parameters (`a0, a2, beta, gamma, t_stop, omega`) and tariffs (`₹8/kWh`, `₹120/hr`) are `[ASSUMED]` toy values, and annual scaling assumes constant utilisation without real warehouse task logs.
