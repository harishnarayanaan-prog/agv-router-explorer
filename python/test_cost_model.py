"""Unit tests for cost_model.py (Energy conversion and INR operating cost)."""
import os
import sys
import unittest

sys.path.insert(0, os.path.dirname(__file__))
import cost_model as cm


class TestCostModel(unittest.TestCase):
    def test_joules_to_kwh(self):
        self.assertAlmostEqual(cm.joules_to_kwh(3_600_000.0), 1.0, places=9)
        self.assertAlmostEqual(cm.joules_to_kwh(1800.0), 0.0005, places=9)

    def test_operating_cost_breakdown(self):
        cp = cm.CostParams(
            tariff_INR_per_kWh=8.0,
            operating_cost_INR_per_hour=120.0,
            battery_wear_INR_per_kWh=2.0,
            congestion_delay_INR_per_hour=60.0,
            deadline_penalty_INR=50.0,
        )
        res = cm.estimate_operating_cost(
            energy_j=3_600_000.0,
            t_elapsed_s=3600.0,
            t_wait_s=1800.0,
            deadline_s=3000.0,
            params=cp,
        )
        self.assertAlmostEqual(res["energy_kWh"], 1.0, places=9)
        self.assertAlmostEqual(res["electricity_cost_INR"], 8.0, places=9)
        self.assertAlmostEqual(res["battery_degradation_INR"], 2.0, places=9)
        self.assertAlmostEqual(res["operating_time_cost_INR"], 120.0, places=9)
        self.assertAlmostEqual(res["congestion_delay_cost_INR"], 30.0, places=9)
        self.assertAlmostEqual(res["deadline_penalty_INR"], 50.0, places=9)
        self.assertAlmostEqual(res["total_estimated_cost_INR"], 210.0, places=9)


if __name__ == "__main__":
    unittest.main()
