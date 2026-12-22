# AGV Fleet Digital Twin

Interactive 2D & 3D Digital Twin for turn-aware, speed-selective, energy-modelled multi-AGV routing, integrated inside the `agv-router-explorer` repository.

- **Public Simulator URL:** https://harishnarayanaan-prog.github.io/agv-router-explorer/simulation/
- **Research Explorer Home:** https://harishnarayanaan-prog.github.io/agv-router-explorer/

## Key Features
- **Single Source of Truth:** Backend FastAPI service imports `python/algo.py`, `energy_model.py`, `reservations.py`, and `evaluation.py` directly—no JS reimplementation of the planner.
- **Floor-Anchored Route Cost Labels:** Two-line `TIME: X.X s` / `ENERGY: Y.Y J` labels anchored directly to the warehouse floor in both 2D SVG and 3D Three.js (`PlaneGeometry` + `CanvasTexture`), with Summary / Detailed / Clean modes and collision-aware placement.
- **Six Deterministic Scenarios:**
  1. Single AGV Heading-Aware A* (`scenario_1_heading_astar`)
  2. Multi-AGV Reservation Coordination (`scenario_2_reservation_coord`)
  3. Best-of-K Priority Order Search (`scenario_3_best_of_k`)
  4. Local Path Repair (`scenario_4_local_repair`)
  5. Dynamic Blockage & Recovery (`scenario_5_dynamic_blockage`)
  6. Complete Multi-AGV Fleet Operation (`scenario_6_complete_fleet`)
- **Playback & Exports:** Deterministic playback (`0.25x`–`4x`), step-forward, interactive edge blocking, JSON & CSV export.

## Running Locally
1. **Backend:**
   ```powershell
   cd D:\Projects\AGVRouterExplorer\simulation\agv-fleet-digital-twin\backend
   $env:ALLOWED_ORIGINS="http://localhost:5173"
   uvicorn app.main:app --host 127.0.0.1 --port 8000
   ```
2. **Frontend:**
   ```powershell
   cd D:\Projects\AGVRouterExplorer\simulation\agv-fleet-digital-twin\frontend
   $env:VITE_API_BASE_URL="http://127.0.0.1:8000"
   npm run dev
   ```

## Limitations
All physical and tariff parameters are `[ASSUMED]`; discrete point-agent model (no physical footprint); prioritised planning is incomplete and not globally optimal.
