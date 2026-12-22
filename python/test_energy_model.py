"""Unit tests for energy_model.py (Tests 1-6)."""
import math
import os
import sys
import unittest

sys.path.insert(0, os.path.dirname(__file__))
import energy_model as em
import evaluation as ev


class TestEnergyModel(unittest.TestCase):
    def test_1_straight_movement(self):
        ep = em.EnergyParams()
        kin = em.move_kinematics(0, 0, 0.5, ep)
        en = em.move_energy(0, 0, 0.5, ep, t_quant=kin["t_quant"])
        self.assertEqual(kin["theta_rad"], 0.0)
        self.assertEqual(kin["turned"], 0.0)
        self.assertAlmostEqual(kin["t_cont"], 2.0, places=9)
        self.assertEqual(kin["dur_steps"], 2)
        self.assertAlmostEqual(kin["t_quant"], 0.0, places=9)
        self.assertAlmostEqual(en["e_total"], 5.0, places=9)

    def test_2_ninety_degree_turn(self):
        ep = em.EnergyParams()
        kin = em.move_kinematics(0, 1, 0.5, ep)
        en = em.move_energy(0, 1, 0.5, ep, t_quant=kin["t_quant"])
        self.assertAlmostEqual(kin["theta_rad"], math.pi / 2.0, places=9)
        self.assertEqual(kin["turned"], 1.0)
        expected_t = 2.0 + math.pi / 2.0 + 0.6
        self.assertAlmostEqual(kin["t_cont"], expected_t, places=9)
        self.assertEqual(kin["dur_steps"], math.ceil(expected_t))
        self.assertAlmostEqual(kin["t_quant"], 5.0 - expected_t, places=9)
        expected_e = 5.0 + 1.2 * (math.pi / 2.0) + 0.9 + 0.3 * (5.0 - expected_t)
        self.assertAlmostEqual(en["e_total"], expected_e, places=9)

    def test_3_180_degree_turn(self):
        ep = em.EnergyParams()
        kin = em.move_kinematics(0, 2, 0.5, ep)
        en = em.move_energy(0, 2, 0.5, ep, t_quant=kin["t_quant"])
        self.assertAlmostEqual(kin["theta_rad"], math.pi, places=9)
        self.assertAlmostEqual(kin["t_cont"], 2.0 + math.pi + 0.6, places=9)
        self.assertAlmostEqual(en["e_rot"], 1.2 * math.pi, places=9)

    def test_4_speed_selection_vs_bruteforce(self):
        ep = em.EnergyParams(include_quant_idle=False)
        for we_val in [0.0, 0.1, 0.25, 0.5, 1.0, 2.0, 4.0]:
            wt_val = 1.0
            total = wt_val + we_val
            obj = ev.ObjectiveConfig(W_t=wt_val / total, W_E=we_val / total, T_ref=1.0, E_ref=1.0)
            # Brute-force over discrete speed levels
            bf_best_v = min(ep.speeds, key=lambda v: wt_val * (1.0 / v) + we_val * (ep.a0 + ep.a2 * v * v))
            # Evaluation module minimum
            ev_best_v = min(ep.speeds, key=lambda v: ev.action_move_cost(0, 0, v, "full", obj, ep))
            self.assertEqual(ev_best_v, bf_best_v)
            # Specifically verify w_e=1.0 picks 0.5 even though v*=0.397 is closer to 0.3
            if we_val == 1.0:
                self.assertEqual(ev_best_v, 0.5)

    def test_5_energy_units_and_quant_toggle(self):
        ep_no_q = em.EnergyParams(include_quant_idle=False)
        kin = em.move_kinematics(0, 0, 0.7, ep_no_q)
        en = em.move_energy(0, 0, 0.7, ep_no_q, t_quant=kin["t_quant"])
        self.assertAlmostEqual(en["e_quant_idle"], 0.0)
        self.assertAlmostEqual(en["e_total"], 3.0 + 8.0 * 0.49, places=9)

    def test_6_idle_energy(self):
        ep = em.EnergyParams(p_idle=0.3)
        self.assertAlmostEqual(em.idle_energy(4.0, ep), 1.2, places=9)
        with self.assertRaises(ValueError):
            em.idle_energy(-1.0, ep)


if __name__ == "__main__":
    unittest.main()
