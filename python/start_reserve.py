"""Start-cell reservation remedy test (Phase 4A, uses algo.py unchanged)."""
import json
import os
import random
import sys
import time

sys.path.insert(0, os.path.dirname(__file__))
import algo
import common

RESULTS_DIR = os.path.join(os.path.dirname(__file__), "..", "results")
OUT_PATH = os.path.join(RESULTS_DIR, "start_reserve.json")
D_STEPS = 6
NUM_SEEDS = 30
TIME_GUARD_S = 240.0


def clone_res(res):
    c = algo.Reservations()
    c.v = set(res.v)
    c.e = set(res.e)
    c.park = dict(res.park)
    c.last = dict(res.last)
    return c


def prioritized_start_reserve(g, agents, order, mode="full", h_cache=None, D=D_STEPS):
    res, paths = algo.Reservations(), {}
    for idx_pos, i in enumerate(order):
        start, h0, goal = agents[i]
        h_tab = (h_cache or {}).get((goal, mode)) or algo.cost_to_go(g, goal, mode)
        tmp = clone_res(res)
        for j in order[idx_pos + 1:]:
            sj = agents[j][0]
            for s in range(D):
                tmp.v.add((sj, s))
        path = algo.plan(g, start, h0, goal, tmp, h_tab, mode)
        if path is None:
            return None
        res.add(path)
        paths[i] = path
    return paths


def run_scenario(name, size, blocked, N, seed_base, t_start):
    common.setP()
    runs = []
    for s in range(NUM_SEEDS):
        if time.monotonic() - t_start > TIME_GUARD_S:
            break
        seed = seed_base + s
        grid, agents = common.make_instance(size, N, seed, blocked=blocked)
        h_cache = {(a[2], "full"): algo.cost_to_go(grid, a[2], "full") for a in agents}
        rng = random.Random(seed)
        order = list(range(N))
        rng.shuffle(order)

        t0 = time.perf_counter()
        p_base = algo.prioritized(grid, agents, order, "full", h_cache)
        t_base = time.perf_counter() - t0

        t1 = time.perf_counter()
        p_rem = prioritized_start_reserve(grid, agents, order, "full", h_cache, D=D_STEPS)
        t_rem = time.perf_counter() - t1

        m_base = common.eval_default(p_base) if p_base is not None else None
        m_rem = common.eval_default(p_rem) if p_rem is not None else None
        runs.append({
            "seed": seed,
            "base_solved": p_base is not None,
            "remedy_solved": p_rem is not None,
            "base_time_s": t_base,
            "remedy_time_s": t_rem,
            "base_J": m_base["J"] if m_base else None,
            "remedy_J": m_rem["J"] if m_rem else None,
        })

    base_ok = sum(1 for r in runs if r["base_solved"])
    rem_ok = sum(1 for r in runs if r["remedy_solved"])
    paired = [r for r in runs if r["base_solved"] and r["remedy_solved"]]
    diffs = [r["remedy_J"] - r["base_J"] for r in paired]
    ref_mean = sum(r["base_J"] for r in paired) / len(paired) if paired else None
    st = common.paired_stats(diffs) if paired else None
    summary = {
        "scenario": name,
        "size": size,
        "N": N,
        "K": 1,
        "D": D_STEPS,
        "total": len(runs),
        "base_solved": base_ok,
        "remedy_solved": rem_ok,
        "paired_n": len(paired),
        "ref_J_mean": ref_mean,
        "dJ_abs": st["mean"] if st else None,
        "dJ_abs_ci_low": st["ci_low"] if st else None,
        "dJ_abs_ci_high": st["ci_high"] if st else None,
        "dJ_pct": (st["mean"] / ref_mean * 100.0) if (st and ref_mean) else None,
        "p_raw": st["p"] if st else None,
    }
    return summary, runs


def main():
    os.makedirs(RESULTS_DIR, exist_ok=True)
    t_start = time.monotonic()
    s1, r1 = run_scenario("8x8_N10", 8, {(3, 3), (3, 4), (4, 3), (4, 4)}, 10, 1000, t_start)
    s2, r2 = run_scenario("10x10_N14", 10, {(4, 4), (4, 5), (5, 4), (5, 5)}, 14, 5000, t_start)
    out = {
        "note": "Tested remedy (start-cell reservation D=6), not a proof of cause.",
        "summaries": [s1, s2],
        "runs": {"8x8_N10": r1, "10x10_N14": r2},
    }
    with open(OUT_PATH, "w", encoding="utf-8") as f:
        json.dump(out, f, indent=2)
    print(json.dumps(out["summaries"], indent=2))


if __name__ == "__main__":
    main()
