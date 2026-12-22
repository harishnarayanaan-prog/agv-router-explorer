# Presentation Cheat Sheet — AGV Router Explorer

## 1. Live Links & QR Codes
- **Original 3D Demo:** https://harishnarayanaan-prog.github.io/agv-router-mathmode/ (`docs/qr_demo.png`)
- **Research Explorer Site:** https://harishnarayanaan-prog.github.io/agv-router-explorer/ (`docs/qr_site.png`)
- **AGV Fleet Digital Twin (Static Replay, runs in browser):** https://harishnarayanaan-prog.github.io/agv-router-explorer/simulation/ (`docs/qr_simulator.png`)

---

## 2. 90-Second Live Demo Script
1. **Pick an instance:** Open the **AGV Fleet Digital Twin** (`/simulation/`) on **Scenario 1 (Single AGV Heading-Aware A*)** or **Scenario 3 (Best-of-K, 8 AGVs)**.
2. **Compare B1, B2, and the proposed planner:** In Scenario 1, point to the right panel comparing **B1 Distance-First** (more turns) against the proposed heading- and energy-aware route. On the Explorer **Results** page, highlight how B1 incurs **+6.15% (`8x8_N8`) to +6.37% (`10x10_N14`)** higher normalised cost `J_norm` than the full model.
3. **Point at turns and energy:** Switch **Floor Cost Labels** to **Detailed** (or click an AGV) and switch **2D Map ↔ 3D Twin** to show `TIME: ... s` and `ENERGY: ... J` anchored directly on the warehouse floor.
4. **Block an edge and watch the replan:** Switch to **Scenario 5 (Dynamic Blockage & Recovery)** and click **Block/Unblock Edge (precomputed)** to show the blocked corridor marker and the detoured recovery route (`13/14` = `92.9%` in simulation).
5. **Show the certified gap:** Point to the **Certified Gap** KPI card (`4.63%` in Scenario 3, `1.74%` in Scenario 6), explaining it is an upper bound on suboptimality relative to the single-agent lower bound `LB`, not the true gap.

---

## 3. Headline Numbers (from `results/*.json`, positive = variant worse)

### Certified Gap for Best-of-10 (`results/lowerbound.json`, 8×8 map, 30 seeds)
- **N = 4:** `30/30` solved, mean gap **2.65%** (`95% CI [0.53%, 4.76%]`, max `29.58%`)
- **N = 6:** `30/30` solved, mean gap **3.57%** (`95% CI [2.32%, 4.82%]`, max `13.74%`)
- **N = 8:** `30/30` solved, mean gap **6.00%** (`95% CI [4.62%, 7.37%]`, max `17.53%`)
- **N = 10:** `30/30` solved, mean gap **6.97%** (`95% CI [5.81%, 8.13%]`, max `13.33%`)

### Ablation (`results/ablation.json`, positive = variant worse than reference)
- **Turn awareness (`F_B1_dist` vs `E_B2_turn`):**
  - `8x8_N8` (`n=28`, `B1 29/30`, `B2 28/30`): **+3.14%** (`95% CI [1.42%, 4.87%]`, `p_holm=3.52e-3`)
  - `10x10_N14` (`n=29`, `B1 29/30`, `B2 29/30`): **+4.70%** (`95% CI [3.34%, 6.07%]`, `p_holm=5.51e-7`)
- **Best of K (`D_K1` vs `A_full`):**
  - `8x8_N8` (`n=26`, `K1 26/30`, `A 29/30`): **+3.00%** (`95% CI [1.54%, 4.46%]`, `p_holm=1.36e-3`)
  - `10x10_N14` (`n=21`, `K1 21/30`, `A 29/30`): **+3.66%** (`95% CI [2.27%, 5.04%]`, `p_holm=4.33e-5`)
- **Speed choice (`C_no_speed` vs `A_full`, small effect ~1.6%–1.9%):**
  - `8x8_N8` (`n=29`, `29/30`): **+1.91%** (`95% CI [0.85%, 2.97%]`, `p_holm=3.52e-3`)
  - `10x10_N14` (`n=29`, `29/30`): **+1.64%** (`95% CI [1.11%, 2.17%]`, `p_holm=3.04e-6`)
- **Full model vs turn-aware (`E_B2_turn` vs `A_full`, small effect ~1.6%–2.1%):**
  - `8x8_N8` (`n=28`): **+2.09%** (`95% CI [0.91%, 3.27%]`, `p_holm=3.52e-3`)
  - `10x10_N14` (`n=29`): **+1.63%** (`95% CI [1.06%, 2.21%]`, `p_holm=9.94e-6`)
- **Congestion term (`B_no_cong` vs `A_full`, negative/no benefit):**
  - `8x8_N8` (`n=29`): **-0.08%** (`95% CI [-0.15%, -0.01%]`, `p_holm=0.020`) — tiny effect; removing congestion slightly lowered cost.
  - `10x10_N14` (`n=29`): **-0.18%** (`95% CI [-0.40%, +0.05%]`, `p_holm=0.124`) — not significant. (In v3 `exp_d_congestion.json`, all `kappa > 0` had `p_holm = 1.0`.)

### Speed Thresholds (`results/speed_check.json`, `a2=8.0, w_t=1.0`)
- Switching threshold `0.5 <-> 0.7 m/s`: `w_e = 0.298`; threshold `0.3 <-> 0.5 m/s`: `w_e = 1.042`.
- At `w_e = 1.0`, continuous `v* = 0.397 m/s` (nearest `0.3`), but the exact cheapest level is `0.5 m/s`.

---

## 4. Eight Likely Judge Questions (2-Sentence Honest Answers)
1. **Why not plain A\*?** Plain A\* only tracks `(cell)` and treats all shortest Manhattan paths as equal, ignoring rotation delays and stop-start energy. Adding heading `(cell, heading, time)` lets A\* avoid unnecessary turns and select energy-appropriate speeds.
2. **Is the plan optimal?** No—prioritised planning is incomplete and not globally optimal. Instead, we compute a single-agent lower bound `LB` and report the certified gap `(C_PP - LB)/LB` as an upper bound on suboptimality for solved instances.
3. **Where do parameters come from?** All physical parameters (`a0, a2, beta, gamma, t_stop, omega, P_idle`) and INR tariffs are `[ASSUMED]` toy simulation values because no public warehouse-AGV dataset with paired speed, turning, and power was found. We ran Low/Nominal/High sensitivity tests and a different-robot sanity check (GTernal) instead.
4. **What is new?** Turn-aware MAPF, energy models, and reservation tables already exist in the literature. Our contribution is the integrated, dimensionally consistent v3 software framework, reproducible benchmark suite, and transparent reporting of assumptions and negative results.
5. **Does the congestion term help?** No—in both our v2 ablation and v3 bounded-pressure ablation (`p_holm = 1.0`), adding a congestion penalty showed no one-shot benefit because hard reservations already block occupied edges. We report it honestly as an optional negative result.
6. **Why a time-expanded graph?** Including discrete time `t` in `(cell, heading, t)` makes reservation checks stationary so standard A\* applies without violating FIFO assumptions. It also lets AGVs wait in place for one step when a shared corridor is temporarily occupied.
7. **What about deadlocks?** Prioritised planning prevents conflicts among planned paths by construction, though it can fail when corridors lack passing places (e.g. SafeLog `X=0` tree). We implemented Best-of-K, start-cell reservation (`D=6`), `repair_v3`, and `detect_wait_for_cycles()` as partial mitigations, not completeness guarantees.
8. **Did you validate on hardware?** No—this is a discrete point-agent simulation with no physical AGV or Raspberry Pi 4 hardware trials. Physical calibration, swept-area collision checks, and hardware-in-the-loop testing are documented as future work.

---

## 5. "Do Not Say" List
- **Never say "first"** or **"nobody has done this"**.
- **Never call the project "congestion-aware"** as a claimed contribution (congestion showed no one-shot benefit).
- **Never present assumed parameters or toy examples as measured warehouse savings**.
- **Never claim global optimality, completeness, or industrial safety certification**.
