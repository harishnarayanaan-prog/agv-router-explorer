# Architecture (`ARCHITECTURE.md`)

## System Overview
- **Frontend (`frontend/`):** React 19 + TypeScript + Vite + Three.js (`Warehouse2D.tsx`, `Warehouse3D.tsx`, `floorLabels.ts`, `App.tsx`). Built to `D:\Projects\AGVRouterExplorer\simulation\` with `base: "/agv-router-explorer/simulation/"`.
- **Backend (`backend/`):** FastAPI (`app/main.py`) + Pydantic v2 schemas (`app/schemas/models.py`) + deterministic scenario catalog (`app/scenarios/catalog.py`) + planner adapter (`app/adapters/planner_adapter.py`).
- **Planner Integration:** `planner_adapter.py` imports `algo.py`, `energy_model.py`, `reservations.py`, and `evaluation.py` from `python/`, executes `cost_to_go_v3`, `prioritized_v3`, `compute_priority_orders`, `best_of_k_v3`, `repair_v3`, `replan_blocked_edge`, and `validate_fleet_paths`, and decomposes each step into reconciled segment metrics.
- **Data Flow:** Frontend `POST /api/v1/simulations` -> Backend invokes Python planner -> Returns reconciled routes, segments, candidate orders, metrics, and events -> Frontend renders 2D/3D scene and interpolates playback along discrete backend schedules.
