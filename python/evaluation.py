"""Unified, dimensionally consistent objective and fleet evaluation module."""
from dataclasses import dataclass
from typing import Callable, Dict, List, Optional, Tuple

from energy_model import EnergyParams, idle_energy, move_energy, move_kinematics

Coord = Tuple[int, int]
PathStep = Tuple[Coord, int, int, Optional[float]]


@dataclass(frozen=True)
class ObjectiveConfig:
    """Dimensionless normalised time-energy objective configuration.

    J_norm = W_t * (T / T_ref) + W_E * (E / E_ref)
    When congestion pressure is enabled (kappa > 0), the search/evaluation
    multiplies the time term by (1 + kappa * pressure**p_exp) >= 1.
    """
    W_t: float = 0.5
    W_E: float = 0.5
    T_ref: float = 2.0        # Reference time (s), e.g. 1 edge at vmax=0.5 m/s
    E_ref: float = 5.0        # Reference energy (J), e.g. 1 edge at vmax=0.5 m/s
    kappa: float = 0.0        # Experimental reservation-pressure multiplier
    p_exp: float = 2.0
    window: int = 5
    dist_wait_penalty: float = 0.01  # Explicit tie-breaker for B1 distance-first mode

    def validate(self) -> None:
        if self.W_t < 0 or self.W_E < 0:
            raise ValueError("Weights W_t and W_E must be non-negative.")
        if abs((self.W_t + self.W_E) - 1.0) > 1e-6:
            raise ValueError("W_t + W_E must equal 1.0 for normalised objective.")
        if self.T_ref <= 0 or self.E_ref <= 0:
            raise ValueError("T_ref and E_ref must be positive.")
        if self.kappa < 0 or self.p_exp < 0 or self.window < 1:
            raise ValueError("kappa, p_exp >= 0 and window >= 1 required.")


def action_move_cost(
    h0: int,
    h1: int,
    v: float,
    mode: str,
    obj: ObjectiveConfig = ObjectiveConfig(),
    ep: EnergyParams = EnergyParams(),
    pressure: float = 0.0,
) -> float:
    """Single-move cost used identically by A* search, Best-of-K, repair, and evaluator."""
    kin = move_kinematics(h0, h1, v, ep)
    if mode == "dist":
        return ep.d
    if mode == "turn":
        return obj.W_t * (kin["t_cont"] / obj.T_ref) if obj.W_t > 0 else (kin["t_cont"] / obj.T_ref)
    if mode == "full":
        en = move_energy(h0, h1, v, ep, t_quant=kin["t_quant"])
        mult = 1.0 + obj.kappa * (max(0.0, pressure) ** obj.p_exp)
        return obj.W_t * (kin["t_cont"] / obj.T_ref) * mult + obj.W_E * (en["e_total"] / obj.E_ref)
    raise ValueError(f"Unknown mode: {mode}")


def action_wait_cost(
    mode: str,
    obj: ObjectiveConfig = ObjectiveConfig(),
    ep: EnergyParams = EnergyParams(),
) -> float:
    """Single-step wait cost used identically by A* search, Best-of-K, repair, and evaluator."""
    if mode == "dist":
        return obj.dist_wait_penalty
    if mode == "turn":
        return obj.W_t * (ep.dt / obj.T_ref) if obj.W_t > 0 else (ep.dt / obj.T_ref)
    if mode == "full":
        e_w = idle_energy(ep.dt, ep)
        return obj.W_t * (ep.dt / obj.T_ref) + obj.W_E * (e_w / obj.E_ref)
    raise ValueError(f"Unknown mode: {mode}")


def static_lower_bound_move_cost(
    h0: int,
    h1: int,
    mode: str,
    obj: ObjectiveConfig = ObjectiveConfig(),
    ep: EnergyParams = EnergyParams(),
) -> float:
    """Minimum feasible static move cost over allowed speeds (pressure=0, valid LB)."""
    speeds = ep.speeds if mode == "full" else (ep.vmax,)
    return min(action_move_cost(h0, h1, v, mode, obj, ep, pressure=0.0) for v in speeds)


def evaluate_path(
    path: List[PathStep],
    mode: str = "full",
    obj: ObjectiveConfig = ObjectiveConfig(),
    ep: EnergyParams = EnergyParams(),
    pressure_fn: Optional[Callable[[Coord, Coord, int], float]] = None,
) -> Dict[str, float]:
    """Evaluate a single AGV path with full time, energy, and objective decomposition."""
    t_drive = t_rot = t_stop = t_move_cont = t_quant = t_wait = 0.0
    e_straight = e_rot = e_stop = e_idle_wait = e_idle_quant = 0.0
    turns = waits = 0
    j_search = 0.0

    for (v, h, t, _), (w, h2, t2, sp) in zip(path, path[1:]):
        if v == w:
            step_wait = (t2 - t) * ep.dt
            t_wait += step_wait
            e_idle_wait += idle_energy(step_wait, ep)
            waits += (t2 - t)
            j_search += (t2 - t) * action_wait_cost(mode, obj, ep)
        else:
            vel = sp if sp is not None else ep.vmax
            kin = move_kinematics(h, h2, vel, ep)
            en = move_energy(h, h2, vel, ep, t_quant=kin["t_quant"])
            t_drive += kin["t_drive"]
            t_rot += kin["t_rot"]
            t_stop += kin["t_stop"]
            t_move_cont += kin["t_cont"]
            t_quant += kin["t_quant"]
            e_straight += en["e_straight"]
            e_rot += en["e_rot"]
            e_stop += en["e_stop"]
            e_idle_quant += en["e_quant_idle"]
            turns += int(kin["turned"])
            pr = pressure_fn(v, w, t) if (pressure_fn is not None and mode == "full" and obj.kappa > 0) else 0.0
            j_search += action_move_cost(h, h2, vel, mode, obj, ep, pressure=pr)

    steps = path[-1][2] - path[0][2]
    t_elapsed = steps * ep.dt
    e_total = e_straight + e_rot + e_stop + e_idle_wait + e_idle_quant
    t_total_phys = t_move_cont + t_wait
    j_norm = obj.W_t * (t_total_phys / obj.T_ref) + obj.W_E * (e_total / obj.E_ref)

    return {
        "steps": steps,
        "t_drive": t_drive,
        "t_rot": t_rot,
        "t_stop": t_stop,
        "t_move_cont": t_move_cont,
        "t_quant": t_quant,
        "t_wait": t_wait,
        "t_total_phys": t_total_phys,
        "t_elapsed": t_elapsed,
        "e_straight": e_straight,
        "e_rot": e_rot,
        "e_stop": e_stop,
        "e_idle_wait": e_idle_wait,
        "e_idle_quant": e_idle_quant,
        "energy_J": e_total,
        "turns": turns,
        "waits": waits,
        "J_norm": j_norm,
        "J_search": j_search,
    }


def evaluate_fleet(
    paths: Dict[int, List[PathStep]],
    mode: str = "full",
    obj: ObjectiveConfig = ObjectiveConfig(),
    ep: EnergyParams = EnergyParams(),
    pressure_fn: Optional[Callable[[Coord, Coord, int], float]] = None,
) -> Dict[str, float]:
    """Aggregate per-AGV metrics into fleet-level metrics with explicit completion times."""
    per_agent = [evaluate_path(p, mode=mode, obj=obj, ep=ep, pressure_fn=pressure_fn) for p in paths.values()]
    return {
        "num_agents": len(per_agent),
        "soc_steps": sum(m["steps"] for m in per_agent),
        "makespan_steps": max(m["steps"] for m in per_agent) if per_agent else 0,
        "makespan_s": max(m["t_elapsed"] for m in per_agent) if per_agent else 0.0,
        "sum_completion_s": sum(m["t_elapsed"] for m in per_agent),
        "t_move_cont_s": sum(m["t_move_cont"] for m in per_agent),
        "t_rot_s": sum(m["t_rot"] for m in per_agent),
        "t_stop_s": sum(m["t_stop"] for m in per_agent),
        "t_wait_s": sum(m["t_wait"] for m in per_agent),
        "t_quant_s": sum(m["t_quant"] for m in per_agent),
        "energy_J": sum(m["energy_J"] for m in per_agent),
        "e_idle_wait_J": sum(m["e_idle_wait"] for m in per_agent),
        "e_idle_quant_J": sum(m["e_idle_quant"] for m in per_agent),
        "turns": sum(m["turns"] for m in per_agent),
        "waits": sum(m["waits"] for m in per_agent),
        "J_norm": sum(m["J_norm"] for m in per_agent),
        "J_search": sum(m["J_search"] for m in per_agent),
    }
