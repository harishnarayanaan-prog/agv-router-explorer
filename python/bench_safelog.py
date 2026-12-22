"""SafeLog graph benchmark runner for AGVRouterExplorer (uses algo.py unchanged)."""
import json
import os
import random
import sys
import time

sys.path.insert(0, os.path.dirname(__file__))
import algo
import common

RAW_DIR = os.path.join(os.path.dirname(__file__), "..", "data", "raw", "safelog", "benchmark-planning")
RESULTS_DIR = os.path.join(os.path.dirname(__file__), "..", "results")
PARTIAL_PATH = os.path.join(RESULTS_DIR, "bench_safelog_partial.json")
FINAL_PATH = os.path.join(RESULTS_DIR, "bench_safelog.json")

X_VALUES = [0, 5, 10, 15, 20]
N_VALUES = [10, 20, 40]
K_VALUES = [1, 10]
NUM_BLOCKS = 30
TIME_GUARD_S = 240.0


def load_nodes(path):
    nodes = {}
    with open(path, "r", encoding="utf-8") as f:
        for line in f:
            parts = line.strip().split()
            if len(parts) >= 3:
                nid, x, y = int(parts[0]), int(parts[1]), int(parts[2])
                nodes[nid] = (x, y)
    return nodes


def load_edges_and_build_graph(path, nodes):
    dir_map = {d: k for k, d in enumerate(algo.DIRS)}
    g = {coord: [] for coord in nodes.values()}
    non_axis = 0
    edge_count = 0
    with open(path, "r", encoding="utf-8") as f:
        for line in f:
            parts = line.strip().split()
            if len(parts) < 2:
                continue
            u_id, v_id = int(parts[0]), int(parts[1])
            if u_id not in nodes or v_id not in nodes:
                non_axis += 1
                continue
            ux, uy = nodes[u_id]
            vx, vy = nodes[v_id]
            dx, dy = vx - ux, vy - uy
            if (dx, dy) not in dir_map:
                non_axis += 1
                continue
            g[(ux, uy)].append(((vx, vy), dir_map[(dx, dy)]))
            edge_count += 1
    return g, edge_count, non_axis


def load_assignment_blocks(path, nodes, N, num_blocks):
    pairs = []
    with open(path, "r", encoding="utf-8") as f:
        for line in f:
            parts = line.strip().split()
            if len(parts) >= 2:
                s_id, g_id = int(parts[0]), int(parts[1])
                if s_id in nodes and g_id in nodes:
                    pairs.append((nodes[s_id], nodes[g_id]))
    blocks = []
    idx = 0
    while len(blocks) < num_blocks and idx < len(pairs):
        block = []
        used_starts = set()
        used_goals = set()
        while len(block) < N and idx < len(pairs):
            s, goal = pairs[idx]
            idx += 1
            if s == goal or s in used_starts or goal in used_goals:
                continue
            used_starts.add(s)
            used_goals.add(goal)
            block.append((s, goal))
        if len(block) == N:
            blocks.append(block)
    return blocks


def prioritized_tmax(g, agents, order, mode, h_cache, t_max):
    res, paths = algo.Reservations(), {}
    for i in order:
        start, h0, goal = agents[i]
        h_tab = h_cache[(goal, mode)]
        if (start, h0) not in h_tab:
            return None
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


def evaluate_run(g, agents, K, t_max, seed):
    common.setP()
    mode = "full"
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


def build_summary(runs, graph_info):
    summary = []
    for X in X_VALUES:
        gi = graph_info.get(str(X), {})
        if gi.get("skipped"):
            continue
        for N in N_VALUES:
            for K in K_VALUES:
                sub = [
                    r for k, r in runs.items()
                    if k.startswith(f"X={X}|N={N}|") and str(K) in r.get("K", {})
                ]
                if not sub:
                    continue
                vals = [r["K"][str(K)] for r in sub]
                solved = [v for v in vals if v["solved"]]
                summary.append({
                    "X": X,
                    "edge_count": gi.get("edge_count"),
                    "N": N,
                    "K": K,
                    "solved": len(solved),
                    "total": len(vals),
                    "success_rate_pct": len(solved) / len(vals) * 100.0,
                    "mean_time_s": sum(v["time_s"] for v in vals) / len(vals),
                    "mean_gap_pct": sum(v["gap_pct"] for v in solved) / len(solved) if solved else None,
                    "mean_soc": sum(v["soc"] for v in solved) / len(solved) if solved else None,
                })
    return summary


def main():
    os.makedirs(RESULTS_DIR, exist_ok=True)
    t_start = time.monotonic()
    nodes = load_nodes(os.path.join(RAW_DIR, "test_nodes.txt"))
    xs = [c[0] for c in nodes.values()]
    ys = [c[1] for c in nodes.values()]
    w = max(xs) - min(xs) + 1
    h = max(ys) - min(ys) + 1
    t_max = 6 * (w + h)

    data = {"graph_info": {}, "runs": {}, "completed": False, "w": w, "h": h, "t_max": t_max}
    if os.path.exists(PARTIAL_PATH):
        with open(PARTIAL_PATH, "r", encoding="utf-8") as f:
            data = json.load(f)

    # Preload all graphs and check axis-alignment
    graphs = {}
    blocks_by_n = {}
    for X in X_VALUES:
        g, edge_count, non_axis = load_edges_and_build_graph(
            os.path.join(RAW_DIR, f"test_edges{X}.txt"), nodes
        )
        if non_axis > 0:
            data["graph_info"][str(X)] = {"edge_count": edge_count, "non_axis": non_axis, "skipped": True}
            print(f"Skipping X={X}: {non_axis} non-axis-aligned edges", flush=True)
            continue
        data["graph_info"][str(X)] = {"edge_count": edge_count, "non_axis": 0, "skipped": False}
        graphs[X] = g
    for N in N_VALUES:
        blocks_by_n[N] = load_assignment_blocks(os.path.join(RAW_DIR, "testAssignment.txt"), nodes, N, NUM_BLOCKS)

    stopped_by_guard = False
    for b_idx in range(NUM_BLOCKS):
        for N in N_VALUES:
            block = blocks_by_n[N][b_idx]
            for X in [20, 15, 10, 5, 0]:
                if X not in graphs:
                    continue
                g = graphs[X]
                run_key = f"X={X}|N={N}|b={b_idx}"
                if run_key in data["runs"] and len(data["runs"][run_key]["K"]) == len(K_VALUES):
                    continue
                if time.monotonic() - t_start > TIME_GUARD_S:
                    stopped_by_guard = True
                    break
                rng_h = random.Random(20000 + b_idx * 100 + N)
                agents = [(s, rng_h.randrange(4), goal) for (s, goal) in block]
                entry = data["runs"].get(run_key, {"X": X, "N": N, "block": b_idx, "K": {}})
                for K in K_VALUES:
                    if str(K) in entry["K"]:
                        continue
                    if time.monotonic() - t_start > TIME_GUARD_S:
                        stopped_by_guard = True
                        break
                    entry["K"][str(K)] = evaluate_run(g, agents, K, t_max, seed=b_idx)
                data["runs"][run_key] = entry
                with open(PARTIAL_PATH, "w", encoding="utf-8") as f:
                    json.dump(data, f)
                if stopped_by_guard:
                    break
            if stopped_by_guard:
                break
        if stopped_by_guard:
            break
        print(f"Finished block {b_idx+1}/{NUM_BLOCKS} (elapsed {time.monotonic() - t_start:.1f}s)", flush=True)

    data["summary"] = build_summary(data["runs"], data["graph_info"])
    data["completed"] = not stopped_by_guard
    with open(PARTIAL_PATH, "w", encoding="utf-8") as f:
        json.dump(data, f, indent=2)
    if data["completed"]:
        with open(FINAL_PATH, "w", encoding="utf-8") as f:
            json.dump(data, f, indent=2)
        print("COMPLETED bench_safelog.json", flush=True)
    else:
        print("STOPPED by 240s guard; saved partial to", PARTIAL_PATH, flush=True)


if __name__ == "__main__":
    main()
