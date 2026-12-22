"""FastAPI backend for AGV Fleet Digital Twin (serves real Python research planner)."""
import csv
import io
import logging
import os
import time
import uuid
from typing import Any, Dict, List

from fastapi import FastAPI, HTTPException, Query, Response
from fastapi.middleware.cors import CORSMiddleware

from app.adapters.planner_adapter import algo, run_scenario_planning
from app.scenarios.catalog import SCENARIOS
from app.schemas.models import EdgeBlockRequest, SimulationCreateRequest

logging.basicConfig(level=logging.INFO, format="%(asctime)s %(levelname)s %(message)s")
logger = logging.getLogger("agv_twin_api")

app = FastAPI(
    title="AGV Fleet Digital Twin API",
    version="3.0.0",
    description="Executes the pinned Python research planner (algo.py, energy_model.py, reservations.py, evaluation.py).",
)

_origins_env = os.environ.get("ALLOWED_ORIGINS", "https://harishnarayanaan-prog.github.io")
ALLOWED_ORIGINS: List[str] = [o.strip() for o in _origins_env.split(",") if o.strip()]

app.add_middleware(
    CORSMiddleware,
    allow_origins=ALLOWED_ORIGINS,
    allow_credentials=False,
    allow_methods=["GET", "POST", "OPTIONS"],
    allow_headers=["Content-Type"],
)

# Deterministic in-memory session store (note: sessions reset on container restart)
SESSIONS: Dict[str, Dict[str, Any]] = {}
MAX_SESSIONS = 100


@app.middleware("http")
async def add_security_headers(request, call_next):
    response = await call_next(request)
    response.headers["X-Content-Type-Options"] = "nosniff"
    response.headers["Referrer-Policy"] = "strict-origin-when-cross-origin"
    return response


@app.get("/health")
def health():
    return {"status": "ok", "planner": "algo.py:v3", "sessions": len(SESSIONS)}


@app.get("/api/v1/version")
def version():
    return {
        "api_version": "3.0.0",
        "planner_module": getattr(algo, "__name__", "algo"),
        "storage": "in-memory (ephemeral across restarts)",
    }


@app.get("/api/v1/scenarios")
def list_scenarios():
    return {
        "scenarios": [
            {
                "id": s["id"],
                "title": s["title"],
                "subtitle": s["subtitle"],
                "width": s["width"],
                "height": s["height"],
                "default_k": s["default_k"],
                "default_strategy": s["default_strategy"],
                "default_repair": s["default_repair"],
                "default_seed": s["default_seed"],
            }
            for s in SCENARIOS.values()
        ]
    }


@app.get("/api/v1/scenarios/{scenario_id}")
def get_scenario(scenario_id: str):
    if scenario_id not in SCENARIOS:
        raise HTTPException(status_code=404, detail="Scenario not found")
    return SCENARIOS[scenario_id]


@app.post("/api/v1/simulations")
def create_simulation(req: SimulationCreateRequest):
    if req.scenario_id not in SCENARIOS:
        raise HTTPException(status_code=404, detail="Scenario not found")
    if len(SESSIONS) >= MAX_SESSIONS:
        oldest = next(iter(SESSIONS))
        SESSIONS.pop(oldest, None)
    try:
        result = run_scenario_planning(
            scenario_id=req.scenario_id,
            seed=req.seed,
            k_orders=req.k_orders,
            strategy=req.strategy,
            enable_repair=req.enable_repair,
            w_t=req.w_t,
            w_e=req.w_e,
            speeds=req.speeds,
            headway_steps=req.headway_steps,
            start_reserve_steps=req.start_reserve_steps,
            trigger_blockage=req.trigger_blockage,
        )
    except ValueError as exc:
        raise HTTPException(status_code=400, detail=str(exc)) from exc

    sim_id = uuid.uuid4().hex[:12]
    SESSIONS[sim_id] = {
        "simulation_id": sim_id,
        "status": "READY",
        "created_at": time.time(),
        "request": req.model_dump(),
        "data": result,
    }
    return {"simulation_id": sim_id, "status": "READY", **result}


def _get_session(sim_id: str) -> Dict[str, Any]:
    if sim_id not in SESSIONS:
        raise HTTPException(status_code=404, detail="Simulation session not found")
    return SESSIONS[sim_id]


@app.get("/api/v1/simulations/{sim_id}")
def get_simulation(sim_id: str):
    s = _get_session(sim_id)
    return {"simulation_id": sim_id, "status": s["status"], **s["data"]}


@app.post("/api/v1/simulations/{sim_id}/start")
def start_simulation(sim_id: str):
    s = _get_session(sim_id)
    s["status"] = "RUNNING"
    return {"simulation_id": sim_id, "status": s["status"]}


@app.post("/api/v1/simulations/{sim_id}/pause")
def pause_simulation(sim_id: str):
    s = _get_session(sim_id)
    s["status"] = "PAUSED"
    return {"simulation_id": sim_id, "status": s["status"]}


@app.post("/api/v1/simulations/{sim_id}/reset")
def reset_simulation(sim_id: str):
    s = _get_session(sim_id)
    req = SimulationCreateRequest(**s["request"])
    s["data"] = run_scenario_planning(
        scenario_id=req.scenario_id,
        seed=req.seed,
        k_orders=req.k_orders,
        strategy=req.strategy,
        enable_repair=req.enable_repair,
        w_t=req.w_t,
        w_e=req.w_e,
        speeds=req.speeds,
        headway_steps=req.headway_steps,
        start_reserve_steps=req.start_reserve_steps,
        trigger_blockage=False,
    )
    s["status"] = "READY"
    return {"simulation_id": sim_id, "status": s["status"], **s["data"]}


@app.post("/api/v1/simulations/{sim_id}/block-edge")
def block_edge(sim_id: str, req: EdgeBlockRequest):
    s = _get_session(sim_id)
    data = s["data"]
    sc_id = data["scenario"]["id"]
    cfg = data["config"]
    # Run fresh planning with explicit edge block via replan_blocked_edge on current routes
    from app.adapters.planner_adapter import _resolve_agents, energy_model, evaluation, extract_route_data, reservations
    sc = SCENARIOS[sc_id]
    g, agents, _ = _resolve_agents(sc, cfg["seed"])
    ep = energy_model.EnergyParams(speeds=tuple(cfg["speeds"]))
    obj = evaluation.ObjectiveConfig(W_t=cfg["w_t"], W_E=cfg["w_e"], T_ref=cfg["t_ref"], E_ref=cfg["e_ref"])
    h_cache = {(a[2], "full"): algo.cost_to_go_v3(g, a[2], "full", obj, ep) for a in agents}
    t_max = max(250, 6 * (sc["width"] + sc["height"]))

    cur_paths = {}
    for r in data["routes"]:
        if r["solved"]:
            cur_paths[r["agv_id"]] = [((wp["x"], wp["y"]), wp["heading"], wp["step"], wp["speed"]) for wp in r["waypoints"]]

    new_paths, _ = algo.replan_blocked_edge(
        g, agents, cur_paths, (tuple(req.u), tuple(req.v)), req.block_step,
        mode="full", obj=obj, ep=ep, t_max=t_max, headway_steps=cfg["headway_steps"]
    )
    if new_paths is None:
        raise HTTPException(status_code=409, detail="No feasible detour found after blocking edge.")
    valid, msg = reservations.validate_fleet_paths(new_paths, headway_steps=cfg["headway_steps"])
    if not valid:
        raise HTTPException(status_code=409, detail=f"Validation failed: {msg}")

    ev_new = evaluation.evaluate_fleet(new_paths, mode="full", obj=obj, ep=ep)
    lb_tot = data["metrics"]["lower_bound_cost"]
    routes = []
    for aid in range(len(agents)):
        lb_i = h_cache[(agents[aid][2], "full")].get((agents[aid][0], agents[aid][1]), 0.0)
        routes.append(extract_route_data(
            aid, agents[aid], new_paths[aid], ep, obj, lb_i,
            replanned_after_step=req.block_step if new_paths[aid] != cur_paths[aid] else None,
        ))
    data["routes"] = routes
    data["blocked_edges"].append({"u": list(req.u), "v": list(req.v), "block_step": req.block_step})
    data["metrics"]["normalized_objective"] = ev_new["J_norm"]
    data["metrics"]["estimated_energy_J"] = ev_new["energy_J"]
    data["metrics"]["sum_completion_s"] = ev_new["sum_completion_s"]
    data["metrics"]["makespan_s"] = ev_new["makespan_s"]
    data["metrics"]["certified_gap_pct"] = ((ev_new["J_search"] - lb_tot) / lb_tot * 100.0) if lb_tot > 0 else 0.0
    data["metrics"]["replans"] += 1
    data["events"].append({
        "seq": len(data["events"]) + 1,
        "step": req.block_step,
        "event_type": "REPLAN_COMPLETED",
        "agv_id": None,
        "message": f"Blocked {list(req.u)}<->{list(req.v)} at step {req.block_step}; replanned (J_norm={ev_new['J_norm']:.3f})",
        "data": {"u": list(req.u), "v": list(req.v)},
    })
    return {"simulation_id": sim_id, "status": s["status"], **data}


@app.post("/api/v1/simulations/{sim_id}/unblock-edge")
def unblock_edge(sim_id: str):
    return reset_simulation(sim_id)


@app.get("/api/v1/simulations/{sim_id}/events")
def get_events(sim_id: str):
    s = _get_session(sim_id)
    return {"simulation_id": sim_id, "events": s["data"]["events"]}


@app.get("/api/v1/simulations/{sim_id}/results")
def get_results(sim_id: str):
    s = _get_session(sim_id)
    return {"simulation_id": sim_id, "metrics": s["data"]["metrics"], "routes": s["data"]["routes"]}


@app.get("/api/v1/simulations/{sim_id}/export")
def export_simulation(sim_id: str, format: str = Query(default="json", pattern="^(json|csv)$")):
    s = _get_session(sim_id)
    data = s["data"]
    if format == "json":
        return {"simulation_id": sim_id, "exported_at": time.time(), **data}
    buf = io.StringIO()
    writer = csv.writer(buf)
    writer.writerow(["agv_id", "segment_id", "type", "start_v", "end_v", "speed_mps", "start_step", "end_step", "time_s", "energy_J", "cum_time_s", "cum_energy_J"])
    for r in data["routes"]:
        for seg in r["segments"]:
            writer.writerow([
                seg["agv_id"], seg["segment_id"], seg["segment_type"],
                seg["start_vertex"], seg["end_vertex"], seg["speed_mps"],
                seg["start_step"], seg["end_step"],
                round(seg["segment_total_time_s"], 4), round(seg["segment_total_energy_J"], 4),
                round(seg["cumulative_time_s"], 4), round(seg["cumulative_energy_J"], 4),
            ])
    return Response(content=buf.getvalue(), media_type="text/csv", headers={"Content-Disposition": f"attachment; filename=sim_{sim_id}.csv"})
