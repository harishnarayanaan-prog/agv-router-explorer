"""Lifelong throughput test (Phase 4B, uses algo.py unchanged)."""
import json
import os
import random
import sys
import time

sys.path.insert(0, os.path.dirname(__file__))
import algo
import common

RESULTS_DIR = os.path.join(os.path.dirname(__file__), "..", "results")
PARTIAL_PATH = os.path.join(RESULTS_DIR, "lifelong_partial.json")
FINAL_PATH = os.path.join(RESULTS_DIR, "lifelong.json")

W, H_MAP = 14, 9
SHELVES = {(x, y) for x in range(2, 12) for y in (2, 3, 5, 6)}
N_AGVS = 10
NUM_SEEDS = 20
HORIZON = 200
EPOCH_H = 10
KAPPAS = [0.0, 0.5, 2.0]
TIME_GUARD_S = 240.0


def run_lifelong_seed(grid, cells, seed, kappa):
    common.setP(kappa=kappa)
    rng_init = random.Random(seed)
    starts = rng_init.sample(cells, N_AGVS)
    headings = [rng_init.randrange(4) for _ in range(N_AGVS)]
    goals = []
    for i in range(N_AGVS):
        g = rng_init.choice(cells)
        while g == starts[i]:
            g = rng_init.choice(cells)
        goals.append(g)

    order = list(range(N_AGVS))
    rng_init.shuffle(order)
    goal_rng = random.Random(seed + 99991)
    h_cache = {}
    t_max = 6 * (W + H_MAP)

    pos = list(starts)
    hdg = list(headings)
    goals_reached = 0
    plan_failures = 0

    for epoch_start in range(0, HORIZON, EPOCH_H):
        res = algo.Reservations()
        for i in order:
            if pos[i] == goals[i]:
                ng = goal_rng.choice(cells)
                while ng == pos[i]:
                    ng = goal_rng.choice(cells)
                goals[i] = ng
            if goals[i] not in h_cache:
                h_cache[goals[i]] = algo.cost_to_go(grid, goals[i], "full")
            h_tab = h_cache[goals[i]]
            path = algo.plan(grid, pos[i], hdg[i], goals[i], res, h_tab, "full", t_max=t_max)

            if path is None:
                plan_failures += 1
                # Fallback: wait in place for EPOCH_H steps if free
                wait_path = [(pos[i], hdg[i], s, None) for s in range(EPOCH_H + 1)]
                if all(res.vfree(pos[i], s) for s in range(1, EPOCH_H + 1)):
                    res.add(wait_path)
                continue

            # Commit prefix within [0, EPOCH_H]
            committed = [step for step in path if step[2] <= EPOCH_H]
            if not committed:
                committed = [path[0]]
            last_v, last_h, last_t, _ = committed[-1]
            # Pad with waits to EPOCH_H
            while last_t < EPOCH_H:
                last_t += 1
                committed.append((last_v, last_h, last_t, None))
            res.add(committed)

            # Check if goal was reached within the epoch
            if any(step[0] == goals[i] for step in committed):
                goals_reached += 1
                ng = goal_rng.choice(cells)
                while ng == last_v:
                    ng = goal_rng.choice(cells)
                goals[i] = ng

            pos[i] = last_v
            hdg[i] = last_h

    return {
        "goals_reached": goals_reached,
        "throughput": goals_reached / float(HORIZON),
        "plan_failures": plan_failures,
    }


def main():
    os.makedirs(RESULTS_DIR, exist_ok=True)
    t_start = time.monotonic()
    grid = algo.build_grid(W, H_MAP, SHELVES)
    cells = sorted(grid.keys())

    data = {"runs": {}, "completed": False}
    if os.path.exists(PARTIAL_PATH):
        with open(PARTIAL_PATH, "r", encoding="utf-8") as f:
            data = json.load(f)

    stopped = False
    for s in range(NUM_SEEDS):
        seed = 7000 + s
        sk = str(seed)
        entry = data["runs"].get(sk, {})
        for kap in KAPPAS:
            kk = str(kap)
            if kk in entry:
                continue
            if time.monotonic() - t_start > TIME_GUARD_S:
                stopped = True
                break
            entry[kk] = run_lifelong_seed(grid, cells, seed, kap)
        data["runs"][sk] = entry
        with open(PARTIAL_PATH, "w", encoding="utf-8") as f:
            json.dump(data, f)
        if stopped:
            break

    # Paired stats vs kappa=0.5
    if not stopped:
        ref_vals = [data["runs"][str(7000 + s)]["0.5"]["throughput"] for s in range(NUM_SEEDS)]
        ref_mean = sum(ref_vals) / len(ref_vals)
        comps = []
        pvals = []
        for kap in [0.0, 2.0]:
            var_vals = [data["runs"][str(7000 + s)][str(kap)]["throughput"] for s in range(NUM_SEEDS)]
            diffs = [v - r for v, r in zip(var_vals, ref_vals)]
            st = common.paired_stats(diffs)
            pvals.append(st["p"])
            comps.append({
                "kappa": kap,
                "ref_kappa": 0.5,
                "n": st["n"],
                "ref_mean_throughput": ref_mean,
                "var_mean_throughput": sum(var_vals) / len(var_vals),
                "diff_mean": st["mean"],
                "ci_low": st["ci_low"],
                "ci_high": st["ci_high"],
                "rel_pct": st["mean"] / ref_mean * 100.0 if ref_mean else 0.0,
                "p_raw": st["p"],
            })
        adj = common.holm_adjust(pvals)
        for c, pa in zip(comps, adj):
            c["p_holm"] = pa
        data["comparisons"] = comps
        data["completed"] = True
        with open(FINAL_PATH, "w", encoding="utf-8") as f:
            json.dump(data, f, indent=2)
        print("COMPLETED lifelong.json:", json.dumps(comps, indent=2))
    else:
        print("STOPPED by 240s guard; saved partial to", PARTIAL_PATH)


if __name__ == "__main__":
    main()
