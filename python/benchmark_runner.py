"""Reproducible v3 experiment suite (Experiments A-J) with unified normalised objective."""
import json
import os
import subprocess
import sys
import time

sys.path.insert(0, os.path.dirname(__file__))
import algo
import bench_movingai as bm
import common
import cost_model as cm
import energy_model as em
import evaluation as ev
import reservations as rz

RESULTS_V3 = os.path.join(os.path.dirname(__file__), "..", "results", "v3")
os.makedirs(RESULTS_V3, exist_ok=True)


def git_commit():
    try:
        return subprocess.check_output(["git", "rev-parse", "--short", "HEAD"], text=True).strip()
    except Exception:
        return "unknown"


def save_json(name, payload):
    path = os.path.join(RESULTS_V3, name)
    with open(path, "w", encoding="utf-8") as f:
        json.dump(payload, f, indent=2)
    return path


def paired_summary(var_vals, ref_vals):
    diffs = [v - r for v, r in zip(var_vals, ref_vals)]
    st = common.paired_stats(diffs)
    ref_mean = sum(ref_vals) / len(ref_vals) if ref_vals else 0.0
    var_mean = sum(var_vals) / len(var_vals) if var_vals else 0.0
    rel_pct = (st["mean"] / ref_mean * 100.0) if ref_mean else 0.0
    return {
        "n": st["n"],
        "var_mean": var_mean,
        "ref_mean": ref_mean,
        "diff_mean": st["mean"],
        "ci_low": st["ci_low"],
        "ci_high": st["ci_high"],
        "rel_pct": rel_pct,
        "p_raw": st["p"],
    }


def run_exp_a_and_b_and_j():
    """Exp A (Turn-awareness), Exp B (Speed selection), Exp J (Operating cost)."""
    t0 = time.monotonic()
    ep_nom = em.EnergyParams()
    ep_fixed = em.EnergyParams(speeds=(0.5,))
    obj = ev.ObjectiveConfig(W_t=0.5, W_E=0.5, T_ref=2.0, E_ref=5.0, kappa=0.0)
    scenarios = [
        ("8x8_N8", 8, 8, {(3, 3), (3, 4), (4, 3), (4, 4)}),
        ("10x10_N14", 10, 14, {(4, 4), (4, 5), (5, 4), (5, 5)}),
    ]
    seeds = [5000 + s for s in range(20)]
    runs = {}
    summaries = {}
    for sname, size, N, blk in scenarios:
        runs[sname] = {}
        for seed in seeds:
            grid, agents = common.make_instance(size, N, seed, blk)
            row = {}
            for label, mode, ep_use in [
                ("B1_dist", "dist", ep_nom),
                ("B2_turn", "turn", ep_nom),
                ("B3_fixed_speed", "full", ep_fixed),
                ("B4_full", "full", ep_nom),
            ]:
                paths, _, _, _ = algo.best_of_k_v3(grid, agents, K=10, mode=mode, seed=seed, obj=obj, ep=ep_use)
                if paths is None:
                    row[label] = {"solved": False}
                else:
                    # Independent physical evaluation under nominal model
                    ev_phys = ev.evaluate_fleet(paths, mode="full", obj=obj, ep=ep_nom)
                    ev_phys["solved"] = True
                    ev_phys["cost_INR"] = cm.estimate_operating_cost(
                        ev_phys["energy_J"], ev_phys["makespan_s"], ev_phys["t_wait_s"]
                    )
                    row[label] = ev_phys
            runs[sname][str(seed)] = row

        # Paired comparisons vs B4_full
        comps = []
        pvals = []
        for var_lbl in ("B1_dist", "B2_turn", "B3_fixed_speed"):
            both = [s for s in runs[sname].values() if s[var_lbl]["solved"] and s["B4_full"]["solved"]]
            var_ok = sum(1 for s in runs[sname].values() if s[var_lbl]["solved"])
            ref_ok = sum(1 for s in runs[sname].values() if s["B4_full"]["solved"])
            ps_j = paired_summary([b[var_lbl]["J_norm"] for b in both], [b["B4_full"]["J_norm"] for b in both])
            ps_e = paired_summary([b[var_lbl]["energy_J"] for b in both], [b["B4_full"]["energy_J"] for b in both])
            ps_t = paired_summary([b[var_lbl]["t_move_cont_s"] for b in both], [b["B4_full"]["t_move_cont_s"] for b in both])
            ps_turns = paired_summary([b[var_lbl]["turns"] for b in both], [b["B4_full"]["turns"] for b in both])
            ps_inr = paired_summary(
                [b[var_lbl]["cost_INR"]["total_estimated_cost_INR"] for b in both],
                [b["B4_full"]["cost_INR"]["total_estimated_cost_INR"] for b in both],
            )
            pvals.append(ps_j["p_raw"])
            comps.append({
                "scenario": sname,
                "var": var_lbl,
                "ref": "B4_full",
                "var_solved": f"{var_ok}/{len(seeds)}",
                "ref_solved": f"{ref_ok}/{len(seeds)}",
                "J_norm": ps_j,
                "energy_J": ps_e,
                "t_move_cont_s": ps_t,
                "turns": ps_turns,
                "total_cost_INR": ps_inr,
            })
        for c, pa in zip(comps, common.holm_adjust(pvals)):
            c["J_norm"]["p_holm"] = pa
        summaries[sname] = comps

    payload = {
        "meta": {"version": "3.0", "commit": git_commit(), "seeds": seeds, "completed": True, "elapsed_s": time.monotonic() - t0},
        "summaries": summaries,
        "runs": runs,
    }
    save_json("exp_abj_unified.json", payload)
    print("Done Exp A/B/J in", round(time.monotonic() - t0, 1), "s")
    return payload


def run_exp_c_sensitivity():
    """Exp C: Energy-model sensitivity (low, nominal, high)."""
    t0 = time.monotonic()
    presets = em.sensitivity_presets()
    obj = ev.ObjectiveConfig(W_t=0.5, W_E=0.5, T_ref=2.0, E_ref=5.0)
    seeds = [6000 + s for s in range(15)]
    out = {}
    for pname, ep in presets.items():
        solved = 0
        j_vals, e_vals, t_vals, turns_vals = [], [], [], []
        for seed in seeds:
            grid, agents = common.make_instance(8, 8, seed, {(3, 3), (3, 4), (4, 3), (4, 4)})
            paths, _, ev_res, _ = algo.best_of_k_v3(grid, agents, K=10, mode="full", seed=seed, obj=obj, ep=ep)
            if paths is not None:
                solved += 1
                j_vals.append(ev_res["J_norm"])
                e_vals.append(ev_res["energy_J"])
                t_vals.append(ev_res["t_move_cont_s"])
                turns_vals.append(ev_res["turns"])
        out[pname] = {
            "solved": solved,
            "total": len(seeds),
            "mean_J_norm": sum(j_vals) / len(j_vals) if j_vals else None,
            "mean_energy_J": sum(e_vals) / len(e_vals) if e_vals else None,
            "mean_t_move_s": sum(t_vals) / len(t_vals) if t_vals else None,
            "mean_turns": sum(turns_vals) / len(turns_vals) if turns_vals else None,
        }
    save_json("exp_c_sensitivity.json", {
        "meta": {"version": "3.0", "commit": git_commit(), "seeds": seeds, "completed": True, "elapsed_s": time.monotonic() - t0},
        "presets": out,
    })
    print("Done Exp C in", round(time.monotonic() - t0, 1), "s")


def run_exp_d_congestion():
    """Exp D: Controlled congestion ablation using bounded reservation_pressure."""
    t0 = time.monotonic()
    ep = em.EnergyParams()
    kappas = [0.0, 0.25, 0.5, 1.0, 2.0]
    seeds = [7000 + s for s in range(20)]
    runs = {}
    for seed in seeds:
        grid, agents = common.make_instance(8, 8, seed, {(3, 3), (3, 4), (4, 3), (4, 4)})
        row = {}
        for kap in kappas:
            obj = ev.ObjectiveConfig(W_t=0.5, W_E=0.5, T_ref=2.0, E_ref=5.0, kappa=kap)
            paths, _, _, _ = algo.best_of_k_v3(grid, agents, K=10, mode="full", seed=seed, obj=obj, ep=ep)
            if paths is None:
                row[str(kap)] = {"solved": False}
            else:
                # Evaluate physical J_norm (kappa=0 physical baseline) so comparison is physical
                ev_phys = ev.evaluate_fleet(paths, mode="full", obj=ev.ObjectiveConfig(W_t=0.5, W_E=0.5, T_ref=2.0, E_ref=5.0, kappa=0.0), ep=ep)
                ev_phys["solved"] = True
                row[str(kap)] = ev_phys
        runs[str(seed)] = row

    comps = []
    pvals = []
    for kap in kappas[1:]:
        both = [r for r in runs.values() if r[str(kap)]["solved"] and r["0.0"]["solved"]]
        ps = paired_summary([b[str(kap)]["J_norm"] for b in both], [b["0.0"]["J_norm"] for b in both])
        pvals.append(ps["p_raw"])
        comps.append({"kappa": kap, "ref_kappa": 0.0, **ps})
    for c, pa in zip(comps, common.holm_adjust(pvals)):
        c["p_holm"] = pa

    save_json("exp_d_congestion.json", {
        "meta": {"version": "3.0", "commit": git_commit(), "seeds": seeds, "completed": True, "elapsed_s": time.monotonic() - t0},
        "comparisons": comps,
    })
    print("Done Exp D in", round(time.monotonic() - t0, 1), "s")


def run_exp_e_and_f_coordination():
    """Exp E (Best-of-K & strategies) and Exp F (Local repair)."""
    t0 = time.monotonic()
    ep = em.EnergyParams()
    obj = ev.ObjectiveConfig(W_t=0.5, W_E=0.5, T_ref=2.0, E_ref=5.0)
    seeds = [8000 + s for s in range(20)]
    configs = [
        ("K1_random", "random", 1, False),
        ("K2_random", "random", 2, False),
        ("K5_random", "random", 5, False),
        ("K10_random", "random", 10, False),
        ("K20_random", "random", 20, False),
        ("shortest_first", "shortest_first", 1, False),
        ("longest_first", "longest_first", 1, False),
        ("most_constrained", "most_constrained", 1, False),
        ("K10_plus_repair", "random", 10, True),
    ]
    results = {name: [] for name, *_ in configs}
    for seed in seeds:
        grid, agents = common.make_instance(8, 10, seed, {(3, 3), (3, 4), (4, 3), (4, 4)})
        for name, strat, K, do_rep in configs:
            ts = time.perf_counter()
            paths, _, ev_res, hc = algo.best_of_k_v3(grid, agents, K=K, strategy=strat, seed=seed, obj=obj, ep=ep)
            if paths is not None and do_rep:
                paths = algo.repair_v3(grid, agents, paths, iters=20, k=2, seed=seed, h_cache=hc, obj=obj, ep=ep)
                ev_res = ev.evaluate_fleet(paths, mode="full", obj=obj, ep=ep)
            el = time.perf_counter() - ts
            if paths is None:
                results[name].append({"solved": False, "time_s": el})
            else:
                lb = sum(hc[(a[2], "full")][(a[0], a[1])] for a in agents)
                gap = (ev_res["J_search"] - lb) / lb * 100.0 if lb > 0 else 0.0
                results[name].append({"solved": True, "time_s": el, "J_norm": ev_res["J_norm"], "gap_pct": gap})

    summary = []
    for name, *_ in configs:
        rows = results[name]
        ok = [r for r in rows if r["solved"]]
        summary.append({
            "strategy": name,
            "solved": len(ok),
            "total": len(rows),
            "success_rate_pct": len(ok) / len(rows) * 100.0,
            "mean_time_s": sum(r["time_s"] for r in rows) / len(rows),
            "mean_J_norm": sum(r["J_norm"] for r in ok) / len(ok) if ok else None,
            "mean_gap_pct": sum(r["gap_pct"] for r in ok) / len(ok) if ok else None,
            "max_gap_pct": max(r["gap_pct"] for r in ok) if ok else None,
        })
    save_json("exp_ef_coordination.json", {
        "meta": {"version": "3.0", "commit": git_commit(), "seeds": seeds, "completed": True, "elapsed_s": time.monotonic() - t0},
        "summary": summary,
    })
    print("Done Exp E/F in", round(time.monotonic() - t0, 1), "s")


def run_exp_g_and_h_and_i():
    """Exp G (Scaling), Exp H (MovingAI 4-conn ref check), Exp I (Dynamic blockage)."""
    t0 = time.monotonic()
    ep = em.EnergyParams()
    obj = ev.ObjectiveConfig(W_t=0.5, W_E=0.5, T_ref=2.0, E_ref=5.0)

    # Exp G: Scaling on 12x12
    scaling_rows = []
    for N in [2, 6, 10, 14, 18, 20]:
        seeds = [9000 + s for s in range(15)]
        ok = 0
        times, j_vals = [], []
        for seed in seeds:
            grid, agents = common.make_instance(12, N, seed, {(5, 5), (5, 6), (6, 5), (6, 6)})
            ts = time.perf_counter()
            paths, _, ev_res, _ = algo.best_of_k_v3(grid, agents, K=10, mode="full", seed=seed, obj=obj, ep=ep)
            times.append(time.perf_counter() - ts)
            if paths is not None:
                ok += 1
                j_vals.append(ev_res["J_norm"])
        scaling_rows.append({
            "N": N, "solved": ok, "total": len(seeds),
            "mean_time_s": sum(times) / len(times),
            "mean_J_norm": sum(j_vals) / len(j_vals) if j_vals else None,
        })

    # Exp H: MovingAI 4-connected reference verification
    raw_dir = os.path.join(os.path.dirname(__file__), "..", "data", "raw", "movingai")
    mai_checks = []
    for mname in ["empty-16-16", "random-32-32-10", "room-32-32-4", "warehouse-10-20-10-2-1"]:
        mp = os.path.join(raw_dir, f"{mname}.map")
        sp = os.path.join(raw_dir, "scen-random", f"{mname}-random-1.scen")
        if os.path.exists(mp) and os.path.exists(sp):
            w, h, g = bm.parse_map(mp)
            sc = bm.parse_scen(sp)
            start, goal, octile_opt = sc[0]
            ht = algo.cost_to_go_v3(g, goal, "dist", obj, ep)
            p = algo.plan_v3(g, start, 0, goal, rz.Reservations(), ht, "dist", obj, ep, t_max=6 * (w + h))
            edges = sum(1 for (v, *_), (w2, *_) in zip(p, p[1:]) if v != w2) if p else None
            ref_4conn = ht.get((start, 0))
            mai_checks.append({
                "map": mname, "octile_opt": octile_opt, "ref_4conn": ref_4conn,
                "planned_4conn": edges, "matches_4conn": (edges == ref_4conn),
            })

    # Exp I: Dynamic edge blockage replanning
    blk_seeds = [4000 + s for s in range(15)]
    blk_ok, blk_times, extra_e, extra_t = 0, [], [], []
    for seed in blk_seeds:
        grid, agents = common.make_instance(8, 6, seed, {(3, 3), (3, 4), (4, 3), (4, 4)})
        paths, _, ev0, _ = algo.best_of_k_v3(grid, agents, K=10, mode="full", seed=seed, obj=obj, ep=ep)
        if paths is None:
            continue
        # Pick an edge traversed by agent 0 at t >= 1
        p0 = paths[0]
        edge = None
        b_step = 1
        for (v, _, t, _), (w, _, _, _) in zip(p0, p0[1:]):
            if v != w and t >= 1:
                edge = (v, w)
                b_step = t
                break
        if edge is None:
            continue
        ts = time.perf_counter()
        new_paths, _ = algo.replan_blocked_edge(grid, agents, paths, edge, b_step, mode="full", obj=obj, ep=ep)
        blk_times.append(time.perf_counter() - ts)
        if new_paths is not None:
            valid, _ = rz.validate_fleet_paths(new_paths)
            if valid:
                blk_ok += 1
                ev1 = ev.evaluate_fleet(new_paths, mode="full", obj=obj, ep=ep)
                extra_e.append(ev1["energy_J"] - ev0["energy_J"])
                extra_t.append(ev1["sum_completion_s"] - ev0["sum_completion_s"])

    save_json("exp_ghi_topology_blockage.json", {
        "meta": {"version": "3.0", "commit": git_commit(), "completed": True, "elapsed_s": time.monotonic() - t0},
        "exp_g_scaling": scaling_rows,
        "exp_h_movingai_4conn_checks": mai_checks,
        "exp_i_dynamic_blockage": {
            "attempted": len(blk_times),
            "recovered": blk_ok,
            "recovery_rate_pct": (blk_ok / len(blk_times) * 100.0) if blk_times else 0.0,
            "mean_replan_time_s": sum(blk_times) / len(blk_times) if blk_times else None,
            "mean_extra_energy_J": sum(extra_e) / len(extra_e) if extra_e else None,
            "mean_extra_completion_s": sum(extra_t) / len(extra_t) if extra_t else None,
        },
    })
    print("Done Exp G/H/I in", round(time.monotonic() - t0, 1), "s")


if __name__ == "__main__":
    run_exp_a_and_b_and_j()
    run_exp_c_sensitivity()
    run_exp_d_congestion()
    run_exp_e_and_f_coordination()
    run_exp_g_and_h_and_i()
