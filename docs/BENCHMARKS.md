# Benchmark & Dataset Sources (`BENCHMARKS.md`)

No public warehouse-AGV dataset containing paired speed, turning, and battery power measurements was found. Consequently, all physical and cost parameters in `python/algo.py` remain **`[ASSUMED]`** toy parameters.

Note: The cobot-arm energy dataset (IEEE DataPort / SDU, UR3e and UR10e robotic manipulators) is **not applicable to AGVs** and is excluded.

---

## 1. Moving AI MAPF Benchmark
- **What it is:** Standard grid-based Multi-Agent Pathfinding (MAPF) maps and random scenario files (`empty-16-16`, `random-32-32-10`, `room-32-32-4`, `warehouse-10-20-10-2-1`).
- **Licence:** Open Data Commons Attribution License (ODC-By).
- **Citation:** Stern, R., Sturtevant, N. R., Felner, A., Koenig, S., Ma, H., Walker, T. T., Li, J., Atzmon, D., Cohen, L., Kumar, T. K. S., Boyarski, E., & Barták, R. (2019). *Multi-Agent Pathfinding: Definitions, Variants, and Benchmarks*. Symposium on Combinatorial Search (SoCS).
- **What it justifies:** Comparing turn-aware (`B2`) vs turn-and-energy-aware (`Full`, `K=1` and `K=10`) prioritised planning on standard 4-connected grid topologies, measuring success rate, SoC (steps), and certified gap bound `(C_PP - LB)/LB`.
- **What it does NOT justify:** Comparing Python prototype runtimes against published C++ MAPF solvers, or claiming real-world energy savings (since physical parameters are assumed). Note also that Moving AI `.scen` `optimal_length` values are 8-connected (octile) distances, whereas our planner is 4-connected.

## 2. SafeLog Automated Warehouse Graphs
- **What it is:** Automated warehouse graph benchmark (`test_nodes.txt`, `test_edgesX.txt` for `X = 0` spanning tree through `X = 20` full grid, and `testAssignment.txt`) from Zenodo record `4439404`.
- **Licence:** Creative Commons Attribution 4.0 (CC-BY 4.0).
- **Citation:** Hvězda, J., Rybecký, T., Kulich, M., & Přeučil, L. (2018). *Context-Aware Route Planning for Automated Warehouses*. IEEE International Conference on Intelligent Transportation Systems (ITSC), doi: `10.1109/ITSC.2018.8569712`.
- **What it justifies:** Testing how prioritised planning success rate and certified gap vary with graph edge density (from sparse tree-like corridors with few passing places to dense grids).
- **What it does NOT justify:** Continuous kinematics or real-world warehouse throughput claims.

## 3. POGEMA Benchmark (Metrics Only)
- **What it is:** Partially Observable Grid Environment for Multiple Agents (POGEMA) benchmark. **We do NOT run POGEMA.**
- **Citation:** Skrynnik, A., Andreychuk, A., Borzilov, A., Chernyavskiy, A., Yakovlev, K., & Panov, A. (2024). *POGEMA: A Benchmark Platform for Cooperative Multi-Agent Pathfinding*. NeurIPS 2024 Datasets and Benchmarks Track.
- **What it justifies:** Standardised metric definitions used in our reporting:
  - **SoC (Sum of Costs):** total steps across all agents (lower is better).
  - **CSR (Cooperative Success Rate):** fraction of instances in which all agents reach their goals within `t_max`.
  - **Throughput (lifelong):** total goals reached per simulation step.

## 4. GTernal Robotarium Energy Dataset (Sanity Check Only)
- **What it is:** Real-world power telemetry (`v_cmd`, `omega_cmd`, `power_mW`) from small differential-drive GTernal robots on the Georgia Tech Robotarium (`https://github.com/y4ssn/robotarium-energy-predictor`, `arXiv:2603.13908`, **preprint**).
- **Licence:** MIT License.
- **What it justifies:** A sanity check on whether linear/angular velocity features explain power variance on a real small mobile robot (reproducing the preprint's observation that base/idle power dominates and velocity features explain ~14–25% of variance).
- **What it does NOT justify:** Calibration of our warehouse AGV planner's parameters (`a0, a2, beta, gamma`), because GTernal is a completely different, miniature differential-drive platform.

## 5. Jaramillo-Morales et al. (2020) — Power Model Structure
- **What it is:** Published mobile-robot energy model supporting a straight-line motion plus rotation/turning power structure.
- **Citation:** Jaramillo-Morales, M. F., Dogru, S., Gomez-Mendoza, J. B., & Marques, L. (2020). *Energy estimation for differential drive mobile robots on straight and rotational trajectories*. International Journal of Advanced Robotic Systems (IJARS), doi: `10.1177/1729881420909654`.
- **What it justifies:** Qualitative support for separating straight-driving energy from rotational/turning energy in our cost model.
- **What it does NOT justify:** Copying numerical parameters without reading and calibrating against the specific robot platform in the paper.
