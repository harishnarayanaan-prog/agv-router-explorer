"""Backend unit & integration tests verifying real research planner + FastAPI endpoints."""
import os
import sys
import unittest
from fastapi.testclient import TestClient

BACKEND_DIR = os.path.abspath(os.path.join(os.path.dirname(__file__), ".."))
if BACKEND_DIR not in sys.path:
    sys.path.insert(0, BACKEND_DIR)

from app.main import app  # noqa: E402
from app.scenarios.catalog import SCENARIOS  # noqa: E402


class TestBackendAPI(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.client = TestClient(app)

    def test_health_and_version(self):
        r = self.client.get("/health")
        self.assertEqual(r.status_code, 200)
        self.assertEqual(r.json()["status"], "ok")
        rv = self.client.get("/api/v1/version")
        self.assertEqual(rv.status_code, 200)
        self.assertEqual(rv.json()["planner_module"], "algo")

    def test_list_scenarios(self):
        r = self.client.get("/api/v1/scenarios")
        self.assertEqual(r.status_code, 200)
        ids = [s["id"] for s in r.json()["scenarios"]]
        self.assertEqual(len(ids), 6)
        for k in SCENARIOS:
            self.assertIn(k, ids)

    def test_all_six_scenarios_and_segment_reconciliation(self):
        for sc_id in SCENARIOS:
            r = self.client.post("/api/v1/simulations", json={"scenario_id": sc_id})
            self.assertEqual(r.status_code, 200, f"{sc_id} failed: {r.text}")
            body = r.json()
            self.assertTrue(body["metrics"]["feasible"], f"{sc_id} infeasible")
            for route in body["routes"]:
                seg_t = sum(s["segment_total_time_s"] for s in route["segments"])
                seg_e = sum(s["segment_total_energy_J"] for s in route["segments"])
                self.assertAlmostEqual(seg_t, route["elapsed_time_s"], places=6)
                self.assertAlmostEqual(seg_e, route["total_energy_J"], places=6)
            if sc_id == "scenario_3_best_of_k":
                self.assertEqual(len(body["candidates"]), 10)
            if sc_id == "scenario_4_local_repair":
                self.assertIsNotNone(body["pre_repair_j_norm"])
            if sc_id == "scenario_5_dynamic_blockage":
                self.assertEqual(len(body["blocked_edges"]), 1)

    def test_validation_and_cors(self):
        bad = self.client.post("/api/v1/simulations", json={"scenario_id": "scenario_1_heading_astar", "w_t": 0.7, "w_e": 0.7})
        self.assertEqual(bad.status_code, 422)
        unk = self.client.post("/api/v1/simulations", json={"scenario_id": "nonexistent"})
        self.assertEqual(unk.status_code, 404)
        cors = self.client.options(
            "/api/v1/scenarios",
            headers={"Origin": "https://harishnarayanaan-prog.github.io", "Access-Control-Request-Method": "GET"},
        )
        self.assertEqual(cors.status_code, 200)
        self.assertEqual(cors.headers.get("access-control-allow-origin"), "https://harishnarayanaan-prog.github.io")

    def test_lifecycle_block_and_export(self):
        r = self.client.post("/api/v1/simulations", json={"scenario_id": "scenario_6_complete_fleet"})
        self.assertEqual(r.status_code, 200)
        sim_id = r.json()["simulation_id"]
        self.assertEqual(self.client.post(f"/api/v1/simulations/{sim_id}/start").json()["status"], "RUNNING")
        self.assertEqual(self.client.post(f"/api/v1/simulations/{sim_id}/pause").json()["status"], "PAUSED")
        exp_csv = self.client.get(f"/api/v1/simulations/{sim_id}/export?format=csv")
        self.assertEqual(exp_csv.status_code, 200)
        self.assertIn("agv_id,segment_id", exp_csv.text)
        exp_json = self.client.get(f"/api/v1/simulations/{sim_id}/export?format=json")
        self.assertEqual(exp_json.status_code, 200)
        self.assertEqual(exp_json.json()["simulation_id"], sim_id)


if __name__ == "__main__":
    unittest.main()
