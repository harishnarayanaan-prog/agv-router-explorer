"""Parity check across the 6 scenarios: v3 unified planner vs original python/algo.py reference."""
import os
import sys

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), "..", "..", ".."))
PY_DIR = os.path.join(ROOT, "python")
BACKEND_DIR = os.path.join(ROOT, "simulation", "agv-fleet-digital-twin", "backend")
OUT_MD = os.path.join(ROOT, "simulation", "agv-fleet-digital-twin", "docs", "PARITY_V3_VS_ALGO.md")
os.makedirs(os.path.dirname(OUT_MD), exist_ok=True)

sys.path.insert(0, PY_DIR)
sys.path.insert(0, BACKEND_DIR)

import algo  # noqa: E402
import common  # noqa: E402
from app.adapters.planner_adapter import _resolve_agents, run_scenario_planning  # noqa: E402
from app.scenarios.catalog import SCENARIOS  # noqa: E402


def main():
    rows = []
    for sc_id, sc in SCENARIOS.items():
        # (a) v3 simulator planner (without blockage for fair baseline comparison)
        v3 = run_scenario_planning(sc_id, trigger_blockage=False)
        m3 = v3["metrics"]
        v3_turns = sum(r["turns"] for r in v3["routes"])
        v3_waits = sum(r["waits"] for r in v3["routes"])
        v3_time = m3["movement_time_s"] + m3["turning_time_s"] + m3["waiting_time_s"] + m3["quantisation_slack_s"]

        # (b) original algo.py reference planner (best_of_k + optional repair, kappa=0.5 default)
        common.setP()
        g, agents, used_seed = _resolve_agents(sc, None)
        h_cache = {(a[2], "full"): algo.cost_to_go(g, a[2], "full") for a in agents}
        paths_orig = common.best_of_k(g, agents, K=sc["default_k"], mode="full", seed=used_seed)
        if paths_orig is not None and sc["default_repair"]:
            paths_orig = algo.repair(g, agents, paths_orig, mode="full", iters=20, k=2, seed=used_seed, h_cache=h_cache)

        if paths_orig is None:
            orig_e = orig_t = orig_turns = orig_waits = orig_gap = None
        else:
            fm = algo.fleet_metrics(paths_orig)
            orig_e = fm["energy"]
            orig_t = fm["time"] + fm["waits"] * algo.P["dt"]
            orig_turns = fm["turns"]
            orig_waits = fm["waits"]
            c_pp = algo.fleet_cost(paths_orig, "full")
            lb = sum(h_cache[(a[2], "full")][(a[0], a[1])] for a in agents)
            orig_gap = (c_pp - lb) / lb * 100.0 if lb > 0 else 0.0

        rows.append((sc_id, m3, v3_time, v3_turns, v3_waits, orig_e, orig_t, orig_turns, orig_waits, orig_gap))

    lines = [
        "# Parity Check: Simulator v3 Planner vs Original `python/algo.py` Reference",
        "",
        "All six scenarios were evaluated with (a) the simulator's unified v3 planner (`W_t=0.5, W_E=0.5, T_ref=2.0, E_ref=5.0, kappa=0.0, include_quant_idle=True`) and (b) the original `python/algo.py` reference planner (`w_t=1.0, w_e=0.5, kappa=0.5, include_quant_idle=False`).",
        "",
        "| Scenario | v3 Energy (J) | orig Energy (J) | v3 Elapsed Time (s) | orig Time+Wait (s) | v3 Turns / Waits | orig Turns / Waits | v3 Gap % | orig Gap % |",
        "|---|---|---|---|---|---|---|---|---|",
    ]
    for sc_id, m3, v3_t, v3_tr, v3_w, oe, ot, otr, ow, og in rows:
        v3_gap_s = f"{m3['certified_gap_pct']:.2f}%" if m3["certified_gap_pct"] is not None else "N/A"
        if oe is None:
            lines.append(f"| `{sc_id}` | {m3['estimated_energy_J']:.2f} | FAILED | {v3_t:.2f} | FAILED | {v3_tr} / {v3_w} | FAILED | {v3_gap_s} | FAILED |")
        else:
            lines.append(f"| `{sc_id}` | {m3['estimated_energy_J']:.2f} | {oe:.2f} | {v3_t:.2f} | {ot:.2f} | {v3_tr} / {v3_w} | {otr} / {ow} | {v3_gap_s} | {og:.2f}% |")

    lines += [
        "",
        "## Causes of Differences",
        "1. **Quantisation slack & idle energy (`T_quant`, `E_quant_idle`):** The v3 planner accounts for `T_quant = ceil(T_cont/dt)*dt - T_cont` in elapsed time and charges `P_idle * T_quant` in energy, whereas original `algo.py` `metrics()` omits `T_quant`.",
        "2. **Objective & congestion defaults:** Original `algo.py` uses unnormalised `w_t=1.0, w_e=0.5` (`w_e/w_t = 0.5`) with `kappa = 0.5`, whereas v3 uses normalised `W_t=0.5, W_E=0.5, T_ref=2.0, E_ref=5.0` (effective `w_e/w_t = 0.4`) with `kappa = 0.0`.",
        "3. **Time accounting:** v3 `elapsed_time_s` equals `sum(dur_steps * dt)` across all moves and waits.",
    ]
    with open(OUT_MD, "w", encoding="utf-8") as f:
        f.write("\n".join(lines))
    print("Wrote:", OUT_MD)


if __name__ == "__main__":
    main()
