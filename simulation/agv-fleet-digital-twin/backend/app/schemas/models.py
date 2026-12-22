"""Pydantic schemas for AGV Fleet Digital Twin FastAPI backend."""
from typing import Any, Dict, List, Optional, Tuple
from pydantic import BaseModel, Field, model_validator

Coord = Tuple[int, int]


class SimulationCreateRequest(BaseModel):
    scenario_id: str = Field(..., min_length=1, max_length=64)
    seed: Optional[int] = Field(default=None, ge=0, le=1000000)
    k_orders: Optional[int] = Field(default=None, ge=1, le=25)
    strategy: Optional[str] = Field(default=None, pattern="^(random|shortest_first|longest_first|most_constrained|mixed)$")
    enable_repair: Optional[bool] = None
    w_t: float = Field(default=0.5, ge=0.0, le=1.0)
    w_e: float = Field(default=0.5, ge=0.0, le=1.0)
    speeds: Optional[List[float]] = Field(default=None, min_length=1, max_length=5)
    headway_steps: int = Field(default=0, ge=0, le=5)
    start_reserve_steps: int = Field(default=0, ge=0, le=10)
    trigger_blockage: Optional[bool] = None

    @model_validator(mode="after")
    def check_weights(self) -> "SimulationCreateRequest":
        if abs((self.w_t + self.w_e) - 1.0) > 1e-5:
            raise ValueError("w_t + w_e must equal 1.0")
        if self.speeds is not None:
            if any(s <= 0.05 or s > 5.0 for s in self.speeds):
                raise ValueError("All speeds must be in (0.05, 5.0] m/s")
        return self


class EdgeBlockRequest(BaseModel):
    u: Coord
    v: Coord
    block_step: int = Field(default=1, ge=0, le=500)


class SegmentData(BaseModel):
    segment_id: str
    agv_id: int
    start_vertex: Coord
    end_vertex: Coord
    segment_type: str  # "straight" | "turn" | "wait" | "repaired" | "replanned"
    distance_m: float
    speed_mps: Optional[float]
    start_heading: int
    end_heading: int
    start_step: int
    end_step: int
    turn_angle_rad: float
    movement_time_s: float
    turning_time_s: float
    stop_penalty_s: float
    waiting_duration_s: float
    quantisation_slack_s: float
    movement_energy_J: float
    turn_energy_J: float
    idle_energy_J: float
    segment_total_time_s: float
    segment_total_energy_J: float
    cumulative_time_s: float
    cumulative_energy_J: float


class AGVRouteData(BaseModel):
    agv_id: int
    start: Coord
    goal: Coord
    initial_heading: int
    solved: bool
    waypoints: List[Dict[str, Any]]
    segments: List[SegmentData]
    total_distance_m: float
    movement_time_s: float
    turning_time_s: float
    waiting_time_s: float
    quantisation_slack_s: float
    elapsed_time_s: float
    movement_energy_J: float
    turn_energy_J: float
    idle_energy_J: float
    total_energy_J: float
    turns: int
    waits: int
    steps: int
    j_norm: float
    lb_cost: float


class CandidateOrderRecord(BaseModel):
    order_index: int
    order: List[int]
    feasible: bool
    j_search: Optional[float]
    j_norm: Optional[float]
    gap_pct: Optional[float]
    selected: bool


class SimulationEvent(BaseModel):
    seq: int
    step: int
    event_type: str
    agv_id: Optional[int] = None
    message: str
    data: Dict[str, Any] = Field(default_factory=dict)
