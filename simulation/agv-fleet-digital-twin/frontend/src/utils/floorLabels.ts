import { AGVRouteData, AnnotationMode, Coord, SegmentData } from "../types/simulation";

export const AGV_COLORS = [
  "#38bdf8", // sky
  "#fb923c", // orange
  "#34d399", // emerald
  "#f472b6", // pink
  "#a78bfa", // violet
  "#facc15", // yellow
  "#2dd4bf", // teal
  "#f87171", // red
  "#60a5fa", // blue
  "#c084fc", // purple
];

export function agvColor(id: number): string {
  return AGV_COLORS[id % AGV_COLORS.length];
}

export interface FloorLabel {
  id: string;
  agvId: number;
  color: string;
  line1: string;
  line2: string;
  anchorX: number;
  anchorY: number;
  x: number;
  y: number;
  w: number;
  h: number;
  kind: "segment" | "turn" | "wait" | "total" | "blocked";
}

export interface AgvPose {
  agvId: number;
  x: number;
  y: number;
  headingRad: number;
  waiting: boolean;
  arrived: boolean;
}

const HEADING_RAD: Record<number, number> = {
  0: 0,               // East (+x)
  1: Math.PI / 2,     // North (+y)
  2: Math.PI,         // West (-x)
  3: -Math.PI / 2,    // South (-y)
};

export function getAgvPoseAtStep(route: AGVRouteData, tStep: number): AgvPose {
  const wps = route.waypoints;
  if (!wps.length) {
    return { agvId: route.agv_id, x: route.start[0], y: route.start[1], headingRad: HEADING_RAD[route.initial_heading] ?? 0, waiting: false, arrived: false };
  }
  const last = wps[wps.length - 1];
  if (tStep >= last.step) {
    return { agvId: route.agv_id, x: last.x, y: last.y, headingRad: HEADING_RAD[last.heading] ?? 0, waiting: false, arrived: true };
  }
  if (tStep <= wps[0].step) {
    return { agvId: route.agv_id, x: wps[0].x, y: wps[0].y, headingRad: HEADING_RAD[wps[0].heading] ?? 0, waiting: false, arrived: false };
  }
  for (let i = 0; i < wps.length - 1; i++) {
    const a = wps[i];
    const b = wps[i + 1];
    if (tStep >= a.step && tStep <= b.step) {
      const frac = b.step > a.step ? (tStep - a.step) / (b.step - a.step) : 0;
      const isWait = a.x === b.x && a.y === b.y;
      return {
        agvId: route.agv_id,
        x: a.x + (b.x - a.x) * frac,
        y: a.y + (b.y - a.y) * frac,
        headingRad: HEADING_RAD[b.heading] ?? 0,
        waiting: isWait,
        arrived: false,
      };
    }
  }
  return { agvId: route.agv_id, x: last.x, y: last.y, headingRad: HEADING_RAD[last.heading] ?? 0, waiting: false, arrived: true };
}

function overlaps(a: { x: number; y: number; w: number; h: number }, b: { x: number; y: number; w: number; h: number }): boolean {
  return Math.abs(a.x - b.x) < (a.w + b.w) * 0.52 && Math.abs(a.y - b.y) < (a.h + b.h) * 0.55;
}

export function buildFloorAnnotations(
  routes: AGVRouteData[],
  blockedEdges: { u: Coord; v: Coord; block_step: number }[],
  blockedCells: Coord[],
  mode: AnnotationMode,
  selectedAgv: number | null
): FloorLabel[] {
  if (mode === "clean") return [];

  const raw: FloorLabel[] = [];
  const labelW = 0.88;
  const labelH = 0.36;

  // Blocked edge markers
  blockedEdges.forEach((be, idx) => {
    const mx = (be.u[0] + be.v[0]) / 2;
    const my = (be.u[1] + be.v[1]) / 2;
    raw.push({
      id: `blk_${idx}`,
      agvId: -1,
      color: "#ef4444",
      line1: "BLOCKED",
      line2: `STEP ${be.block_step}`,
      anchorX: mx,
      anchorY: my,
      x: mx,
      y: my,
      w: 0.78,
      h: 0.34,
      kind: "blocked",
    });
  });

  // In dense fleets (> 3 AGVs), show floor labels only for the selected AGV (default AGV-0) to prevent overlap
  const effectiveAgv = selectedAgv !== null ? selectedAgv : (routes.length > 3 ? 0 : null);
  const activeRoutes = effectiveAgv !== null ? routes.filter((r) => r.agv_id === effectiveAgv) : routes;

  for (const r of activeRoutes) {
    const col = agvColor(r.agv_id);
    if (mode === "summary") {
      // Route total near goal
      raw.push({
        id: `tot_${r.agv_id}`,
        agvId: r.agv_id,
        color: col,
        line1: `AGV-${r.agv_id} TIME: ${r.elapsed_time_s.toFixed(1)} s`,
        line2: `ENERGY: ${r.total_energy_J.toFixed(1)} J`,
        anchorX: r.goal[0],
        anchorY: r.goal[1],
        x: r.goal[0] + 0.15,
        y: r.goal[1] + 0.38,
        w: 1.05,
        h: labelH,
        kind: "total",
      });
      // Important turn annotations (at most 2 per AGV in summary mode)
      let turnCount = 0;
      for (const seg of r.segments) {
        if (seg.segment_type === "turn" && turnCount < 2) {
          turnCount++;
          raw.push({
            id: seg.segment_id,
            agvId: r.agv_id,
            color: col,
            line1: `TIME: ${seg.segment_total_time_s.toFixed(1)} s`,
            line2: `ENERGY: ${seg.segment_total_energy_J.toFixed(1)} J`,
            anchorX: seg.start_vertex[0],
            anchorY: seg.start_vertex[1],
            x: seg.start_vertex[0],
            y: seg.start_vertex[1] - 0.34,
            w: labelW,
            h: labelH,
            kind: "turn",
          });
        }
      }
    } else {
      // Detailed mode: every segment cost
      for (const seg of r.segments) {
        const ax = (seg.start_vertex[0] + seg.end_vertex[0]) / 2;
        const ay = (seg.start_vertex[1] + seg.end_vertex[1]) / 2;
        const prefix = seg.segment_type === "wait" ? "WAIT " : seg.segment_type === "turn" ? "TURN " : "";
        raw.push({
          id: seg.segment_id,
          agvId: r.agv_id,
          color: col,
          line1: `${prefix}TIME: ${seg.segment_total_time_s.toFixed(1)} s`,
          line2: `ENERGY: ${seg.segment_total_energy_J.toFixed(1)} J`,
          anchorX: ax,
          anchorY: ay,
          x: ax,
          y: ay + (seg.segment_type === "wait" ? -0.32 : 0.24),
          w: labelW,
          h: labelH,
          kind: seg.segment_type === "wait" ? "wait" : seg.segment_type === "turn" ? "turn" : "segment",
        });
      }
    }
  }

  // Collision-aware floor-plane nudging
  const placed: FloorLabel[] = [];
  const obstacles = blockedCells.map((c) => ({ x: c[0], y: c[1], w: 0.72, h: 0.72 }));
  const offsets: [number, number][] = [
    [0, 0], [0, 0.35], [0, -0.35], [0.55, 0], [-0.55, 0],
    [0.55, 0.38], [-0.55, 0.38], [0.55, -0.38], [-0.55, -0.38],
    [0, 0.72], [0, -0.72], [0.95, 0], [-0.95, 0],
  ];

  for (const lbl of raw) {
    let bestX = lbl.x;
    let bestY = lbl.y;
    for (const [dx, dy] of offsets) {
      const cand = { x: lbl.x + dx, y: lbl.y + dy, w: lbl.w, h: lbl.h };
      const hitsLabel = placed.some((p) => overlaps(cand, p));
      const hitsObs = obstacles.some((o) => overlaps(cand, o));
      if (!hitsLabel && !hitsObs) {
        bestX = cand.x;
        bestY = cand.y;
        break;
      }
    }
    placed.push({ ...lbl, x: bestX, y: bestY });
  }

  return placed;
}
