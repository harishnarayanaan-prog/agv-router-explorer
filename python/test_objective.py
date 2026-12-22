"""Integration & unit tests for unified objective, heuristics, coordination, and parsers (Tests 7-10, 17-22)."""
import os
import sys
import unittest

sys.path.insert(0, os.path.dirname(__file__))
import algo
import bench_movingai as bm
import energy_model as em
import evaluation as ev
import reservations as rz


class TestObjectiveAndPlanning(unittest.TestCase):
    def test_7_normalised_objective_validation(self):
        obj = ev.ObjectiveConfig(W_t=0.6, W_E=0.4, T_ref=2.0, E_ref=5.0)
        obj.validate()
        with self.assertRaises(ValueError):
            ev.ObjectiveConfig(W_t=0.6, W_E=0.6).validate()

    def test_8_objective_consistency_planner_vs_evaluator(self):
        g = algo.build_grid(5, 5, blocked={(2, 2)})
        obj = ev.ObjectiveConfig(W_t=0.5, W_E=0.5, T_ref=2.0, E_ref=5.0, kappa=0.0)
        ep = em.EnergyParams()
        ht = algo.cost_to_go_v3(g, (4, 4), "full", obj, ep)
        p = algo.plan_v3(g, (0, 0), 0, (4, 4), rz.Reservations(), ht, "full", obj, ep)
        self.assertIsNotNone(p)
        m = ev.evaluate_path(p, "full", obj, ep)
        # Cost-to-go at start equals J_search for single obstacle-free agent with kappa=0
        self.assertAlmostEqual(ht[((0, 0), 0)], m["J_search"], places=9)

    def test_9_and_10_heuristic_admissibility_and_consistency(self):
        g = algo.build_grid(5, 5, blocked={(2, 1), (2, 2)})
        obj = ev.ObjectiveConfig(W_t=0.5, W_E=0.5, T_ref=2.0, E_ref=5.0, kappa=0.5)
        ep = em.EnergyParams()
        goal = (4, 4)
        ht = algo.cost_to_go_v3(g, goal, "full", obj, ep)
        # Consistency across every static edge transition
        for v, outs in g.items():
            for hv in range(4):
                for w, k in outs:
                    c = ev.static_lower_bound_move_cost(hv, k, "full", obj, ep)
                    self.assertLessEqual(ht[(v, hv)], c + ht[(w, k)] + 1e-12)
        # Admissibility against single-agent A* with congestion enabled
        res = rz.Reservations()
        res.add([((1, 0), 0, 0, None), ((1, 0), 0, 4, None)])
        p = algo.plan_v3(g, (0, 0), 0, goal, res, ht, "full", obj, ep)
        self.assertIsNotNone(p)
        m = ev.evaluate_path(p, "full", obj, ep, pressure_fn=lambda u, w, t: res.reservation_pressure(u, w, t, obj.window))
        self.assertLessEqual(ht[((0, 0), 0)], m["J_search"] + 1e-9)

    def test_17_best_of_k_reproducibility_and_strategies(self):
        g = algo.build_grid(6, 6)
        agents = [((0, 0), 0, (5, 5)), ((5, 0), 2, (0, 5)), ((0, 5), 0, (5, 0))]
        p1, _, e1, _ = algo.best_of_k_v3(g, agents, K=5, strategy="random", seed=123)
        p2, _, e2, _ = algo.best_of_k_v3(g, agents, K=5, strategy="random", seed=123)
        self.assertIsNotNone(p1)
        self.assertAlmostEqual(e1["J_search"], e2["J_search"], places=9)
        for strat in ("shortest_first", "longest_first", "most_constrained", "mixed"):
            ps, _, _, _ = algo.best_of_k_v3(g, agents, K=5, strategy=strat, seed=123)
            self.assertIsNotNone(ps)
            ok, msg = rz.validate_fleet_paths(ps)
            self.assertTrue(ok, msg)

    def test_18_local_repair_validity(self):
        g = algo.build_grid(6, 6)
        agents = [((0, 0), 0, (5, 5)), ((5, 5), 2, (0, 0)), ((0, 5), 0, (5, 0)), ((5, 0), 2, (0, 5))]
        paths, _, ev0, hc = algo.best_of_k_v3(g, agents, K=3, seed=7)
        self.assertIsNotNone(paths)
        repaired = algo.repair_v3(g, agents, paths, iters=10, k=2, seed=7, h_cache=hc)
        ok, msg = rz.validate_fleet_paths(repaired)
        self.assertTrue(ok, msg)
        ev1 = ev.evaluate_fleet(repaired)
        self.assertLessEqual(ev1["J_search"], ev0["J_search"] + 1e-9)

    def test_19_failed_plan_handling(self):
        # Disconnected goal returns None cleanly
        g = algo.build_grid(4, 4, blocked={(2, 0), (2, 1), (2, 2), (2, 3)})
        agents = [((0, 0), 0, (3, 3))]
        paths, _, _, _ = algo.best_of_k_v3(g, agents, K=2)
        self.assertIsNone(paths)

    def test_20_dynamic_blockage_replanning(self):
        g = algo.build_grid(5, 5)
        agents = [((0, 2), 0, (4, 2)), ((0, 0), 0, (4, 0))]
        paths, _, _, _ = algo.best_of_k_v3(g, agents, K=3, seed=1)
        self.assertIsNotNone(paths)
        # Block edge (1,2)-(2,2) at step 1
        new_paths, g_new = algo.replan_blocked_edge(g, agents, paths, ((1, 2), (2, 2)), block_step=1)
        self.assertIsNotNone(new_paths)
        ok, msg = rz.validate_fleet_paths(new_paths)
        self.assertTrue(ok, msg)
        # Ensure blocked edge is not traversed after block_step
        for p in new_paths.values():
            for (v, _, t, _), (w, _, _, _) in zip(p, p[1:]):
                if t >= 1:
                    self.assertNotEqual({v, w}, {(1, 2), (2, 2)})

    def test_21_benchmark_parser_4conn_reference(self):
        map_path = os.path.join(os.path.dirname(__file__), "..", "data", "raw", "movingai", "empty-16-16.map")
        scen_path = os.path.join(os.path.dirname(__file__), "..", "data", "raw", "movingai", "scen-random", "empty-16-16-random-1.scen")
        if os.path.exists(map_path) and os.path.exists(scen_path):
            w, h, g = bm.parse_map(map_path)
            self.assertEqual((w, h), (16, 16))
            sc = bm.parse_scen(scen_path)
            start, goal, _ = sc[0]
            ht = algo.cost_to_go_v3(g, goal, "dist")
            p = algo.plan_v3(g, start, 0, goal, rz.Reservations(), ht, "dist")
            self.assertIsNotNone(p)
            edges = sum(1 for (v, *_), (w2, *_) in zip(p, p[1:]) if v != w2)
            manhattan = abs(start[0] - goal[0]) + abs(start[1] - goal[1])
            self.assertEqual(edges, manhattan)

    def test_22_metric_aggregation_and_time_identity(self):
        p = [
            ((0, 0), 0, 0, None),
            ((1, 0), 0, 2, 0.5),
            ((1, 0), 0, 3, None),
            ((1, 1), 1, 8, 0.5),
        ]
        m = ev.evaluate_path(p)
        self.assertEqual(m["steps"], 8)
        self.assertAlmostEqual(m["t_elapsed"], 8.0, places=9)
        self.assertAlmostEqual(m["t_move_cont"] + m["t_wait"] + m["t_quant"], m["t_elapsed"], places=9)
        fl = ev.evaluate_fleet({0: p})
        self.assertAlmostEqual(fl["makespan_s"], 8.0, places=9)
        self.assertAlmostEqual(fl["sum_completion_s"], 8.0, places=9)


if __name__ == "__main__":
    unittest.main()
