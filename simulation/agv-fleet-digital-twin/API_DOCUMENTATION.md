# API Documentation (`API_DOCUMENTATION.md`)

Base URL: Public HTTPS FastAPI backend (`VITE_API_BASE_URL`).

| Method & Path | Description |
|---|---|
| `GET /health` | Health check (`{"status": "ok", "planner": "algo.py:v3", "sessions": N}`) |
| `GET /api/v1/version` | API and planner module version |
| `GET /api/v1/scenarios` | List all 6 deterministic scenarios |
| `GET /api/v1/scenarios/{scenario_id}` | Full scenario specification |
| `POST /api/v1/simulations` | Run planner (`scenario_id, seed, k_orders, strategy, enable_repair, w_t, w_e, speeds, headway_steps, start_reserve_steps, trigger_blockage`) |
| `GET /api/v1/simulations/{sim_id}` | Retrieve session state |
| `POST /api/v1/simulations/{sim_id}/start` | Mark session RUNNING |
| `POST /api/v1/simulations/{sim_id}/pause` | Mark session PAUSED |
| `POST /api/v1/simulations/{sim_id}/reset` | Reset session & unblock edges |
| `POST /api/v1/simulations/{sim_id}/block-edge` | Block edge `{u, v, block_step}` and invoke `replan_blocked_edge()` |
| `POST /api/v1/simulations/{sim_id}/unblock-edge` | Clear blocked edges and replan |
| `GET /api/v1/simulations/{sim_id}/events` | Retrieve chronological event log |
| `GET /api/v1/simulations/{sim_id}/results` | Retrieve fleet metrics and routes |
| `GET /api/v1/simulations/{sim_id}/export?format=json\|csv` | Export full JSON or segment CSV |
