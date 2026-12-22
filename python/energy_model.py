"""Modular, dimensionally explicit AGV kinematics and energy model."""
from dataclasses import dataclass, field
import math
from typing import Dict, List, Tuple


@dataclass(frozen=True)
class EnergyParams:
    """Physical parameters for discrete-grid AGV movement and idle energy.

    All default values are [ASSUMED] toy parameters for simulation only.
    """
    d: float = 1.0                        # Edge length (m) [ASSUMED]
    speeds: Tuple[float, ...] = (0.3, 0.5, 0.7)  # Allowed speeds (m/s) [ASSUMED]
    vmax: float = 0.5                     # Fixed nominal speed for B1/B2 (m/s) [ASSUMED]
    omega: float = 1.0                    # Angular rotation rate (rad/s) [ASSUMED]
    t_stop: float = 0.6                   # Stop/restart delay per turn (s) [ASSUMED]
    dt: float = 1.0                       # Discrete scheduling slot duration (s) [ASSUMED]
    a0: float = 3.0                       # Base rolling energy per metre (J/m) [ASSUMED]
    a2: float = 8.0                       # Speed-squared drag coeff (J*s^2/m^3) [ASSUMED]
    beta: float = 1.2                     # Rotation energy per radian (J/rad) [ASSUMED]
    gamma: float = 0.9                    # Fixed stop-start energy per turn (J) [ASSUMED]
    p_idle: float = 0.3                   # Idle power while waiting (W = J/s) [ASSUMED]
    include_quant_idle: bool = True       # Charge idle energy during ceil(T/dt)*dt - T slack
    # Optional extensions (inactive unless explicitly enabled with positive coeffs)
    accel_energy_per_turn: float = 0.0    # Optional extra acceleration energy (J) [ASSUMED]
    payload_kg: float = 0.0               # Optional payload mass (kg)
    payload_j_per_kg_m: float = 0.0       # Optional payload energy coeff (J/(kg*m))

    def validate(self) -> None:
        if self.d <= 0 or self.dt <= 0 or self.omega <= 0 or self.vmax <= 0:
            raise ValueError("d, dt, omega, vmax must be positive.")
        if not self.speeds or any(v <= 0 for v in self.speeds):
            raise ValueError("All speeds must be positive.")
        if any(x < 0 for x in (self.t_stop, self.a0, self.a2, self.beta, self.gamma, self.p_idle)):
            raise ValueError("Physical energy/delay parameters must be non-negative.")


PARAMETER_DOCS: List[Dict[str, str]] = [
    {"symbol": "d", "unit": "m", "meaning": "Grid edge length", "default": "1.0", "status": "[ASSUMED]"},
    {"symbol": "Q", "unit": "m/s", "meaning": "Discrete forward speed levels", "default": "{0.3, 0.5, 0.7}", "status": "[ASSUMED]"},
    {"symbol": "omega", "unit": "rad/s", "meaning": "In-place rotation rate", "default": "1.0", "status": "[ASSUMED]"},
    {"symbol": "t_stop", "unit": "s", "meaning": "Stop-and-restart delay per turn", "default": "0.6", "status": "[ASSUMED]"},
    {"symbol": "dt", "unit": "s", "meaning": "Discrete reservation slot duration", "default": "1.0", "status": "[ASSUMED]"},
    {"symbol": "a0", "unit": "J/m", "meaning": "Base rolling energy per metre", "default": "3.0", "status": "[ASSUMED]"},
    {"symbol": "a2", "unit": "J*s^2/m^3", "meaning": "Speed-squared energy coefficient", "default": "8.0", "status": "[ASSUMED]"},
    {"symbol": "beta", "unit": "J/rad", "meaning": "Rotational energy per radian", "default": "1.2", "status": "[ASSUMED]"},
    {"symbol": "gamma", "unit": "J", "meaning": "Fixed stop-start energy per turn", "default": "0.9", "status": "[ASSUMED]"},
    {"symbol": "P_idle", "unit": "W (J/s)", "meaning": "Idle power during wait or quantisation slack", "default": "0.3", "status": "[ASSUMED]"},
]


def turn_angle(h0: int, h1: int) -> float:
    """Return absolute turn angle in radians for 4-connected headings {0,1,2,3}."""
    return {0: 0.0, 1: math.pi / 2.0, 2: math.pi, 3: math.pi / 2.0}[(h1 - h0) % 4]


def move_kinematics(h0: int, h1: int, v: float, params: EnergyParams = EnergyParams()) -> Dict[str, float]:
    """Compute continuous time components, discrete slots, and quantisation slack (s)."""
    if v <= 0:
        raise ValueError("Speed v must be positive.")
    th = turn_angle(h0, h1)
    turned = 1.0 if th > 0.0 else 0.0
    t_drive = params.d / v
    t_rot = th / params.omega
    t_stop = params.t_stop * turned
    t_cont = t_drive + t_rot + t_stop
    dur_steps = max(1, math.ceil(t_cont / params.dt))
    t_disc = dur_steps * params.dt
    t_quant = max(0.0, t_disc - t_cont)
    return {
        "theta_rad": th,
        "turned": turned,
        "t_drive": t_drive,
        "t_rot": t_rot,
        "t_stop": t_stop,
        "t_cont": t_cont,
        "dur_steps": dur_steps,
        "t_disc": t_disc,
        "t_quant": t_quant,
    }


def move_energy(h0: int, h1: int, v: float, params: EnergyParams = EnergyParams(), t_quant: float = 0.0) -> Dict[str, float]:
    """Compute decomposed movement energy (J) and optional quantisation idle energy (J)."""
    th = turn_angle(h0, h1)
    turned = 1.0 if th > 0.0 else 0.0
    e_straight = (params.a0 + params.a2 * v * v + params.payload_kg * params.payload_j_per_kg_m) * params.d
    e_rot = params.beta * th
    e_stop = (params.gamma + params.accel_energy_per_turn) * turned
    e_quant_idle = params.p_idle * t_quant if params.include_quant_idle else 0.0
    e_total = e_straight + e_rot + e_stop + e_quant_idle
    return {
        "e_straight": e_straight,
        "e_rot": e_rot,
        "e_stop": e_stop,
        "e_quant_idle": e_quant_idle,
        "e_total": e_total,
    }


def idle_energy(t_wait: float, params: EnergyParams = EnergyParams()) -> float:
    """Compute idle energy (J) for waiting duration t_wait (s)."""
    if t_wait < 0:
        raise ValueError("t_wait must be non-negative.")
    return params.p_idle * t_wait


def sensitivity_presets() -> Dict[str, EnergyParams]:
    """Return low, nominal, and high [ASSUMED] energy parameter scenarios."""
    return {
        "low": EnergyParams(a0=1.5, a2=4.0, beta=0.6, gamma=0.45, p_idle=0.15),
        "nominal": EnergyParams(),
        "high": EnergyParams(a0=6.0, a2=16.0, beta=2.4, gamma=1.8, p_idle=0.60),
    }
