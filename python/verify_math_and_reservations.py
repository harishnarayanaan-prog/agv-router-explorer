"""Independent mathematical, heuristic, reservation, and dynamic-blockage verification."""
import json
import math
import os
import sys
import time

sys.path.insert(0, os.path.dirname(__file__))
import algo
import common
import energy_model as em
import evaluation as ev
import reservations as rz

VER_DIR = os.path.join(os.path.dirname(__file__), "..", "results", "verification")
os.makedirs(VER_DIR, exist_ok=True)


def verify_normalised_objective():
    ep = em.EnergyParams()
    cases = [(1.0, 0.0), (0.0, 1.0), (0.5, 0.5)]
    for wt, we in cases:
        obj = ev.ObjectiveConfig(W_t=wt, W_E=we, T_ref=2.0, E_ref=5.0, kappa=0.0)
        obj.validate()
        g = algo.build_grid(4, 4, blocked={(1, 1)})
        ht = algo.cost_to_go_v3(g, (3, 3), "full", obj, ep)
        p = algo.plan_v3(g, (0, 0), 0, (3, 3), rz.Reservations(), ht, "full", obj, ep)
        assert p is not None
        m = ev.evaluate_path(p, "full", obj, ep)
        assert abs(m["J_norm"] - m["J_search"]) < 1e-12
    # Boundary invalid cases
    invalid_caught = 0
    for bad in [
        dict(W_t=-0.1, W_E=1.1, T_ref=2.0, E_ref=5.0),
        dict(W_t=0.5, W_E=0.5, T_ref=0.0, E_ref=5.0),
        dict(W_t=0.5, W_E=0.5, T_ref=2.0, E_ref=-1.0),
    ]:
        try:
            ev.ObjectiveConfig(**bad).validate()
        except ValueError:
            invalid_caught += 1
    assert invalid_caught == 3
    return {"valid_cases": len(cases), "invalid_caught": invalid_caught, "passed": True}


def verify_speed_derivation():
    ep = em.EnergyParams(include_quant_idle=False)
    # Test W_t, W_E across ranges: inside [0.3, 0.7], below 0.3, above 0.7, 0 weights
    test_weights = [
        (0.99, 0.01),   # q* > 0.7
        (0.5, 0.5),     # q* = (0.5*5/(2*8*0.5*2))^(1/3) = (2.5/16)^(1/3) = 0.5386 in [0.3, 0.7]
        (0.2857, 0.7143),  # w_e/w_t = 1.0 -> q* = 0.39685 (rounding trap!)
        (0.05, 0.95),   # q* < 0.3
        (1.0, 0.0),     # zero energy weight -> fastest
        (0.0, 1.0),     # zero time weight -> slowest
    ]
    rows = []
    for wt, we in test_weights:
        obj = ev.ObjectiveConfig(W_t=wt, W_E=we, T_ref=2.0, E_ref=5.0)
        q_star = None if we == 0 else ((wt * obj.E_ref) / (2.0 * ep.a2 * we * obj.T_ref)) ** (1.0 / 3.0)
        bf_best = min(
            ep.speeds,
            key=lambda q: wt * ((ep.d / q) / obj.T_ref) + we * (((ep.a0 + ep.a2 * q * q) * ep.d) / obj.E_ref),
        )
        ev_best = min(ep.speeds, key=lambda q: ev.action_move_cost(0, 0, q, "full", obj, ep))
        assert bf_best == ev_best
        rows.append({"W_t": wt, "W_E": we, "q_star": q_star, "best_discrete": ev_best, "matches_bruteforce": True})
    return {"cases": rows, "passed": True}


def verify_heuristic_all_configs():
    ep = em.EnergyParams()
    g = algo.build_grid(4, 4, blocked={(1, 1), (2, 2)})
    goal = (3, 3)
    configs = [(1.0, 0.0), (0.0, 1.0), (0.5, 0.5), (0.2, 0.8)]
    checked = 0
    violations = 0
    max_exact_diff = 0.0
    for wt, we in configs:
        obj = ev.ObjectiveConfig(W_t=wt, W_E=we, T_ref=2.0, E_ref=5.0, kappa=0.5)
        ht = algo.cost_to_go_v3(g, goal, "full", obj, ep)
        # Check consistency on every edge transition
        for v, outs in g.items():
            for hv in range(4):
                for w, k in outs:
                    c = ev.static_lower_bound_move_cost(hv, k, "full", obj, ep)
                    checked += 1
                    if ht[(v, hv)] > c + ht[(w, k)] + 1e-12:
                        violations += 1
        # Check exactness when kappa=0 against single-agent A*
        obj0 = ev.ObjectiveConfig(W_t=wt, W_E=we, T_ref=2.0, E_ref=5.0, kappa=0.0)
        for v in list(g.keys())[:5]:
            p = algo.plan_v3(g, v, 0, goal, rz.Reservations(), ht, "full", obj0, ep)
            if p is not None:
                m = ev.evaluate_path(p, "full", obj0, ep)
                max_exact_diff = max(max_exact_diff, abs(ht[(v, 0)] - m["J_search"]))
    assert violations == 0 and max_exact_diff < 1e-11
    return {"transitions_checked": checked, "violations": violations, "max_exact_diff": max_exact_diff, "passed": True}


def verify_reservations_matrix():
    tests = []
    # 1. Same-vertex conflict
    r = rz.Reservations()
    r.add([((0, 0), 0, 0, None), ((1, 0), 0, 2, 0.5)])
    tests.append({"test": "same_vertex", "ok": (not r.vfree((0, 0), 1)) and r.vfree((0, 0), 2)})
    # 2. Opposite swap
    tests.append({"test": "opposite_swap", "ok": not r.efree((1, 0), (0, 0), 0, 2)})
    # 3. Same-edge overlapping
    tests.append({"test": "same_edge_overlap", "ok": not r.efree((0, 0), (1, 0), 1, 2)})
    # 4. Multi-slot traversal
    r2 = rz.Reservations()
    r2.add([((0, 0), 0, 0, None), ((1, 0), 0, 4, 0.3)])
    tests.append({"test": "multi_slot", "ok": (not r2.efree((0, 0), (1, 0), 3, 1)) and r2.efree((0, 0), (1, 0), 4, 1)})
    # 5. Goal parking & destination occupancy
    tests.append({"test": "goal_parking", "ok": (not r2.vfree((1, 0), 4)) and (not r2.vfree((1, 0), 10)) and (not r2.parkable((1, 0), 5))})
    # 6. Headway
    r3 = rz.Reservations(headway_steps=2)
    r3.add([((0, 0), 0, 0, None), ((1, 0), 0, 2, 0.5)])
    tests.append({"test": "headway", "ok": (not r3.efree((0, 0), (1, 0), 3, 1)) and r3.efree((0, 0), (1, 0), 4, 1)})
    # 7. Start-cell reservation
    r4 = rz.Reservations()
    r4.add_start_locks([(2, 2)], 6)
    tests.append({"test": "start_lock", "ok": (not r4.vfree((2, 2), 5)) and r4.vfree((2, 2), 6)})
    # 8. Remove & replan without stale reservations
    p = [((0, 0), 0, 0, None), ((1, 0), 0, 2, 0.5)]
    r4.add(p)
    r4.remove(p)
    tests.append({"test": "remove_clean", "ok": r4.vfree((0, 0), 0) and r4.efree((0, 0), (1, 0), 0, 2) and r4.parkable((1, 0), 0)})
    assert all(t["ok"] for t in tests)
    return {"cases": tests, "passed": True}


def verify_dynamic_blockage_14_instances():
    ep = em.EnergyParams()
    obj = ev.ObjectiveConfig(W_t=0.5, W_E=0.5, T_ref=2.0, E_ref=5.0)
    blk_seeds = [4000 + s for s in range(15)]
    records = []
    for seed in blk_seeds:
        grid, agents = common.make_instance(8, 6, seed, {(3, 3), (3, 4), (4, 3), (4, 4)})
        paths, _, ev0, _ = algo.best_of_k_v3(grid, agents, K=10, mode="full", seed=seed, obj=obj, ep=ep)
        if paths is None:
            continue
        p0 = paths[0]
        edge, b_step = None, 1
        for (v, _, t, _), (w, _, _, _) in zip(p0, p0[1:]):
            if v != w and t >= 1:
                edge, b_step = (v, w), t
                break
        if edge is None:
            continue
        affected = [
            aid for aid, p in paths.items()
            if any(t >= b_step and ({v, w} == set(edge)) for (v, _, t, _), (w, _, _, _) in zip(p, p[1:]))
        ]
        ts = time.perf_counter()
        new_paths, _ = algo.replan_blocked_edge(grid, agents, paths, edge, b_step, mode="full", obj=obj, ep=ep)
        dt = time.perf_counter() - ts
        valid = False
        extra_steps = extra_t = extra_e = None
        if new_paths is not None:
            valid, _ = rz.validate_fleet_paths(new_paths)
            if valid:
                ev1 = ev.evaluate_fleet(new_paths, mode="full", obj=obj, ep=ep)
                extra_steps = ev1["soc_steps"] - ev0["soc_steps"]
                extra_t = ev1["t_move_cont_s"] - ev0["t_move_cont_s"]
                extra_e = ev1["energy_J"] - ev0["energy_J"]
        records.append({
            "seed": seed,
            "blocked_edge": list(edge),
            "block_step": b_step,
            "affected_agvs": affected,
            "recovered_valid": valid,
            "replan_time_s": dt,
            "extra_soc_steps": extra_steps,
            "extra_move_time_s": extra_t,
            "extra_energy_J": extra_e,
        })
    return {
        "attempted": len(records),
        "recovered": sum(1 for r in records if r["recovered_valid"]),
        "records": records,
    }


def main():
    out = {
        "normalised_objective": verify_normalised_objective(),
        "speed_derivation": verify_speed_derivation(),
        "heuristic_check": verify_heuristic_all_configs(),
        "reservations_matrix": verify_reservations_matrix(),
        "dynamic_blockage_14": verify_dynamic_blockage_14_instances(),
    }
    path = os.path.join(VER_DIR, "math_reservations_check.json")
    with open(path, "w", encoding="utf-8") as f:
        json.dump(out, f, indent=2)
    print("Saved:", path)
    print("Dynamic blockage:", out["dynamic_blockage_14"]["recovered"], "/", out["dynamic_blockage_14"]["attempted"])


if __name__ == "__main__":
    main()
