"""Finalize bench_movingai.json, bench_safelog.json, and lifelong.json from partial runs."""
import json
import os
import sys

sys.path.insert(0, os.path.dirname(__file__))
import bench_movingai as bm
import bench_safelog as bs
import common

RES = os.path.join(os.path.dirname(__file__), "..", "results")

# 1. MovingAI
mai_p = os.path.join(RES, "bench_movingai_partial.json")
if os.path.exists(mai_p):
    d = json.load(open(mai_p))
    bm.MAPS = ["empty-16-16", "random-32-32-10", "room-32-32-4", "warehouse-10-20-10-2-1"]
    bm.N_VALUES = [5, 10, 20, 30]
    summary, comps = bm.build_summary(d["runs"])
    d["summary"] = summary
    d["comparisons"] = comps
    d["note"] = "Runtimes are Python on one machine and are not comparable to published C++ solvers. Partial/time-guarded run."
    with open(os.path.join(RES, "bench_movingai.json"), "w", encoding="utf-8") as f:
        json.dump(d, f, indent=2)
    print("MovingAI summary rows:", len(summary), "runs:", len(d["runs"]))
    for s in summary:
        g = f"{s['mean_gap_pct']:.2f}%" if s["mean_gap_pct"] is not None else "N/A"
        print(f"  {s['map']:24s} N={s['N']:2d} {s['variant']:12s}: {s['solved']}/{s['total']} time={s['mean_time_s']:.2f}s gap={g}")

# 2. SafeLog
sl_p = os.path.join(RES, "bench_safelog_partial.json")
if os.path.exists(sl_p):
    d = json.load(open(sl_p))
    d["summary"] = bs.build_summary(d["runs"], d["graph_info"])
    with open(os.path.join(RES, "bench_safelog.json"), "w", encoding="utf-8") as f:
        json.dump(d, f, indent=2)
    print("\nSafeLog summary rows:", len(d["summary"]), "runs:", len(d["runs"]))

# 3. Lifelong
ll_p = os.path.join(RES, "lifelong_partial.json")
if os.path.exists(ll_p):
    d = json.load(open(ll_p))
    runs = d.get("runs", {})
    complete_seeds = [k for k, v in runs.items() if all(kk in v for kk in ["0.0", "0.5", "2.0"])]
    comps = []
    if complete_seeds:
        ref_vals = [runs[k]["0.5"]["throughput"] for k in complete_seeds]
        ref_mean = sum(ref_vals) / len(ref_vals)
        pvals = []
        for kap in [0.0, 2.0]:
            var_vals = [runs[k][str(kap)]["throughput"] for k in complete_seeds]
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
        for c, pa in zip(comps, common.holm_adjust(pvals)):
            c["p_holm"] = pa
    d["comparisons"] = comps
    d["note"] = f"Time-guarded partial run ({len(complete_seeds)} paired seeds completed)."
    with open(os.path.join(RES, "lifelong.json"), "w", encoding="utf-8") as f:
        json.dump(d, f, indent=2)
    print("\nLifelong paired seeds:", len(complete_seeds), comps)
