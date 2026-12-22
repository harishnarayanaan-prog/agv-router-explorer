"""Moving AI MAPF benchmark runner for AGVRouterExplorer (uses algo.py unchanged)."""
import json
import os
import random
import sys
import time

sys.path.insert(0, os.path.dirname(__file__))
import algo
import common

RAW_DIR = os.path.join(os.path.dirname(__file__), "..", "data", "raw", "movingai")
RESULTS_DIR = os.path.join(os.path.dirname(__file__), "..", "results")
PARTIAL_PATH = os.path.join(RESULTS_DIR, "bench_movingai_partial.json")
FINAL_PATH = os.path.join(RESULTS_DIR, "bench_movingai.json")

MAPS = [
    "empty-16-16",
    "random-32-32-10",
    "room-32-32-4",
    "warehouse-10-20-10-2-1",
]
N_VALUES = [5, 10, 20, 30]
SCEN_IDS = list(range(1, 11))
TIME_GUARD_S = 240.0


def parse_map(path):
    with open(path, "r", encoding="utf-8") as f:
        lines = [l.rstrip("\r\n") for l in f]
    header = {}
    idx = 0
    while idx < len(lines) and lines[idx].strip() != "map":
        parts = lines[idx].strip().split()
        if len(parts) >= 2:
            header[parts[0]] = parts[1]
        idx += 1
    idx += 1
    h = int(header["height"])
    w = int(header["width"])
    blocked = set()
    for y in range(h):
        row = lines[idx + y]
        for x in range(w):
            if row[x] != ".":
                blocked.add((x, y))
    g = algo.build_grid(w, h, blocked)
    return w, h, g


def parse_scen(path):
    entries = []
    with open(path, "r", encoding="utf-8") as f:
        for line in f:
            line = line.strip()
            if not line or line.startswith("version"):
                continue
            parts = line.split()
            if len(parts) < 9:
                continue
            sx, sy = int(parts[4]), int(parts[5])
            gx, gy = int(parts[6]), int(parts[7])
            opt_len = float(parts[8])
            entries.append(((sx, sy), (gx, gy), opt_len))
    return entries


def prioritized_tmax(g, agents, order, mode, h_cache, t_max):
    res, paths = algo.Reservations(), {}
    for i in order:
        start, h0, goal = agents[i]
        h_tab = h_cache[(goal, mode)]
        path = algo.plan(g, start, h0, goal, res, h_tab, mode, t_max=t_max)
        if path is None:
            return None
        res.add(path)
        paths[i] = path
    return paths


def solve_best_of_k(g, agents, K, mode, h_cache, t_max, seed):
    rng = random.Random(seed)
    best, best_c = None, 1e18
    for _ in range(K):
        order = list(range(len(agents)))
        rng.shuffle(order)
        paths = prioritized_tmax(g, agents, order, mode, h_cache, t_max)
        if paths is not None:
            c = algo.fleet_cost(paths, mode)
            if c < best_c:
                best, best_c = paths, c
    return best


def verify_distance_check(map_name, g, scen_entries, t_max):
    """Test one agent against scenario's optimal_length using distance-only planner."""
    start, goal, opt_len = scen_entries[0]
    h_tab = algo.cost_to_go(g, goal, "dist")
    res = algo.Reservations()
    path = algo.plan(g, start, 0, goal, res, h_tab, "dist", t_max=t_max)
    if path is None:
        return {"map": map_name, "ok": False, "opt_len": opt_len, "planned_len": None}
    planned_edges = sum(1 for (v, *_), (w, *_) in zip(path, path[1:]) if v != w)
    return {
        "map": map_name,
        "start": start,
        "goal": goal,
        "opt_len": opt_len,
        "planned_len": planned_edges,
        "diff": abs(planned_edges - opt_len),
        "ok": abs(planned_edges - opt_len) < 1e-6,
    }


def evaluate_run(g, agents, mode, K, t_max, seed):
    common.setP()
    t0 = time.perf_counter()
    h_cache = {(a[2], mode): algo.cost_to_go(g, a[2], mode) for a in agents}
    paths = solve_best_of_k(g, agents, K, mode, h_cache, t_max, seed)
    elapsed = time.perf_counter() - t0
    if paths is None:
        return {"solved": False, "time_s": elapsed}
    m = common.eval_default(paths)
    c_pp = algo.fleet_cost(paths, mode)
    lb = sum(h_cache[(a[2], mode)][(a[0], a[1])] for a in agents)
    gap_pct = ((c_pp - lb) / lb * 100.0) if lb > 0 else 0.0
    return {
        "solved": True,
        "time_s": elapsed,
        "J": m["J"],
        "energy": m["energy"],
        "time": m["time"],
        "turns": m["turns"],
        "waits": m["waits"],
        "makespan": m["makespan"],
        "soc": m["soc"],
        "C_PP": c_pp,
        "LB": lb,
        "gap_pct": gap_pct,
    }


def build_summary(runs):
    summary = []
    comparisons = []
    variants = [("B2_turn_K10", "turn", 10), ("Full_K1", "full", 1), ("Full_K10", "full", 10)]
    for mname in MAPS:
        for N in N_VALUES:
            key_prefix = f"{mname}|N={N}|"
            sub = [r for k, r in runs.items() if k.startswith(key_prefix)]
            if not sub:
                continue
            for vname, _, _ in variants:
                v_rows = [r["variants"][vname] for r in sub if vname in r["variants"]]
                if not v_rows:
                    continue
                solved = [x for x in v_rows if x["solved"]]
                summary.append({
                    "map": mname,
                    "N": N,
                    "variant": vname,
                    "solved": len(solved),
                    "total": len(v_rows),
                    "mean_time_s": sum(x["time_s"] for x in v_rows) / len(v_rows),
                    "mean_soc": sum(x["soc"] for x in solved) / len(solved) if solved else None,
                    "mean_gap_pct": sum(x["gap_pct"] for x in solved) / len(solved) if solved else None,
                    "mean_J": sum(x["J"] for x in solved) / len(solved) if solved else None,
                })
            # Pairwise vs Full_K10
            pvals = []
            temp_comps = []
            for vname in ["B2_turn_K10", "Full_K1"]:
                paired = [
                    (r["variants"][vname], r["variants"]["Full_K10"])
                    for r in sub
                    if vname in r["variants"] and "Full_K10" in r["variants"]
                    and r["variants"][vname]["solved"] and r["variants"]["Full_K10"]["solved"]
                ]
                ref_only = sum(
                    1 for r in sub
                    if vname in r["variants"] and "Full_K10" in r["variants"]
                    and r["variants"]["Full_K10"]["solved"] and not r["variants"][vname]["solved"]
                )
                if paired:
                    dJ = [a["J"] - b["J"] for a, b in paired]
                    ref_J = sum(b["J"] for _, b in paired) / len(paired)
                    st = common.paired_stats(dJ)
                    rel_pct = st["mean"] / ref_J * 100.0 if ref_J else 0.0
                    pvals.append(st["p"])
                    temp_comps.append({
                        "map": mname, "N": N, "var": vname, "ref": "Full_K10",
                        "n": st["n"], "ref_solved_var_failed": ref_only,
                        "dJ_abs": st["mean"], "dJ_pct": rel_pct,
                        "ci_low_pct": st["ci_low"] / ref_J * 100.0 if ref_J else 0.0,
                        "ci_high_pct": st["ci_high"] / ref_J * 100.0 if ref_J else 0.0,
                        "p_raw": st["p"],
                    })
            if pvals:
                adj = common.holm_adjust(pvals)
                for c, pa in zip(temp_comps, adj):
                    c["p_holm"] = pa
                comparisons.extend(temp_comps)
    return summary, comparisons


def main():
    os.makedirs(RESULTS_DIR, exist_ok=True)
    t_start = time.monotonic()
    data = {"coord_checks": [], "runs": {}, "completed": False}
    if os.path.exists(PARTIAL_PATH):
        with open(PARTIAL_PATH, "r", encoding="utf-8") as f:
            data = json.load(f)

    seen_checks = {c["map"] for c in data.get("coord_checks", [])}
    variants = [("B2_turn_K10", "turn", 10), ("Full_K1", "full", 1), ("Full_K10", "full", 10)]

    stopped_by_guard = False
    for mname in MAPS:
        w, h, g = parse_map(os.path.join(RAW_DIR, f"{mname}.map"))
        t_max = 6 * (w + h)
        if mname not in seen_checks:
            sc1 = parse_scen(os.path.join(RAW_DIR, "scen-random", f"{mname}-random-1.scen"))
            chk = verify_distance_check(mname, g, sc1, t_max)
            data["coord_checks"].append(chk)
            seen_checks.add(mname)
            print("Coord check:", chk, flush=True)

        for N in N_VALUES:
            for sid in SCEN_IDS:
                run_key = f"{mname}|N={N}|scen={sid}"
                if run_key in data["runs"] and len(data["runs"][run_key]["variants"]) == len(variants):
                    continue
                if time.monotonic() - t_start > TIME_GUARD_S:
                    stopped_by_guard = True
                    break
                sc_entries = parse_scen(os.path.join(RAW_DIR, "scen-random", f"{mname}-random-{sid}.scen"))
                rng_h = random.Random(10000 + sid * 100 + N)
                agents = [(s, rng_h.randrange(4), goal) for (s, goal, _) in sc_entries[:N]]

                entry = data["runs"].get(run_key, {"map": mname, "w": w, "h": h, "t_max": t_max, "N": N, "scen": sid, "variants": {}})
                for vname, mode, K in variants:
                    if vname in entry["variants"]:
                        continue
                    if time.monotonic() - t_start > TIME_GUARD_S:
                        stopped_by_guard = True
                        break
                    entry["variants"][vname] = evaluate_run(g, agents, mode, K, t_max, seed=sid)
                data["runs"][run_key] = entry
                with open(PARTIAL_PATH, "w", encoding="utf-8") as f:
                    json.dump(data, f)
                if stopped_by_guard:
                    break
            if stopped_by_guard:
                break
        if stopped_by_guard:
            break
        print(f"Finished map {mname} (elapsed {time.monotonic() - t_start:.1f}s)", flush=True)

    summary, comparisons = build_summary(data["runs"])
    data["summary"] = summary
    data["comparisons"] = comparisons
    data["completed"] = not stopped_by_guard
    data["note"] = "Runtimes are Python on one machine and are not comparable to published C++ solvers."
    with open(PARTIAL_PATH, "w", encoding="utf-8") as f:
        json.dump(data, f, indent=2)
    if data["completed"]:
        with open(FINAL_PATH, "w", encoding="utf-8") as f:
            json.dump(data, f, indent=2)
        print("COMPLETED bench_movingai.json", flush=True)
    else:
        print("STOPPED by 240s guard; saved partial to", PARTIAL_PATH, flush=True)


if __name__ == "__main__":
    main()
