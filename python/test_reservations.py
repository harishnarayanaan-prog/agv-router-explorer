"""Unit tests for reservations.py (Tests 11-16 + removal and pressure)."""
import os
import sys
import unittest

sys.path.insert(0, os.path.dirname(__file__))
import reservations as rz


class TestReservations(unittest.TestCase):
    def test_11_vertex_conflict(self):
        res = rz.Reservations()
        p1 = [((0, 0), 0, 0, None), ((1, 0), 0, 2, 0.5)]
        res.add(p1)
        self.assertFalse(res.vfree((0, 0), 0))
        self.assertFalse(res.vfree((0, 0), 1))
        self.assertTrue(res.vfree((0, 0), 2))

    def test_12_opposite_direction_edge_swap(self):
        res = rz.Reservations()
        p1 = [((0, 0), 0, 0, None), ((1, 0), 0, 2, 0.5)]
        res.add(p1)
        self.assertFalse(res.efree((1, 0), (0, 0), 0, 2))
        self.assertTrue(res.efree((1, 0), (0, 0), 2, 2))

    def test_13_multi_slot_edge_overlap(self):
        res = rz.Reservations()
        p1 = [((0, 0), 0, 0, None), ((1, 0), 0, 4, 0.3)]
        res.add(p1)
        self.assertFalse(res.efree((0, 0), (1, 0), 2, 2))
        self.assertTrue(res.efree((0, 0), (1, 0), 4, 2))

    def test_14_headway_constraints(self):
        res = rz.Reservations(headway_steps=2)
        p1 = [((0, 0), 0, 0, None), ((1, 0), 0, 2, 0.5)]
        res.add(p1)
        # Edge blocked during [0, 2 + 2) = [0, 4)
        self.assertFalse(res.efree((0, 0), (1, 0), 2, 1))
        self.assertFalse(res.efree((0, 0), (1, 0), 3, 1))
        self.assertTrue(res.efree((0, 0), (1, 0), 4, 1))

    def test_15_goal_parking(self):
        res = rz.Reservations()
        p1 = [((0, 0), 0, 0, None), ((1, 0), 0, 2, 0.5)]
        res.add(p1)
        self.assertFalse(res.vfree((1, 0), 2))
        self.assertFalse(res.vfree((1, 0), 10))
        self.assertFalse(res.parkable((1, 0), 5))
        # Vertex (0, 0) was visited up to t=1, so cannot park at t<=1
        self.assertFalse(res.parkable((0, 0), 1))
        self.assertTrue(res.parkable((0, 0), 2))

    def test_16_start_cell_reservation_and_remove(self):
        res = rz.Reservations()
        res.add_start_locks([(2, 2)], duration_steps=6)
        self.assertFalse(res.vfree((2, 2), 0))
        self.assertFalse(res.vfree((2, 2), 5))
        self.assertTrue(res.vfree((2, 2), 6))

        p = [((0, 0), 0, 0, None), ((1, 0), 0, 2, 0.5)]
        res.add(p)
        res.remove(p)
        self.assertTrue(res.vfree((0, 0), 0))
        self.assertTrue(res.efree((0, 0), (1, 0), 0, 2))
        self.assertTrue(res.parkable((1, 0), 0))

    def test_pressure_bounded(self):
        res = rz.Reservations()
        p = [((0, 0), 0, 0, None), ((0, 0), 0, 5, None)]
        res.add(p)
        pr = res.reservation_pressure((0, 0), (1, 0), 2, window=5)
        self.assertGreaterEqual(pr, 0.0)
        self.assertLessEqual(pr, 1.0)


if __name__ == "__main__":
    unittest.main()
