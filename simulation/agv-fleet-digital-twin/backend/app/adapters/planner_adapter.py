"""Adapter that imports and runs the actual research Python modules without modifying them."""
import os
import random
import sys
import time
from typing import Any, Dict, List, Optional, Tuple

# Locate repo python/ directory
_THIS_DIR = os.path.dirname(os.path.abspath(__file__))
_CANDIDATES = [
    os.environ.get("AGV_RESEARCH_PYTHON", ""),
    os.path.abspath(os.path.join(_THIS_DIR, "..", "..", "..", "..", "..", "python")),
    "/app/python",
]
for _p in _CANDIDATES:
    if _p and os.path.isdir(_p) and _p not in sys.path:
        sys.path.insert(0, _p)
        break

import algo  # noqa: E402
import cost_model  # noqa: E402
import energy_model  # noqa: E402
import evaluation  # noqa: E402
import reservations  # noqa: E402

from app.scenarios.catalog import SCENARIOS  # noqa: E402


def _resolve_agents(scenario: Dict[str, Any], seed_override: Optional[int]) -> Tuple[Dict, List[Tuple[Tuple[int, int], int, Tuple[int, int]]], int]:
    w, h = scenario["width"], scenario["height"]
    blocked = set(tuple(c) for c in scenario["blocked"])
    g = algo.build_grid(w, h, blocked=blocked)
    seed = seed_override if seed_override is not None else scenario["default_seed"]
    ag_spec = scenario["agents"]
    if isinstance(ag_spec, str) and ag_spec.startswith("random:"):
        _, n_str, _ = ag_spec.split(":")
        n_agvs = int(n_str)
        rng = random.Random(seed)
        cells = sorted(g.keys())
        pick = rng.sample(cells, 2 * n_agvs)
        agents = [(pick[i], rng.randrange(4), pick[n_agvs + i]) for i in range(n_agvs)]
    else:
        agents = [(tuple(s), int(hdg), tuple(gl)) for (s, hdg, gl) in ag_spec]
    return g, agents, seed


def extract_route_data(
    agv_id: int,
    agent: Tuple[Tuple[int, int], int, Tuple[int, int]],
    path: List[Tuple[Tuple[int, int], int, int, Optional[float]]],
    ep: energy_model.EnergyParams,
    obj: evaluation.ObjectiveConfig,
    lb_cost: float,
    repaired_flag: bool = False,
    replanned_after_step: Optional[int] = None,
) -> Dict[str, Any]:
    """Decompose an actual planner path into reconciled segment-level and route-level costs."""
    segments = []
    cum_t = 0.0
    cum_e = 0.0
    tot_dist = tot_t_move = tot_t_turn = tot_t_wait = tot_t_quant = 0.0
    tot_e_move = tot_e_turn = tot_e_idle = 0.0
    turns = waits = 0

    for idx, ((v, h, t, _), (w, h2, t2, sp)) in enumerate(zip(path, path[1:])):
        if v == w:
            wait_s = (t2 - t) * ep.dt
            e_idle = energy_model.idle_energy(wait_s, ep)
            cum_t += wait_s
            cum_e += e_idle
            tot_t_wait += wait_s
            tot_e_idle += e_idle
            waits += (t2 - t)
            seg_type = "wait"
            segments.append({
                "segment_id": f"agv{agv_id}_seg{idx}",
                "agv_id": agv_id,
                "start_vertex": list(v),
                "end_vertex": list(w),
                "segment_type": seg_type,
                "distance_m": 0.0,
                "speed_mps": None,
                "start_heading": h,
                "end_heading": h2,
                "start_step": t,
                "end_step": t2,
                "turn_angle_rad": 0.0,
                "movement_time_s": 0.0,
                "turning_time_s": 0.0,
                "stop_penalty_s": 0.0,
                "waiting_duration_s": wait_s,
                "quantisation_slack_s": 0.0,
                "movement_energy_J": 0.0,
                "turn_energy_J": 0.0,
                "idle_energy_J": e_idle,
                "segment_total_time_s": wait_s,
                "segment_total_energy_J": e_idle,
                "cumulative_time_s": cum_t,
                "cumulative_energy_J": cum_e,
            })
        else:
            vel = sp if sp is not None else ep.vmax
            kin = energy_model.move_kinematics(h, h2, vel, ep)
            en = energy_model.move_energy(h, h2, vel, ep, t_quant=kin["t_quant"])
            t_seg = kin["t_disc"]  # equals t_drive + t_rot + t_stop + t_quant
            e_seg = en["e_total"]
            cum_t += t_seg
            cum_e += e_seg
            tot_dist += ep.d
            tot_t_move += kin["t_drive"]
            tot_t_turn += kin["t_rot"] + kin["t_stop"]
            tot_t_quant += kin["t_quant"]
            tot_e_move += en["e_straight"]
            tot_e_turn += en["e_rot"] + en["e_stop"]
            tot_e_idle += en["e_quant_idle"]
            if kin["turned"] > 0:
                turns += 1
            if replanned_after_step is not None and t >= replanned_after_step:
                seg_type = "replanned"
            elif repaired_flag:
                seg_type = "repaired"
            elif kin["turned"] > 0:
                seg_type = "turn"
            else:
                seg_type = "straight"

            segments.append({
                "segment_id": f"agv{agv_id}_seg{idx}",
                "agv_id": agv_id,
                "start_vertex": list(v),
                "end_vertex": list(w),
                "segment_type": seg_type,
                "distance_m": ep.d,
                "speed_mps": vel,
                "start_heading": h,
                "end_heading": h2,
                "start_step": t,
                "end_step": t2,
                "turn_angle_rad": kin["theta_rad"],
                "movement_time_s": kin["t_drive"],
                "turning_time_s": kin["t_rot"],
                "stop_penalty_s": kin["t_stop"],
                "waiting_duration_s": 0.0,
                "quantisation_slack_s": kin["t_quant"],
                "movement_energy_J": en["e_straight"],
                "turn_energy_J": en["e_rot"] + en["e_stop"],
                "idle_energy_J": en["e_quant_idle"],
                "segment_total_time_s": t_seg,
                "segment_total_energy_J": e_seg,
                "cumulative_time_s": cum_t,
                "cumulative_energy_J": cum_e,
            })

    ev_path = evaluation.evaluate_path(path, mode="full", obj=obj, ep=ep)
    return {
        "agv_id": agv_id,
        "start": list(agent[0]),
        "goal": list(agent[2]),
        "initial_heading": agent[1],
        "solved": True,
        "waypoints": [{"x": v[0], "y": v[1], "heading": h, "step": t, "speed": sp} for (v, h, t, sp) in path],
        "segments": segments,
        "total_distance_m": tot_dist,
        "movement_time_s": tot_t_move,
        "turning_time_s": tot_t_turn,
        "waiting_time_s": tot_t_wait,
        "quantisation_slack_s": tot_t_quant,
        "elapsed_time_s": ev_path["t_elapsed"],
        "movement_energy_J": tot_e_move,
        "turn_energy_J": tot_e_turn,
        "idle_energy_J": tot_e_idle,
        "total_energy_J": ev_path["energy_J"],
        "turns": turns,
        "waits": waits,
        "steps": ev_path["steps"],
        "j_norm": ev_path["J_norm"],
        "lb_cost": lb_cost,
    }


def run_scenario_planning(
    scenario_id: str,
    seed: Optional[int] = None,
    k_orders: Optional[int] = None,
    strategy: Optional[str] = None,
    enable_repair: Optional[bool] = None,
    w_t: float = 0.5,
    w_e: float = 0.5,
    speeds: Optional[List[float]] = None,
    headway_steps: int = 0,
    start_reserve_steps: int = 0,
    trigger_blockage: Optional[bool] = None,
) -> Dict[str, Any]:
    """Execute the real Python research planner for a scenario and return structured twin state."""
    if scenario_id not in SCENARIOS:
        raise KeyError(f"Unknown scenario_id: {scenario_id}")
    sc = SCENARIOS[scenario_id]
    g, agents, used_seed = _resolve_agents(sc, seed)
    k_val = k_orders if k_orders is not None else sc["default_k"]
    strat = strategy if strategy is not None else sc["default_strategy"]
    do_repair = enable_repair if enable_repair is not None else sc["default_repair"]
    do_block = trigger_blockage if trigger_blockage is not None else (sc["default_blocked_edge"] is not None)

    ep = energy_model.EnergyParams(speeds=tuple(speeds) if speeds else energy_model.EnergyParams().speeds)
    ep.validate()
    obj = evaluation.ObjectiveConfig(W_t=w_t, W_E=w_e, T_ref=2.0, E_ref=5.0, kappa=0.0)
    obj.validate()
    t_max = max(250, 6 * (sc["width"] + sc["height"]))

    events: List[Dict[str, Any]] = []
    seq = 0

    def emit(step: int, etype: str, msg: str, agv_id: Optional[int] = None, data: Optional[Dict] = None):
        nonlocal seq
        seq += 1
        events.append({"seq": seq, "step": step, "event_type": etype, "agv_id": agv_id, "message": msg, "data": data or {}})

    emit(0, "PLAN_STARTED", f"Planning {len(agents)} AGVs on {sc['width']}x{sc['height']} grid (K={k_val}, strategy={strat})")
    t0 = time.perf_counter()

    h_cache = {(a[2], "full"): algo.cost_to_go_v3(g, a[2], "full", obj, ep) for a in agents}
    orders = algo.compute_priority_orders(g, agents, K=k_val, strategy=strat, seed=used_seed, h_cache=h_cache, mode="full", obj=obj, ep=ep)

    candidates: List[Dict[str, Any]] = []
    best_paths = None
    best_eval = None
    best_order_idx = -1
    best_c = 1e18
    lb_total = sum(h_cache[(a[2], "full")].get((a[0], a[1]), 0.0) for a in agents)

    for idx, order in enumerate(orders):
        paths_cand, _ = algo.prioritized_v3(
            g, agents, order, mode="full", h_cache=h_cache, obj=obj, ep=ep,
            t_max=t_max, headway_steps=headway_steps, start_reserve_steps=start_reserve_steps
        )
        if paths_cand is None:
            candidates.append({
                "order_index": idx, "order": order, "feasible": False,
                "j_search": None, "j_norm": None, "gap_pct": None, "selected": False,
            })
            emit(0, "RESERVATION_REJECTED", f"Priority order #{idx} {order} infeasible", data={"order": order})
        else:
            ev_c = evaluation.evaluate_fleet(paths_cand, mode="full", obj=obj, ep=ep)
            gap = ((ev_c["J_search"] - lb_total) / lb_total * 100.0) if lb_total > 0 else 0.0
            candidates.append({
                "order_index": idx, "order": order, "feasible": True,
                "j_search": ev_c["J_search"], "j_norm": ev_c["J_norm"], "gap_pct": gap, "selected": False,
            })
            emit(0, "RESERVATION_ACCEPTED", f"Priority order #{idx} feasible (J_norm={ev_c['J_norm']:.3f}, gap={gap:.2f}%)", data={"order": order})
            if ev_c["J_search"] < best_c:
                best_c = ev_c["J_search"]
                best_paths = paths_cand
                best_eval = ev_c
                best_order_idx = idx

    if best_order_idx >= 0:
        candidates[best_order_idx]["selected"] = True

    # Baseline comparison for Scenario 1 (Distance-first B1)
    baseline_comparison = None
    if scenario_id == "scenario_1_heading_astar" and best_paths is not None:
        b1_paths, _, _, _ = algo.best_of_k_v3(g, agents, K=1, mode="dist", seed=used_seed, obj=obj, ep=ep, t_max=t_max)
        if b1_paths is not None:
            b1_eval = evaluation.evaluate_fleet(b1_paths, mode="full", obj=obj, ep=ep)
            baseline_comparison = {
                "label": "B1 Distance-First (evaluated under physical model)",
                "j_norm": b1_eval["J_norm"],
                "energy_J": b1_eval["energy_J"],
                "t_move_cont_s": b1_eval["t_move_cont_s"],
                "turns": b1_eval["turns"],
                "waypoints": [{"x": v[0], "y": v[1], "heading": h, "step": t} for (v, h, t, _) in b1_paths[0]],
            }

    # Optional Local Repair (Scenario 4 / 6)
    pre_repair_paths = None
    pre_repair_eval = None
    repaired_agvs = set()
    if do_repair and best_paths is not None and len(agents) >= 2:
        pre_repair_paths = {i: list(p) for i, p in best_paths.items()}
        pre_repair_eval = dict(best_eval)
        repaired = algo.repair_v3(
            g, agents, best_paths, mode="full", iters=20, k=2, seed=used_seed,
            h_cache=h_cache, obj=obj, ep=ep, t_max=t_max, headway_steps=headway_steps
        )
        for i in range(len(agents)):
            if repaired[i] != pre_repair_paths[i]:
                repaired_agvs.add(i)
        best_paths = repaired
        best_eval = evaluation.evaluate_fleet(best_paths, mode="full", obj=obj, ep=ep)
        emit(0, "ROUTE_GENERATED", f"repair_v3 completed: J_norm {pre_repair_eval['J_norm']:.3f} -> {best_eval['J_norm']:.3f}")

    # Optional Dynamic Blockage (Scenario 5)
    blocked_edges: List[Dict[str, Any]] = []
    pre_block_paths = None
    pre_block_eval = None
    replanned_after_step = None
    if do_block and best_paths is not None:
        edge, b_step = None, 1
        for aid in range(len(agents)):
            for (v, _, t, _), (w, _, _, _) in zip(best_paths[aid], best_paths[aid][1:]):
                if v != w and t >= 1:
                    edge, b_step = (v, w), t
                    break
            if edge is not None:
                break
        if edge is None:
            for (v, _, t, _), (w, _, _, _) in zip(best_paths[0], best_paths[0][1:]):
                if v != w:
                    edge, b_step = (v, w), t
                    break
        if edge is not None:
            pre_block_paths = {i: list(p) for i, p in best_paths.items()}
            pre_block_eval = dict(best_eval)
            blocked_edges.append({"u": list(edge[0]), "v": list(edge[1]), "block_step": b_step})
            emit(b_step, "EDGE_BLOCKED", f"Edge {list(edge[0])}<->{list(edge[1])} blocked at step {b_step}")
            emit(b_step, "REPLAN_STARTED", "Invoking algo.replan_blocked_edge()")
            new_paths, _ = algo.replan_blocked_edge(
                g, agents, best_paths, edge, b_step, mode="full", obj=obj, ep=ep,
                t_max=t_max, headway_steps=headway_steps
            )
            if new_paths is not None:
                valid_blk, msg_blk = reservations.validate_fleet_paths(new_paths, headway_steps=headway_steps)
                if valid_blk:
                    best_paths = new_paths
                    best_eval = evaluation.evaluate_fleet(best_paths, mode="full", obj=obj, ep=ep)
                    replanned_after_step = b_step
                    emit(b_step, "REPLAN_COMPLETED", f"Recovered fleet plan (J_norm={best_eval['J_norm']:.3f})")
                else:
                    emit(b_step, "TASK_FAILED", f"Replan validation failed: {msg_blk}")
            else:
                emit(b_step, "TASK_FAILED", "replan_blocked_edge returned None (no detour)")

    planning_runtime_s = time.perf_counter() - t0

    # Validate final fleet plan & build routes
    fleet_valid = False
    validation_msg = "No feasible plan found."
    routes: List[Dict[str, Any]] = []
    if best_paths is not None:
        fleet_valid, validation_msg = reservations.validate_fleet_paths(best_paths, headway_steps=headway_steps)
        for aid in range(len(agents)):
            lb_i = h_cache[(agents[aid][2], "full")].get((agents[aid][0], agents[aid][1]), 0.0)
            routes.append(extract_route_data(
                aid, agents[aid], best_paths[aid], ep, obj, lb_i,
                repaired_flag=(aid in repaired_agvs),
                replanned_after_step=replanned_after_step if (pre_block_paths and best_paths[aid] != pre_block_paths[aid]) else None,
            ))
            # Emit movement & waiting events
            for seg in routes[-1]["segments"]:
                if seg["segment_type"] == "wait":
                    emit(seg["start_step"], "AGV_WAITING", f"AGV-{aid} waits at {seg['start_vertex']}", agv_id=aid)
                else:
                    emit(seg["start_step"], "AGV_MOVED", f"AGV-{aid} {seg['start_vertex']}->{seg['end_vertex']} (q={seg['speed_mps']})", agv_id=aid)
            emit(routes[-1]["steps"], "TASK_COMPLETED", f"AGV-{aid} reached goal {routes[-1]['goal']}", agv_id=aid)
    else:
        emit(0, "TASK_FAILED", "All candidate priority orders failed to produce a conflict-free plan.")

    gap_pct = None
    if fleet_valid and best_eval is not None and lb_total > 0:
        gap_pct = (best_eval["J_search"] - lb_total) / lb_total * 100.0

    # Build metrics summary
    metrics = {
        "total_agvs": len(agents),
        "completed_tasks": len(agents) if fleet_valid else 0,
        "failed_tasks": 0 if fleet_valid else len(agents),
        "feasible": fleet_valid,
        "validation_message": validation_msg,
        "total_distance_m": sum(r["total_distance_m"] for r in routes),
        "movement_time_s": sum(r["movement_time_s"] for r in routes),
        "turning_time_s": sum(r["turning_time_s"] for r in routes),
        "waiting_time_s": sum(r["waiting_time_s"] for r in routes),
        "quantisation_slack_s": sum(r["quantisation_slack_s"] for r in routes),
        "sum_completion_s": best_eval["sum_completion_s"] if best_eval else 0.0,
        "makespan_s": best_eval["makespan_s"] if best_eval else 0.0,
        "estimated_energy_J": best_eval["energy_J"] if best_eval else 0.0,
        "normalized_objective": best_eval["J_norm"] if best_eval else None,
        "lower_bound_cost": lb_total,
        "certified_gap_pct": gap_pct,
        "planning_runtime_s": planning_runtime_s,
        "reservation_conflicts_rejected": sum(1 for c in candidates if not c["feasible"]),
        "replans": len(blocked_edges),
    }

    return {
        "scenario": {
            "id": sc["id"],
            "title": sc["title"],
            "subtitle": sc["subtitle"],
            "width": sc["width"],
            "height": sc["height"],
            "blocked_cells": sc["blocked"],
            "notes": sc["notes"],
        },
        "config": {
            "seed": used_seed,
            "k_orders": k_val,
            "strategy": strat,
            "enable_repair": do_repair,
            "w_t": w_t,
            "w_e": w_e,
            "speeds": list(ep.speeds),
            "headway_steps": headway_steps,
            "start_reserve_steps": start_reserve_steps,
            "t_ref": obj.T_ref,
            "e_ref": obj.E_ref,
        },
        "routes": routes,
        "candidates": candidates,
        "blocked_edges": blocked_edges,
        "baseline_comparison": baseline_comparison,
        "pre_repair_j_norm": pre_repair_eval["J_norm"] if pre_repair_eval else None,
        "pre_block_j_norm": pre_block_eval["J_norm"] if pre_block_eval else None,
        "metrics": metrics,
        "events": sorted(events, key=lambda e: (e["step"], e["seq"])),
    }
