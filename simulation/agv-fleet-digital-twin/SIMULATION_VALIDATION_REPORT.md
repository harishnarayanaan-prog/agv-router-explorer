# Simulation Validation Report (`SIMULATION_VALIDATION_REPORT.md`)

**Date:** 2026-12-22  
**Planner Source Commit:** `b40a5cd36474a9b680aaf720d519d25d6976ab97`  
**Frontend URL:** `https://harishnarayanaan-prog.github.io/agv-router-explorer/simulation/`  
**Backend Deployment Status:** **NOT DEPLOYED TO PUBLIC CLOUD** (no Render/Railway/Fly CLI or account authenticated locally; `Dockerfile`, `deployment/render.yaml`, and `deployment/railway.json` prepared and tested locally via FastAPI `TestClient`).

## Test Results
1. **Research Core Suite (`python -m unittest discover -s python -p "test_*.py" -v`):** **27/27 passed in 0.343 s**.
2. **Backend API & Planner Adapter (`python -m unittest discover -s tests -v`):** **5/5 passed in 1.398 s**:
   - Verified `/health`, `/api/v1/version`, `/api/v1/scenarios` (all 6 scenarios), `POST /api/v1/simulations` across all 6 scenarios, exact segment-to-route time & energy reconciliation, input validation (`422`/`404`), CORS (`https://harishnarayanaan-prog.github.io`), lifecycle (`start`/`pause`), and CSV/JSON export.
3. **Frontend TypeScript + Vite Production Build (`npm run build`):** **PASS** (`tsc` 0 errors, Vite built `simulation/index.html` + `simulation/assets/*` in `4.36 s`).

## Six Scenarios Verified (via Backend TestClient)
- `scenario_1_heading_astar`: Feasible, compares physical `J_norm` against distance-first B1.
- `scenario_2_reservation_coord`: Feasible, resolves 2-AGV head-on corridor swap on `7x5` siding map.
- `scenario_3_best_of_k`: Feasible, evaluates all 10 candidate priority orders (`8x8`, `N=8`).
- `scenario_4_local_repair`: Feasible, exposes `pre_repair_j_norm` vs post-`repair_v3` `J_norm`.
- `scenario_5_dynamic_blockage`: Feasible, triggers `replan_blocked_edge()` on an active edge (`len(blocked_edges) == 1`).
- `scenario_6_complete_fleet`: Feasible, `10x10` `N=10` fleet with mixed strategy + `repair_v3` + CSV/JSON export.

## Remaining Action for Public Backend
Deploy `simulation/agv-fleet-digital-twin/deployment/render.yaml` on Render (or `railway.json` on Railway) to obtain the public HTTPS backend URL, then enter it in the simulator's API modal or set `VITE_API_BASE_URL` and rebuild.
