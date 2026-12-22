import json, os, sys
sys.path.insert(0, os.path.dirname(__file__))
import common

res_dir = os.path.join(os.path.dirname(__file__), "..", "results")

print("=== MovingAI ===")
mai = json.load(open(os.path.join(res_dir, "bench_movingai_partial.json")))
for s in mai.get("summary", []):
    g = f"{s['mean_gap_pct']:.2f}%" if s['mean_gap_pct'] is not None else "N/A"
    print(f"{s['map']:24s} N={s['N']:2d} {s['variant']:12s}: {s['solved']}/{s['total']} time={s['mean_time_s']:.2f}s soc={s['mean_soc']} gap={g}")

print("\n=== SafeLog ===")
sl = json.load(open(os.path.join(res_dir, "bench_safelog_partial.json")))
for s in sl.get("summary", []):
    g = f"{s['mean_gap_pct']:.2f}%" if s['mean_gap_pct'] is not None else "N/A"
    print(f"X={s['X']:2d} (E={s['edge_count']:4d}) N={s['N']:2d} K={s['K']:2d}: {s['solved']}/{s['total']} ({s['success_rate_pct']:.0f}%) time={s['mean_time_s']:.2f}s gap={g}")

print("\n=== Lifelong (partial) ===")
ll = json.load(open(os.path.join(res_dir, "lifelong_partial.json")))
runs = ll.get("runs", {})
print("Seeds completed:", len(runs))
if runs:
    for kap in ["0.0", "0.5", "2.0"]:
        vals = [r[kap]["throughput"] for r in runs.values() if kap in r]
        print(f"kappa={kap}: n={len(vals)} mean_throughput={sum(vals)/len(vals):.4f} goals/step")
