"""Discrete space-time reservation table with headway, start-cell protection, and validation.

Note: This is a discrete point-agent reservation model. It guarantees conflict-free
trajectories with respect to the implemented discrete constraints, NOT physical
robot-footprint or industrial safety certification.
"""
from typing import Dict, Iterable, List, Optional, Tuple

Coord = Tuple[int, int]
PathStep = Tuple[Coord, int, int, Optional[float]]  # (vertex, heading, step, speed)


class Reservations:
    """Tracks vertex, undirected-edge, headway, and goal-parking reservations."""

    def __init__(self, headway_steps: int = 0) -> None:
        if headway_steps < 0:
            raise ValueError("headway_steps must be >= 0.")
        self.headway_steps = headway_steps
        self.v_counts: Dict[Tuple[Coord, int], int] = {}
        self.e_counts: Dict[Tuple[frozenset, int], int] = {}
        self.park: Dict[Coord, int] = {}
        self.last_visit: Dict[Coord, int] = {}
        self.start_locks: Dict[Tuple[Coord, int], int] = {}

    def clone(self) -> "Reservations":
        c = Reservations(headway_steps=self.headway_steps)
        c.v_counts = dict(self.v_counts)
        c.e_counts = dict(self.e_counts)
        c.park = dict(self.park)
        c.last_visit = dict(self.last_visit)
        c.start_locks = dict(self.start_locks)
        return c

    def vfree(self, v: Coord, t: int) -> bool:
        if (v, t) in self.v_counts or (v, t) in self.start_locks:
            return False
        if v in self.park and t >= self.park[v]:
            return False
        return True

    def efree(self, u: Coord, w: Coord, t: int, dur: int) -> bool:
        key = frozenset((u, w))
        for s in range(t, t + dur + self.headway_steps):
            if (key, s) in self.e_counts:
                return False
        return True

    def parkable(self, v: Coord, t: int) -> bool:
        if v in self.park:
            return False
        return t > self.last_visit.get(v, -1)

    def add_start_locks(self, starts: Iterable[Coord], duration_steps: int) -> None:
        for v in starts:
            for s in range(duration_steps):
                self.start_locks[(v, s)] = self.start_locks.get((v, s), 0) + 1

    def add(self, path: List[PathStep]) -> None:
        if not path:
            return
        for (v, _, t, _), (w, _, t2, _) in zip(path, path[1:]):
            for s in range(t, t2):
                self.v_counts[(v, s)] = self.v_counts.get((v, s), 0) + 1
                self.last_visit[v] = max(self.last_visit.get(v, -1), s)
                if v != w:
                    ek = frozenset((v, w))
                    self.e_counts[(ek, s)] = self.e_counts.get((ek, s), 0) + 1
            if self.headway_steps > 0 and v != w:
                for s in range(t2, t2 + self.headway_steps):
                    self.v_counts[(v, s)] = self.v_counts.get((v, s), 0) + 1
                    ek = frozenset((v, w))
                    self.e_counts[(ek, s)] = self.e_counts.get((ek, s), 0) + 1
        v_end, _, t_end, _ = path[-1]
        self.park[v_end] = t_end
        self.last_visit[v_end] = max(self.last_visit.get(v_end, -1), t_end)

    def remove(self, path: List[PathStep]) -> None:
        """Remove a previously added path without leaving stale reservations."""
        if not path:
            return
        for (v, _, t, _), (w, _, t2, _) in zip(path, path[1:]):
            for s in range(t, t2):
                self._dec(self.v_counts, (v, s))
                if v != w:
                    self._dec(self.e_counts, (frozenset((v, w)), s))
            if self.headway_steps > 0 and v != w:
                for s in range(t2, t2 + self.headway_steps):
                    self._dec(self.v_counts, (v, s))
                    self._dec(self.e_counts, (frozenset((v, w)), s))
        v_end = path[-1][0]
        self.park.pop(v_end, None)
        # Recompute last_visit for affected vertices conservatively
        affected = {step[0] for step in path}
        for av in affected:
            times = [s for (coord, s) in self.v_counts if coord == av]
            if av in self.park:
                times.append(self.park[av])
            if times:
                self.last_visit[av] = max(times)
            else:
                self.last_visit.pop(av, None)

    @staticmethod
    def _dec(counts: Dict, key) -> None:
        val = counts.get(key, 0)
        if val <= 1:
            counts.pop(key, None)
        else:
            counts[key] = val - 1

    def reservation_pressure(self, u: Coord, w: Coord, t: int, window: int = 5) -> float:
        """Predicted reservation pressure in [0.0, 1.0] around (u, w) at step t.

        Defined as reserved endpoint vertex-time slots in [t - window//2, t + window//2]
        divided by (2 * effective_window_len). Not a direct edge-occupancy measurement.
        """
        half = window // 2
        slots = list(range(t - half, t + half + 1))
        denom = 2.0 * len(slots)
        if denom <= 0:
            return 0.0
        cnt = sum(1 for s in slots for x in (u, w) if (x, s) in self.v_counts)
        return min(1.0, cnt / denom)


def validate_fleet_paths(paths: Dict[int, List[PathStep]], headway_steps: int = 0) -> Tuple[bool, str]:
    """Independently check all fleet paths for vertex, swap/edge, headway, and parking conflicts."""
    res = Reservations(headway_steps=headway_steps)
    for aid, path in sorted(paths.items()):
        if not path:
            return False, f"Agent {aid} has empty path."
        for (v, _, t, _), (w, _, t2, _) in zip(path, path[1:]):
            if t2 <= t:
                return False, f"Agent {aid} non-increasing step {t}->{t2}."
            for s in range(t, t2):
                if not res.vfree(v, s):
                    return False, f"Agent {aid} vertex/parking conflict at {v}, t={s}."
            if v != w:
                if not res.vfree(w, t2):
                    return False, f"Agent {aid} destination conflict at {w}, t={t2}."
                if not res.efree(v, w, t, t2 - t):
                    return False, f"Agent {aid} edge/swap conflict on {v}->{w}, t={t}..{t2}."
        v_end, _, t_end, _ = path[-1]
        if not res.parkable(v_end, t_end):
            return False, f"Agent {aid} goal parking conflict at {v_end}, t={t_end}."
        res.add(path)
    return True, "OK"
