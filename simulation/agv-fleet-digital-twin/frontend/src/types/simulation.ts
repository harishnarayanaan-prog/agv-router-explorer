export type Coord = [number, number];

export type AnnotationMode = "summary" | "detailed" | "clean";
export type ViewMode = "2d" | "3d";
export type CameraPreset = "iso" | "top" | "low";
export type ConnectionStatus = "connected" | "connecting" | "disconnected" | "unavailable";

export interface SegmentData {
  segment_id: string;
  agv_id: number;
  start_vertex: Coord;
  end_vertex: Coord;
  segment_type: "straight" | "turn" | "wait" | "repaired" | "replanned";
  distance_m: number;
  speed_mps: number | null;
  start_heading: number;
  end_heading: number;
  start_step: number;
  end_step: number;
  turn_angle_rad: number;
  movement_time_s: number;
  turning_time_s: number;
  stop_penalty_s: number;
  waiting_duration_s: number;
  quantisation_slack_s: number;
  movement_energy_J: number;
  turn_energy_J: number;
  idle_energy_J: number;
  segment_total_time_s: number;
  segment_total_energy_J: number;
  cumulative_time_s: number;
  cumulative_energy_J: number;
}

export interface WaypointData {
  x: number;
  y: number;
  heading: number;
  step: number;
  speed: number | null;
}

export interface AGVRouteData {
  agv_id: number;
  start: Coord;
  goal: Coord;
  initial_heading: number;
  solved: boolean;
  waypoints: WaypointData[];
  segments: SegmentData[];
  total_distance_m: number;
  movement_time_s: number;
  turning_time_s: number;
  waiting_time_s: number;
  quantisation_slack_s: number;
  elapsed_time_s: number;
  movement_energy_J: number;
  turn_energy_J: number;
  idle_energy_J: number;
  total_energy_J: number;
  turns: number;
  waits: number;
  steps: number;
  j_norm: number;
  lb_cost: number;
}

export interface CandidateOrderRecord {
  order_index: number;
  order: number[];
  feasible: boolean;
  j_search: number | null;
  j_norm: number | null;
  gap_pct: number | null;
  selected: boolean;
}

export interface SimulationEvent {
  seq: number;
  step: number;
  event_type: string;
  agv_id: number | null;
  message: string;
  data: Record<string, unknown>;
}

export interface SimulationMetrics {
  total_agvs: number;
  completed_tasks: number;
  failed_tasks: number;
  feasible: boolean;
  validation_message: string;
  total_distance_m: number;
  movement_time_s: number;
  turning_time_s: number;
  waiting_time_s: number;
  quantisation_slack_s: number;
  sum_completion_s: number;
  makespan_s: number;
  estimated_energy_J: number;
  normalized_objective: number | null;
  lower_bound_cost: number;
  certified_gap_pct: number | null;
  planning_runtime_s: number;
  reservation_conflicts_rejected: number;
  replans: number;
}

export interface ScenarioMeta {
  id: string;
  title: string;
  subtitle: string;
  width: number;
  height: number;
  default_k: number;
  default_strategy: string;
  default_repair: boolean;
  default_seed: number;
}

export interface SimulationResponse {
  simulation_id: string;
  status: string;
  scenario: {
    id: string;
    title: string;
    subtitle: string;
    width: number;
    height: number;
    blocked_cells: Coord[];
    notes: string;
  };
  config: {
    seed: number;
    k_orders: number;
    strategy: string;
    enable_repair: boolean;
    w_t: number;
    w_e: number;
    speeds: number[];
    headway_steps: number;
    start_reserve_steps: number;
    t_ref: number;
    e_ref: number;
  };
  routes: AGVRouteData[];
  candidates: CandidateOrderRecord[];
  blocked_edges: { u: Coord; v: Coord; block_step: number }[];
  baseline_comparison: {
    label: string;
    j_norm: number;
    energy_J: number;
    t_move_cont_s: number;
    turns: number;
    waypoints: WaypointData[];
  } | null;
  pre_repair_j_norm: number | null;
  pre_block_j_norm: number | null;
  metrics: SimulationMetrics;
  events: SimulationEvent[];
}
