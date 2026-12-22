# Raspberry Pi 4 & Low-Cost Embedded Deployment Feasibility (`RASPBERRY_PI_FEASIBILITY.md`)

**Date:** 2026-12-22  
**Status:** **PROPOSED HARDWARE ARCHITECTURE — Physical Raspberry Pi 4 hardware was NOT tested.**  
*(All RAM and runtime figures below are measured on the x86 Windows development host or noted as static dependency analysis; they are NOT Pi 4 benchmarks.)*

---

## 1. Software Dependencies & ARM64 Compatibility
- **Core Planner (`algo.py`, `energy_model.py`, `cost_model.py`, `reservations.py`, `evaluation.py`):**
  - Uses **Python 3.10+ standard library only** (`dataclasses`, `heapq`, `math`, `random`, `typing`, `json`).
  - Zero third-party runtime dependencies (`numpy`, `scipy`, `matplotlib` are only needed for offline statistical analysis and chart generation, not for routing).
  - **ARM64 / Raspberry Pi OS Compatibility:** Standard CPython on 64-bit Raspberry Pi OS (Debian-based) ships with all required standard library modules out of the box.
- **Optional Communication Layer (Proposed):** Lightweight HTTP/WebSocket (`http.server` / `websockets`) or MQTT (`paho-mqtt`) — pure Python, ARM64-compatible, **not yet implemented**.

## 2. Measured Host Memory & Scaling (x86 Host Only)
Measured via Python `tracemalloc` running `algo.best_of_k_v3(..., K=10)` on this Windows host:
- `8x8` grid, `N = 10` AGVs: **0.64 MB** peak traced Python memory.
- `12x12` grid, `N = 20` AGVs: **2.14 MB** peak traced Python memory.
- **Runtime Scaling (x86 host, `exp_ghi_topology_blockage.json`):** `12x12` grid `K=10` mean planning time grew from `0.047 s` (`N=2`) to `1.915 s` (`N=20`). On a Raspberry Pi 4 (quad-core ARM Cortex-A72 @ 1.5/1.8 GHz), single-thread Python execution is expected to be slower than an x86 desktop CPU; exact Pi 4 latency is **UNVERIFIED** until benchmarked on hardware.
- **Best-of-K Burden:** `K=10` multiplies planning work by up to 10× compared to `K=1` (`0.256 s` vs `0.089 s` on `8x8, N=10` on x86). On constrained hardware, `K` can be tuned (e.g. `K=5` or `longest_first` single-pass) or parallelised across Pi 4's 4 CPU cores using `multiprocessing`.

## 3. Architectural Decision: Centralised vs Distributed
- **Configuration A — Centralised Fleet Planning (Recommended):**
  - One **Raspberry Pi 4 Model B (4 GB RAM; 2 GB also ample for `<10 MB` planner memory)** acts as the **Central Coordinator** (Tier 1), holding the shared warehouse graph, global `Reservations` table, Best-of-K planner, and replanning logic.
  - Individual AGVs do **not** need a full copy of the fleet optimiser.
- **Configuration B — Distributed Onboard Planning:**
  - Each AGV runs its own planner; requires synchronising full reservation tables over Wi-Fi and risks race conditions/split-brain conflicts without a consensus protocol.
- **Three-Tier Low-Cost Hardware Architecture (PROPOSED):**
  - **Tier 1 (Central Fleet Planner):** Raspberry Pi 4 Model B (4 GB / 2 GB) or Raspberry Pi 5 running Python 3.11+ central coordinator.
  - **Tier 2 (Onboard AGV Execution — Optional Linux SBC):** Raspberry Pi Zero 2 W (512 MB RAM) or Raspberry Pi 3B+ for waypoint reception, local state/odometry fusion, and Wi-Fi telemetry (if not handled directly by ESP32).
  - **Tier 3 (Real-Time Motor & Safety Control):** **ESP32** microcontroller per AGV handling PWM motor drivers, quadrature wheel encoders, IMU, ultrasonic/ToF obstacle sensors, and **hardware-independent emergency stop**.
  - **Safety Rule:** Emergency stop and obstacle braking MUST execute locally on Tier 3 (ESP32/hardware relay) without waiting for Wi-Fi or central Python planning.

## 4. Executable Raspberry Pi 4 Benchmark Plan (When Hardware Is Available)
```bash
# On Raspberry Pi OS (64-bit)
uname -a && python3 --version
git clone https://github.com/harishnarayanaan-prog/agv-router-explorer.git
cd agv-router-explorer
python3 -m unittest discover -s python -p "test_*.py" -v
# Run resource-bounded planner benchmark for N in {1, 2, 4, 8, 10}
python3 python/benchmark_runner.py
```
Measure and record: OS version, Python version, wall-clock planning time per `N`, peak RSS memory (`/usr/bin/time -v`), CPU temperature/throttling (`vcgencmd measure_temp`), and Wi-Fi round-trip latency.
