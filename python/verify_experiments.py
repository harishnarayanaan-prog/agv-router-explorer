"""Independent reproduction of v3 Experiments A/B/J, C, D, E/F into results/verification/."""
import json
import math
import os
import subprocess
import sys
import time
from scipy import stats

sys.path.insert(0, os.path.dirname(__file__))
import algo
import common
import cost_model as cm
import energy_model as em
import evaluation as ev

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), ".."))
VER_DIR = os.path.join(ROOT, "results", "verification")
V3_DIR = os.path.join(ROOT, "results", "v3")
os.makedirs(VER_DIR, exist_ok=True)
TIME_GUARD_S = 240.0


def git_commit():
    try:
        return subprocess.check_output(["git", "rev-parse", "--short", "HEAD"], text=True).strip()
    except Exception:
        return "unknown"


def indep_paired_stats(var_vals, ref_vals):
    n = len(var_vals)
    diffs = [v - r for v, r in zip(var_vals, ref_vals)]
    mean_d = sum(diffs) / n
    sd = math.sqrt(sum((x - mean_d) ** 2 for x in diffs) / (n - 1)) if n > 1 else 0.0
    se = sd / math.sqrt(n) if n > 0 else 0.0
    t_crit = float(stats.t.ppf(0.975, df=n - 1)) if n > 1 else 0.0
    ci_lo = mean_d - t_crit * se
    ci_hi = mean_d + t_crit * se
    p_raw = 1.0 if se == 0.0 else float(stats.ttest_1samp(diffs, 0.0).pvalue)
    ref_mean = sum(ref_vals) / n
    rel_pct = (mean_d / ref_mean * 100.0) if ref_mean else 0.0
    return {
        "n": n, "mean_diff": mean_d, "ci_low": ci_lo, "ci_high": ci_hi,
        "rel_pct": rel_pct, "p_raw": p_raw, "ref_mean": ref_mean,
    }


def holm(pvals):
    m = len(pvals)
    order = sorted(range(m), key=lambda i: pvals[i])
    adj = [0.0] * m
    run_max = 0.0
    for rank, idx in enumerate(order):
        val = min(1.0, (m - rank) * pvals[idx])
        run_max = max(run_max, val)
        adj[idx] = run_max
    return adj


def reproduce_abj(t_start):
    ep_nom = em.EnergyParams()
    ep_fixed = em.EnergyParams(speeds=(0.5,))
    obj = ev.ObjectiveConfig(W_t=0.5, W_E=0.5, T_ref=2.0, E_ref=5.0, kappa=0.0)
    scenarios = [("8x8_N8", 8, 8, {(3, 3), (3, 4), (4, 3), (4, 4)}), ("10x10_N14", 10, 14, {(4, 4), (4, 5), (5, 4), (5, 5)})]
    seeds = [5000 + s for s in range(20)]
    runs = {}
    summaries = {}
    for sname, size, N, blk in scenarios:
        runs[sname] = {}
        for seed in seeds:
            if time.monotonic() - t_start > TIME_GUARD_S:
                return None
            grid, agents = common.make_instance(size, N, seed, blk)
            row = {}
            for lbl, mode, ep_u in [("B1_dist", "dist", ep_nom), ("B2_turn", "turn", ep_nom), ("B3_fixed_speed", "full", ep_fixed), ("B4_full", "full", ep_nom)]:
                paths, _, _, _ = algo.best_of_k_v3(grid, agents, K=10, mode=mode, seed=seed, obj=obj, ep=ep_u)
                if paths is None:
                    row[lbl] = {"solved": False}
                else:
                    ev_p = ev.evaluate_fleet(paths, mode="full", obj=obj, ep=ep_nom)
                    ev_p["solved"] = True
                    row[lbl] = ev_p
            runs[sname][str(seed)] = row

        comps, pvals = [], []
        for v_lbl in ("B1_dist", "B2_turn", "B3_fixed_speed"):
            both = [r for r in runs[sname].values() if r[v_lbl]["solved"] and r["B4_full"]["solved"]]
            st_j = indep_paired_stats([b[v_lbl]["J_norm"] for b in both], [b["B4_full"]["J_norm"] for b in both])
            st_e = indep_paired_stats([b[v_lbl]["energy_J"] for b in both], [b["B4_full"]["energy_J"] for b in both])
            pvals.append(st_j["p_raw"])
            comps.append({"var": v_lbl, "J_norm": st_j, "energy_J": st_e})
        for c, pa in zip(comps, holm(pvals)):
            c["J_norm"]["p_holm"] = pa
        summaries[sname] = comps
    return summaries


def reproduce_c(t_start):
    presets = em.sensitivity_presets()
    obj = ev.ObjectiveConfig(W_t=0.5, W_E=0.5, T_ref=2.0, E_ref=5.0)
    seeds = [6000 + s for s in range(15)]
    out = {}
    for pname, ep in presets.items():
        t_vals, e_vals, j_vals, solved = [], [], [], 0
        for seed in seeds:
            if time.monotonic() - t_start > TIME_GUARD_S:
                return None
            grid, agents = common.make_instance(8, 8, seed, {(3, 3), (3, 4), (4, 3), (4, 4)})
            paths, _, ev_res, _ = algo.best_of_k_v3(grid, agents, K=10, mode="full", seed=seed, obj=obj, ep=ep)
            if paths is not None:
                solved += 1
                t_vals.append(ev_res["t_move_cont_s"])
                e_vals.append(ev_res["energy_J"])
                j_vals.append(ev_res["J_norm"])
        out[pname] = {
            "solved": solved, "total": len(seeds),
            "mean_t_move_s": sum(t_vals) / len(t_vals),
            "mean_energy_J": sum(e_vals) / len(e_vals),
            "mean_J_norm": sum(j_vals) / len(j_vals),
        }
    return out


def reproduce_d(t_start):
    ep = em.EnergyParams()
    kappas = [0.0, 0.25, 0.5, 1.0, 2.0]
    seeds = [7000 + s for s in range(20)]
    runs = {}
    for seed in seeds:
        if time.monotonic() - t_start > TIME_GUARD_S:
            return None
        grid, agents = common.make_instance(8, 8, seed, {(3, 3), (3, 4), (4, 3), (4, 4)})
        row = {}
        for kap in kappas:
            obj = ev.ObjectiveConfig(W_t=0.5, W_E=0.5, T_ref=2.0, E_ref=5.0, kappa=kap)
            paths, _, _, _ = algo.best_of_k_v3(grid, agents, K=10, mode="full", seed=seed, obj=obj, ep=ep)
            if paths is None:
                row[str(kap)] = {"solved": False}
            else:
                ev_p = ev.evaluate_fleet(paths, mode="full", obj=ev.ObjectiveConfig(W_t=0.5, W_E=0.5, T_ref=2.0, E_ref=5.0, kappa=0.0), ep=ep)
                ev_p["solved"] = True
                row[str(kap)] = ev_p
        runs[str(seed)] = row
    comps, pvals = [], []
    for kap in kappas[1:]:
        both = [r for r in runs.values() if r[str(kap)]["solved"] and r["0.0"]["solved"]]
        st = indep_paired_stats([b[str(kap)]["J_norm"] for b in both], [b["0.0"]["J_norm"] for b in both])
        pvals.append(st["p_raw"])
        comps.append({"kappa": kap, **st})
    for c, pa in zip(comps, holm(pvals)):
        c["p_holm"] = pa
    return comps


def reproduce_ef(t_start):
    ep = em.EnergyParams()
    obj = ev.ObjectiveConfig(W_t=0.5, W_E=0.5, T_ref=2.0, E_ref=5.0)
    seeds = [8000 + s for s in range(20)]
    configs = [
        ("K1_random", "random", 1, False),
        ("K10_random", "random", 10, False),
        ("K10_plus_repair", "random", 10, True),
        ("longest_first", "longest_first", 1, False),
        ("shortest_first", "shortest_first", 1, False),
    ]
    out = []
    for name, strat, K, rep in configs:
        solved, gaps, js = 0, [], []
        for seed in seeds:
            if time.monotonic() - t_start > TIME_GUARD_S:
                return None
            grid, agents = common.make_instance(8, 10, seed, {(3, 3), (3, 4), (4, 3), (4, 4)})
            paths, _, ev_res, hc = algo.best_of_k_v3(grid, agents, K=K, strategy=strat, seed=seed, obj=obj, ep=ep)
            if paths is not None and rep:
                paths = algo.repair_v3(grid, agents, paths, iters=20, k=2, seed=seed, h_cache=hc, obj=obj, ep=ep)
                ev_res = ev.evaluate_fleet(paths, mode="full", obj=obj, ep=ep)
            if paths is not None:
                solved += 1
                lb = sum(hc[(a[2], "full")][(a[0], a[1])] for a in agents)
                gaps.append((ev_res["J_search"] - lb) / lb * 100.0)
                js.append(ev_res["J_norm"])
        out.append({
            "strategy": name, "solved": solved, "total": len(seeds),
            "success_rate_pct": solved / len(seeds) * 100.0,
            "mean_J_norm": sum(js) / len(js), "mean_gap_pct": sum(gaps) / len(gaps),
        })
    return out


def main():
    t0 = time.monotonic()
    res = {
        "meta": {"commit": git_commit(), "time_guard_s": TIME_GUARD_S},
        "exp_abj": reproduce_abj(t0),
        "exp_c": reproduce_c(t0),
        "exp_d": reproduce_d(t0),
        "exp_ef": reproduce_ef(t0),
    }
    res["meta"]["elapsed_s"] = time.monotonic() - t0
    res["meta"]["completed"] = all(res[k] is not None for k in ("exp_abj", "exp_c", "exp_d", "exp_ef"))
    res["meta"]["termination_reason"] = "completed" if res["meta"]["completed"] else "time_guard_240s"

    out_path = os.path.join(VER_DIR, "reproduced_v3_experiments.json")
    with open(out_path, "w", encoding="utf-8") as f:
        json.dump(res, f, indent=2)
    print("Saved:", out_path, "completed:", res["meta"]["completed"], "elapsed:", round(res["meta"]["elapsed_s"], 1), "s")

    # Compare directly against original results/v3/
    orig_abj = json.load(open(os.path.join(V3_DIR, "exp_abj_unified.json")))
    for sc in ("8x8_N8", "10x10_N14"):
        for r_rep, r_orig in zip(res["exp_abj"][sc], orig_abj["summaries"][sc]):
            diff = abs(r_rep["J_norm"]["rel_pct"] - r_orig["J_norm"]["rel_pct"])
            print(f"  {sc} {r_rep['var']}: rep={r_rep['J_norm']['rel_pct']:.4f}% orig={r_orig['J_norm']['rel_pct']:.4f}% diff={diff:.2e}")


if __name__ == "__main__":
    main()
