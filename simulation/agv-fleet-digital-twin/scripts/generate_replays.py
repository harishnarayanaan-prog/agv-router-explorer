"""Generate deterministic static replay JSONs from the real Python planner."""
import json
import os
import sys

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), "..", "..", ".."))
BACKEND_DIR = os.path.join(ROOT, "simulation", "agv-fleet-digital-twin", "backend")
REPLAY_DIR = os.path.join(ROOT, "simulation", "agv-fleet-digital-twin", "frontend", "public", "replay")
sys.path.insert(0, BACKEND_DIR)

from app.adapters.planner_adapter import run_scenario_planning  # noqa: E402
from app.scenarios.catalog import SCENARIOS  # noqa: E402


def main():
    os.makedirs(REPLAY_DIR, exist_ok=True)
    index_list = []
    for sc_id, sc in SCENARIOS.items():
        index_list.append({
            "id": sc["id"],
            "title": sc["title"],
            "subtitle": sc["subtitle"],
            "width": sc["width"],
            "height": sc["height"],
            "default_k": sc["default_k"],
            "default_strategy": sc["default_strategy"],
            "default_repair": sc["default_repair"],
            "default_seed": sc["default_seed"],
        })

        if sc_id in ("scenario_5_dynamic_blockage", "scenario_6_complete_fleet"):
            # Unblocked baseline
            res_unblocked = run_scenario_planning(sc_id, trigger_blockage=False)
            res_unblocked["simulation_id"] = f"replay_{sc_id}"
            res_unblocked["status"] = "REPLAY"
            with open(os.path.join(REPLAY_DIR, f"{sc_id}.json"), "w", encoding="utf-8") as f:
                json.dump(res_unblocked, f)

            # Precomputed blocked-edge recovery
            res_blocked = run_scenario_planning(sc_id, trigger_blockage=True)
            res_blocked["simulation_id"] = f"replay_{sc_id}_blocked"
            res_blocked["status"] = "REPLAY"
            with open(os.path.join(REPLAY_DIR, f"{sc_id}_blocked.json"), "w", encoding="utf-8") as f:
                json.dump(res_blocked, f)
            print(f"Generated {sc_id} (unblocked + blocked)")
        else:
            res = run_scenario_planning(sc_id)
            res["simulation_id"] = f"replay_{sc_id}"
            res["status"] = "REPLAY"
            with open(os.path.join(REPLAY_DIR, f"{sc_id}.json"), "w", encoding="utf-8") as f:
                json.dump(res, f)
            print(f"Generated {sc_id} (feasible={res['metrics']['feasible']})")

    with open(os.path.join(REPLAY_DIR, "index.json"), "w", encoding="utf-8") as f:
        json.dump({"scenarios": index_list}, f, indent=2)
    print("Wrote replay/index.json and all scenario replays.")


if __name__ == "__main__":
    main()
