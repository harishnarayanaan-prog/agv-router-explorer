# Research Defence & Viva Preparation Guide (`RESEARCH_DEFENCE_GUIDE.md`)

---

## A. One-Minute Project Explanation

Warehouse robots (AGVs) are often routed using shortest-distance algorithms like basic A*. However, real robots must decelerate, rotate, and accelerate at every 90-degree turn, and faster driving increases quadratic energy losses—so two routes of identical distance can differ significantly in time and battery consumption. Furthermore, multiple robots sharing narrow aisles must avoid collisions.

This project develops and evaluates an integrated Python software framework for turn-aware, speed-selective, energy-modelled multi-AGV routing. It represents the robot's state as `(cell, heading, time)`, selects discrete speeds from a physical model, plans conflict-free routes using Space-Time A* against a reservation table, and coordinates fleets using Best-of-K priority ordering and local repair. All physical and cost parameters are `[ASSUMED]` toy values in simulation; we report both improvements over distance-first routing and honest negative results (such as our congestion penalty showing no one-shot benefit).

---

## B. Five-Minute Technical Explanation

1. **Warehouse Graph:** A 4-connected directed graph $G = (V, E)$ where vertices $v \in V$ are free grid cells and directed edges $e = (v, u)$ have length $d = 1.0\text{ m}$ and compass heading $\varphi_e \in \{0, 1, 2, 3\}$ (E, N, W, S).
2. **Heading-Aware State:** State is $s = (v, \theta, t)$, tracking cell, current heading, and discrete time step $t$.
3. **Turn-Aware Movement & Quantisation:** Turning by $\Delta\theta \in \{0, \pi/2, \pi\}$ incurs rotation time $\Delta\theta/\omega$ and stop-start delay $t_{\text{stop}}$. Continuous duration $T_{\text{cont}}$ is quantised to $\text{dur} = \max(1, \lceil T_{\text{cont}}/\Delta t \rceil)$ discrete reservation slots, with slack $T_{\text{quant}} = \text{dur}\cdot\Delta t - T_{\text{cont}}$.
4. **Speed Selection:** Allowed speeds $Q = \{0.3, 0.5, 0.7\}\text{ m/s}$ trade time ($d/q$) against quadratic energy ($(a_0 + a_2 q^2)d$). We evaluate all $q \in Q$ directly rather than rounding the continuous optimum.
5. **Energy & Normalised Objective:** Dimensionless $J_{\text{norm}} = W_t (T/T_{\text{ref}}) + W_E (E/E_{\text{ref}})$ with $W_t + W_E = 1$, where $E$ includes straight, rotation, stop-start, wait-idle, and quantisation-idle energy.
6. **Space-Time A\* & Heuristic:** Backward Dijkstra on $(V \times \{0,1,2,3\})$ computes an exact, consistent single-agent static lower bound $h(v, \theta)$.
7. **Reservation Table:** `Reservations` enforces vertex occupancy, undirected edge/swap locks over $[t, t+\text{dur})$, configurable headway, goal parking, and optional start-cell locks.
8. **Best-of-K & Local Repair:** `best_of_k_v3` tests $K$ priority orders (random or heuristic) and `repair_v3` applies LNS-style 2-agent replanning under the exact same objective.
9. **Evaluation:** Unified `evaluate_fleet` reports movement time, wait time, quantisation slack, makespan, sum of completion times, energy (J), turns, and certified gap $(C_{\text{PP}} - LB)/LB$.

---

## C. Mathematical Derivations (Matching Implemented Code)

1. **Turn Angle:** $\Delta\theta(h_0, h_1) = \{0: 0,\; 1: \pi/2,\; 2: \pi,\; 3: \pi/2\}[(h_1 - h_0) \bmod 4]$.
2. **Movement Time:** $T_{\text{cont}}(h_0, h_1, q) = \frac{d}{q} + \frac{\Delta\theta}{\omega} + t_{\text{stop}}\mathbf{1}[\Delta\theta > 0]$, $\;\text{dur} = \max(1, \lceil T_{\text{cont}}/\Delta t \rceil)$, $\;T_{\text{quant}} = \text{dur}\cdot\Delta t - T_{\text{cont}}$.
3. **Energy:** $E_{\text{move}}(h_0, h_1, q) = (a_0 + a_2 q^2)d + \beta\Delta\theta + \gamma\mathbf{1}[\Delta\theta > 0] + P_{\text{idle}} T_{\text{quant}}$; $\;E_{\text{wait}} = P_{\text{idle}} T_{\text{wait}}$.
4. **Normalised Objective:** $J_{\text{norm}} = W_t \frac{T}{T_{\text{ref}}} + W_E \frac{E}{E_{\text{ref}}}$ ($W_t, W_E \ge 0$, $W_t + W_E = 1$, $T_{\text{ref}}, E_{\text{ref}} > 0$).
5. **Continuous Speed Optimum:** For straight travel ($\Delta\theta=0$), dropping terms independent of $q$:
   $$J(q) = \frac{W_t d}{T_{\text{ref}}}\frac{1}{q} + \frac{W_E a_2 d}{E_{\text{ref}}} q^2 \implies \frac{dJ}{dq} = -\frac{W_t d}{T_{\text{ref}} q^2} + \frac{2 W_E a_2 d}{E_{\text{ref}}} q = 0 \implies q^* = \sqrt[3]{\frac{W_t E_{\text{ref}}}{2 a_2 W_E T_{\text{ref}}}}.$$
6. **Discrete Speed Selection:** Because $1/q$ is asymmetric, rounding $q^*$ can fail (e.g., $w_t=1, w_e=1 \implies q^*=0.397\text{ m/s}$ is closer to $0.3$, yet $0.5\text{ m/s}$ is cheaper). Thus we evaluate $\arg\min_{q \in Q} J(q)$ directly.
7. **A\* Heuristic:** $h(v, \theta)$ is computed by backward Dijkstra using $\min_{q \in Q} c_{\text{static}}(\theta, e, q)$ (with congestion pressure $= 0$). Since waits $\ge 0$ and pressure multiplier $\ge 1$, $h(v, \theta) \le c(s \to s') + h(v', \theta')$ (consistent) and $h \le h^*$ (admissible).
8. **Certified Lower-Bound Gap:** $LB = \sum_{i=1}^N h(s_i, \theta_i^0) \le C^* \le C_{\text{PP}}$, so $\frac{C_{\text{PP}} - C^*}{C^*} \le \frac{C_{\text{PP}} - LB}{LB}$.
9. **Expected Turns (Illustrative):** On an empty grid with $a$ East and $b$ North steps, each of the $a+b-1$ adjacent step pairs is a turn with probability $\frac{2ab}{(a+b)(a+b-1)}$, so $\mathbb{E}[\text{turns}] = \frac{2ab}{a+b}$.

---

## D. Research Contribution Positioning

> "This project develops and evaluates an integrated software framework for turn-aware, speed-selective, energy-model-based multi-AGV routing. It combines heading-augmented graph search, Space-Time A*, reservation-based coordination, Best-of-K priority-order selection, and local route repair, with reproducible benchmark experiments and transparent reporting of model assumptions."

- **Established methods:** Heading-augmented MAPF, reservation-based prioritised planning (Silver, 2005), CBS root lower bounds, and straight+rotational energy models (Jaramillo-Morales et al., 2020).
- **Project contribution:** The integrated, dimensionally consistent implementation, unified planner/evaluator architecture, reproducible benchmark suite, and honest reporting of assumptions and negative results.

---

## E. 36 Difficult Viva Questions & Technically Accurate Answers

1. **Why is shortest path insufficient?** *(Math/Model)* Manhattan distance ignores rotation time ($\Delta\theta/\omega$), stop-start delay ($t_{\text{stop}}$), turn energy ($\beta\Delta\theta + \gamma$), and quadratic speed drag ($a_2 q^2$).
2. **Why does heading matter?** *(Implemented feature)* Entering a cell facing North vs East changes whether the next move requires a $0$, $\pi/2$, or $\pi$ turn, so the Markov state must include heading $\theta$.
3. **Why use A\* instead of plain Dijkstra?** *(Math fact)* A\* focuses search toward the goal using $f(s) = g(s) + h(s)$ while preserving single-agent optimality whenever $h$ is admissible.
4. **Why use backward Dijkstra for $h(v, \theta)$?** *(Implemented feature)* Running Dijkstra backward from the 4 goal heading states once per goal gives the exact static cost-to-go for every $(v, \theta)$ in the map, accounting for obstacles and turns.
5. **What is an admissible heuristic?** *(Math fact)* $h(s) \le h^*(s)$ for all states $s$: it never overestimates the true minimum remaining cost.
6. **What is a consistent heuristic?** *(Math fact)* $h(s) \le c(s \to s') + h(s')$ for every transition $s \to s'$ and $h(\text{goal}) = 0$. Consistency implies admissibility and guarantees A\* never re-expands closed states.
7. **Why is the heuristic not a fleet optimum?** *(Math fact)* $h_i$ ignores other AGVs' reservations. Summing $h_i$ gives a lower bound $LB \le C^*$, not an achievable fleet cost when conflicts force waits or detours.
8. **What is a reservation table?** *(Implemented feature)* A space-time lookup table recording occupied `(vertex, t)` and `(edge, t)` slots plus goal parking times `park[v]` for already-planned AGVs.
9. **What is a vertex conflict?** *(Implemented feature)* Two AGVs occupying the same cell $v$ at the same discrete time step $t$.
10. **What is an edge-swap conflict?** *(Implemented feature)* Two AGVs traversing the same undirected edge $\{u, w\}$ in opposite directions during overlapping time steps.
11. **What is Best-of-K?** *(Implemented feature)* Running sequential prioritised planning across $K$ priority orders and keeping the feasible plan with the lowest unified objective $J_{\text{search}}$.
12. **Why does prioritised planning fail?** *(Known phenomenon / Observation)* Higher-priority AGVs can block narrow corridors (e.g., SafeLog `X=0` tree) or park on/traverse another AGV's start cell before it moves (`K=1` fails 4/20 on `8x8, N=10`).
13. **What is local repair (`repair_v3`)?** *(Implemented feature)* Large-neighbourhood search that removes $k=2$ random AGVs' reservations cleanly, replans them around the remaining fleet, validates all paths, and accepts only if $J_{\text{search}}$ improves.
14. **Why can congestion penalties fail to help?** *(Observation)* Hard reservations already forbid simultaneous edge use; adding soft reservation pressure can push AGVs onto longer detours that cost more than waiting briefly (`p_holm = 1.0` in Exp D).
15. **Why are energy parameters assumed?** *(Limitation)* No public warehouse-AGV dataset with paired speed, turning, and battery power telemetry was found.
16. **Why is the energy model not calibrated?** *(Limitation)* Calibrating $a_0, a_2, \beta, \gamma$ requires dynamometer/on-board power logging on a target industrial AGV, which is future work.
17. **Why is the operating-cost calculator illustrative?** *(Limitation)* Both the physical energy model and the INR tariffs (`₹8/kWh`, `₹120/hr`) are `[ASSUMED]`, and annual scaling assumes uniform utilisation.
18. **What is the certified gap?** *(Math fact)* $(C_{\text{PP}} - LB)/LB$ is a proven upper bound on the relative suboptimality $(C_{\text{PP}} - C^*)/C^*$ for solved instances.
19. **What does a 95% confidence interval mean?** *(Stats fact)* Across repeated random samples, 95% of similarly constructed t-intervals would contain the true mean paired difference; it does not mean 95% of individual seeds fall in that range.
20. **Why do paired seeds matter?** *(Stats fact)* Comparing two planners on the exact same random map/start/goal instances removes instance-to-instance variance and enables valid paired t-tests.
21. **What does a non-significant p-value mean?** *(Stats fact)* Insufficient evidence to reject the null hypothesis of zero mean difference—NOT proof that two algorithms are identical (especially for small $n$).
22. **What is the difference between SoC and makespan?** *(Math fact)* SoC (Sum of Costs) is $\sum_i T_{\text{elapsed}, i}$ (total fleet steps/time); makespan is $\max_i T_{\text{elapsed}, i}$ (when the last AGV finishes).
23. **Why are Moving AI's 8-connected scenario lengths not directly comparable?** *(Observation)* Moving AI `.scen` `optimal_length` allows diagonal ($\sqrt{2}$) moves, whereas our planner is 4-connected. We verified against an exact 4-connected reference instead.
24. **Why is POGEMA reference-only?** *(Scope)* We adopted POGEMA's standardised SoC and CSR definitions without installing or executing the POGEMA simulator.
25. **What is missing for physical AGV deployment?** *(Future work)* Real AGV power calibration, continuous kinematics/acceleration limits, swept-area collision geometry, hardware-in-the-loop testing, and deadlock-free fleet control.
26. **Why did we normalise $J_{\text{norm}}$ instead of using $w_t T + w_e E$?** *(Math/Audit fix)* Adding seconds and joules directly is dimensionally inconsistent; normalising by $T_{\text{ref}}$ and $E_{\text{ref}}$ makes $W_t + W_E = 1$ dimensionless.
27. **How does quantisation $T_{\text{quant}} = \lceil T_{\text{cont}}/\Delta t \rceil \Delta t - T_{\text{cont}}$ affect the model?** *(Implemented feature)* Reservations lock integer slots, so $T_{\text{quant}}$ is explicitly tracked and charged idle power $P_{\text{idle}} T_{\text{quant}}$ in `energy_model.py`.
28. **Why didn't `T_disc` replace `T_cont` in speed selection?** *(Design)* With $\Delta t = 1\text{ s}$ and $d = 1\text{ m}$, both $v=0.5$ and $v=0.7$ ceil to $2\text{ s}$, hiding speed differences; using $T_{\text{cont}}$ preserves physical speed sensitivity while `dur_steps` enforces discrete reservations.
29. **What happens if `best_of_k_v3` fails for all $K$ orders?** *(Implemented feature)* It returns `None` and is counted as a failure; failed runs are never assigned synthetic costs or included in conditional gap denominators.
30. **What is start-cell reservation (`D=6`) and why is it not a completeness proof?** *(Observation)* Locking not-yet-planned AGV starts for $D=6$ steps raised `K=1` success from `22/30` and `21/30` to `30/30`, but it is a heuristic remedy, not a completeness guarantee.
31. **How does `replan_blocked_edge` work?** *(Implemented feature)* It removes the blocked edge from $G$, keeps executed prefixes up to `block_step`, and replans only affected AGVs from their `block_step` states around unaffected reservations.
32. **Why did GTernal Robotarium data not calibrate our AGV?** *(Observation)* GTernal is a miniature differential-drive robot where base power $P_0$ is `95.7%` of mean power; it serves only as a different-robot sanity check.
33. **Why does `longest_first` outperform `shortest_first` in Exp E/F?** *(Observation)* Planning longer-route AGVs first (`18/20`) avoids having short-route AGVs park on goals that block longer corridors, though sample size (`n=20`) is modest.
34. **What is the difference between `validate_fleet_paths` and `detect_wait_for_cycles`?** *(Implemented feature)* `validate_fleet_paths` checks discrete reservation rules (vertex, swap, edge, headway, parking); `detect_wait_for_cycles` inspects wait-for dependencies for potential deadlocks.
35. **What does Holm-Bonferroni correction do?** *(Stats fact)* Controls the family-wise error rate across multiple comparisons within a scenario by adjusting raw p-values upward.
36. **Is this the first turn- and energy-aware MAPF planner?** *(Positioning)* No—turn-aware MAPF, energy-aware routing, and reservation tables exist in prior literature. Our contribution is the integrated, audited, open-source implementation and honest experimental evaluation.

---

## F. Limitations to Admit Openly
- **Assumed physical parameters:** All kinematics/energy constants and INR tariffs are `[ASSUMED]`.
- **No industrial AGV calibration or physical robot trials:** Simulation only.
- **Discrete point-agent collision model:** No physical footprint or swept turning area; not industrial safety-certified.
- **No global fleet optimality or completeness guarantee:** Prioritised planning is incomplete.
- **Partial external benchmark coverage:** Moving AI (`110` runs) and SafeLog (`32` runs) were 240s time-guarded; lifelong throughput (`n=3` seeds) is exploratory/incomplete.
- **Negative congestion result:** `kappa > 0` showed no one-shot benefit (`p_holm = 1.0`).
