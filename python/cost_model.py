"""Transparent, configurable operating-cost model (INR, [ASSUMED] illustrative tariffs)."""
from dataclasses import dataclass
from typing import Dict, Optional

JOULES_PER_KWH = 3_600_000.0


@dataclass(frozen=True)
class CostParams:
    """Operating cost parameters. All defaults are [ASSUMED] illustrative values."""
    tariff_INR_per_kWh: float = 8.0          # [ASSUMED] electricity tariff
    operating_cost_INR_per_hour: float = 120.0  # [ASSUMED] robot operating/time cost
    battery_wear_INR_per_kWh: float = 0.0    # [ASSUMED] optional battery throughput proxy
    congestion_delay_INR_per_hour: float = 0.0  # [ASSUMED] optional delay penalty
    deadline_penalty_INR: float = 0.0        # [ASSUMED] optional missed-deadline penalty

    def validate(self) -> None:
        for val in (
            self.tariff_INR_per_kWh,
            self.operating_cost_INR_per_hour,
            self.battery_wear_INR_per_kWh,
            self.congestion_delay_INR_per_hour,
            self.deadline_penalty_INR,
        ):
            if val < 0:
                raise ValueError("Cost parameters must be non-negative.")


def joules_to_kwh(energy_j: float) -> float:
    """Convert physical energy in joules (J) to electrical energy in kWh."""
    if energy_j < 0:
        raise ValueError("energy_j must be non-negative.")
    return energy_j / JOULES_PER_KWH


def estimate_operating_cost(
    energy_j: float,
    t_elapsed_s: float,
    t_wait_s: float = 0.0,
    deadline_s: Optional[float] = None,
    params: CostParams = CostParams(),
) -> Dict[str, float]:
    """Compute separated physical energy, kWh, and INR cost components."""
    params.validate()
    e_kwh = joules_to_kwh(energy_j)
    c_elec = e_kwh * params.tariff_INR_per_kWh
    c_batt = e_kwh * params.battery_wear_INR_per_kWh
    c_time = (t_elapsed_s / 3600.0) * params.operating_cost_INR_per_hour
    c_delay = (t_wait_s / 3600.0) * params.congestion_delay_INR_per_hour
    c_dead = params.deadline_penalty_INR if (deadline_s is not None and t_elapsed_s > deadline_s) else 0.0
    total = c_elec + c_batt + c_time + c_delay + c_dead
    return {
        "energy_J": energy_j,
        "energy_kWh": e_kwh,
        "electricity_cost_INR": c_elec,
        "battery_degradation_INR": c_batt,
        "operating_time_cost_INR": c_time,
        "congestion_delay_cost_INR": c_delay,
        "deadline_penalty_INR": c_dead,
        "total_estimated_cost_INR": total,
    }
