import React, { useMemo, useRef, useState } from "react";
import { AGVRouteData, AnnotationMode, Coord } from "../types/simulation";
import { agvColor, buildFloorAnnotations, getAgvPoseAtStep } from "../utils/floorLabels";

interface Props {
  width: number;
  height: number;
  blockedCells: Coord[];
  blockedEdges: { u: Coord; v: Coord; block_step: number }[];
  routes: AGVRouteData[];
  playbackStep: number;
  annotationMode: AnnotationMode;
  showGrid: boolean;
  showRoutes: boolean;
  showReservations: boolean;
  selectedAgv: number | null;
  onSelectAgv: (id: number | null) => void;
  onToggleEdgeBlock: (u: Coord, v: Coord) => void;
}

const CELL = 74;
const PAD = 54;

export const Warehouse2D: React.FC<Props> = ({
  width,
  height,
  blockedCells,
  blockedEdges,
  routes,
  playbackStep,
  annotationMode,
  showGrid,
  showRoutes,
  showReservations,
  selectedAgv,
  onSelectAgv,
  onToggleEdgeBlock,
}) => {
  const [zoom, setZoom] = useState(1);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const dragRef = useRef<{ x: number; y: number } | null>(null);

  const svgW = width * CELL + PAD * 2;
  const svgH = height * CELL + PAD * 2;

  const toPx = (gx: number, gy: number): [number, number] => [
    PAD + gx * CELL + CELL * 0.5,
    PAD + (height - 1 - gy) * CELL + CELL * 0.5,
  ];

  const blockedSet = useMemo(() => new Set(blockedCells.map(([x, y]) => `${x},${y}`)), [blockedCells]);

  const labels = useMemo(
    () => buildFloorAnnotations(routes, blockedEdges, blockedCells, annotationMode, selectedAgv),
    [routes, blockedEdges, blockedCells, annotationMode, selectedAgv]
  );

  // Active reservations near current playbackStep
  const activeReservations = useMemo(() => {
    if (!showReservations) return [];
    const tInt = Math.floor(playbackStep);
    const items: { x: number; y: number; color: string }[] = [];
    for (const r of routes) {
      for (const seg of r.segments) {
        if (tInt >= seg.start_step && tInt <= seg.end_step) {
          items.push({ x: seg.end_vertex[0], y: seg.end_vertex[1], color: agvColor(r.agv_id) });
        }
      }
    }
    return items;
  }, [routes, playbackStep, showReservations]);

  // Clickable edges for dynamic blockage
  const clickableEdges = useMemo(() => {
    const out: { u: Coord; v: Coord }[] = [];
    for (let x = 0; x < width; x++) {
      for (let y = 0; y < height; y++) {
        if (blockedSet.has(`${x},${y}`)) continue;
        if (x + 1 < width && !blockedSet.has(`${x + 1},${y}`)) out.push({ u: [x, y], v: [x + 1, y] });
        if (y + 1 < height && !blockedSet.has(`${x},${y + 1}`)) out.push({ u: [x, y], v: [x, y + 1] });
      }
    }
    return out;
  }, [width, height, blockedSet]);

  return (
    <div style={{ position: "relative", width: "100%", height: "100%", background: "#0d1526" }}>
      <div style={{ position: "absolute", top: 8, right: 8, zIndex: 10, display: "flex", gap: 4 }}>
        <button className="twin-btn" onClick={() => setZoom((z) => Math.min(2.5, z + 0.2))}>+</button>
        <button className="twin-btn" onClick={() => setZoom((z) => Math.max(0.5, z - 0.2))}>-</button>
        <button className="twin-btn" onClick={() => { setZoom(1); setPan({ x: 0, y: 0 }); }}>Fit</button>
      </div>
      <svg
        viewBox={`0 0 ${svgW} ${svgH}`}
        style={{ width: "100%", height: "100%", cursor: dragRef.current ? "grabbing" : "grab" }}
        onWheel={(e) => {
          e.preventDefault();
          setZoom((z) => Math.min(2.5, Math.max(0.5, z - e.deltaY * 0.001)));
        }}
        onMouseDown={(e) => { dragRef.current = { x: e.clientX - pan.x, y: e.clientY - pan.y }; }}
        onMouseMove={(e) => {
          if (dragRef.current) setPan({ x: e.clientX - dragRef.current.x, y: e.clientY - dragRef.current.y });
        }}
        onMouseUp={() => { dragRef.current = null; }}
        onMouseLeave={() => { dragRef.current = null; }}
      >
        <g transform={`translate(${pan.x}, ${pan.y}) scale(${zoom})`}>
          {/* Floor Grid */}
          {Array.from({ length: width }).map((_, x) =>
            Array.from({ length: height }).map((__, y) => {
              const [cx, cy] = toPx(x, y);
              const isBlk = blockedSet.has(`${x},${y}`);
              return (
                <g key={`c_${x}_${y}`}>
                  <rect
                    x={cx - CELL * 0.48}
                    y={cy - CELL * 0.48}
                    width={CELL * 0.96}
                    height={CELL * 0.96}
                    rx={6}
                    fill={isBlk ? "#2b364d" : "#152036"}
                    stroke={showGrid ? "#263858" : "none"}
                    strokeWidth={1}
                  />
                  {isBlk && (
                    <text x={cx} y={cy + 4} textAnchor="middle" fontSize={10} fill="#94a3b8" fontWeight={700}>SHELF</text>
                  )}
                </g>
              );
            })
          )}

          {/* Clickable corridor edges for dynamic block/unblock */}
          {clickableEdges.map((e, i) => {
            const [x1, y1] = toPx(e.u[0], e.u[1]);
            const [x2, y2] = toPx(e.v[0], e.v[1]);
            const isBlocked = blockedEdges.some(
              (b) => (b.u[0] === e.u[0] && b.u[1] === e.u[1] && b.v[0] === e.v[0] && b.v[1] === e.v[1]) ||
                     (b.v[0] === e.u[0] && b.v[1] === e.u[1] && b.u[0] === e.v[0] && b.u[1] === e.v[1])
            );
            return (
              <line
                key={`e_${i}`}
                x1={x1} y1={y1} x2={x2} y2={y2}
                stroke={isBlocked ? "#ef4444" : "#223352"}
                strokeWidth={isBlocked ? 6 : 10}
                strokeOpacity={isBlocked ? 0.95 : 0.25}
                strokeDasharray={isBlocked ? "6,4" : undefined}
                style={{ cursor: "pointer" }}
                onClick={(ev) => { ev.stopPropagation(); onToggleEdgeBlock(e.u, e.v); }}
              />
            );
          })}

          {/* Reservations overlay */}
          {activeReservations.map((rv, i) => {
            const [rx, ry] = toPx(rv.x, rv.y);
            return (
              <rect
                key={`res_${i}`}
                x={rx - CELL * 0.42}
                y={ry - CELL * 0.42}
                width={CELL * 0.84}
                height={CELL * 0.84}
                rx={6}
                fill={rv.color}
                fillOpacity={0.16}
                stroke={rv.color}
                strokeDasharray="4,3"
                strokeWidth={1.5}
              />
            );
          })}

          {/* Routes */}
          {showRoutes && routes.map((r) => {
            const col = agvColor(r.agv_id);
            const dimmed = selectedAgv !== null && selectedAgv !== r.agv_id;
            return (
              <g key={`rt_${r.agv_id}`} opacity={dimmed ? 0.2 : 0.95}>
                {r.segments.map((seg) => {
                  if (seg.segment_type === "wait") return null;
                  const [x1, y1] = toPx(seg.start_vertex[0], seg.start_vertex[1]);
                  const [x2, y2] = toPx(seg.end_vertex[0], seg.end_vertex[1]);
                  const isRepaired = seg.segment_type === "repaired" || seg.segment_type === "replanned";
                  const executed = playbackStep >= seg.end_step;
                  return (
                    <line
                      key={seg.segment_id}
                      x1={x1} y1={y1} x2={x2} y2={y2}
                      stroke={col}
                      strokeWidth={executed ? 5 : 3.2}
                      strokeDasharray={isRepaired ? "8,4" : executed ? undefined : "5,4"}
                      strokeLinecap="round"
                    />
                  );
                })}
                {/* Start & Goal markers */}
                {(() => {
                  const [sx, sy] = toPx(r.start[0], r.start[1]);
                  const [gx, gy] = toPx(r.goal[0], r.goal[1]);
                  return (
                    <>
                      <circle cx={sx} cy={sy} r={7} fill="none" stroke={col} strokeWidth={2} />
                      <rect x={gx - 7} y={gy - 7} width={14} height={14} rx={2} fill={col} fillOpacity={0.28} stroke={col} strokeWidth={2} />
                    </>
                  );
                })()}
              </g>
            );
          })}

          {/* AGVs */}
          {routes.map((r) => {
            const pose = getAgvPoseAtStep(r, playbackStep);
            const [ax, ay] = toPx(pose.x, pose.y);
            const col = agvColor(r.agv_id);
            const deg = (-pose.headingRad * 180) / Math.PI;
            return (
              <g
                key={`agv_${r.agv_id}`}
                transform={`translate(${ax}, ${ay})`}
                style={{ cursor: "pointer" }}
                onClick={(ev) => { ev.stopPropagation(); onSelectAgv(selectedAgv === r.agv_id ? null : r.agv_id); }}
              >
                <g transform={`rotate(${deg})`}>
                  <rect x={-16} y={-12} width={32} height={24} rx={5} fill={col} stroke="#0b1220" strokeWidth={2} />
                  <polygon points="10,-6 19,0 10,6" fill="#0b1220" />
                </g>
                <text x={0} y={4} textAnchor="middle" fontSize={10} fontWeight={800} fill="#0b1220">{r.agv_id}</text>
              </g>
            );
          })}

          {/* Floor-anchored Cost Annotations */}
          {labels.map((lbl) => {
            const [lx, ly] = toPx(lbl.x, lbl.y);
            const [ax, ay] = toPx(lbl.anchorX, lbl.anchorY);
            const bw = lbl.w * CELL;
            const bh = lbl.h * CELL;
            return (
              <g key={lbl.id} style={{ pointerEvents: "none" }}>
                {(Math.abs(lx - ax) > 4 || Math.abs(ly - ay) > 4) && (
                  <line x1={ax} y1={ay} x2={lx} y2={ly} stroke={lbl.color} strokeWidth={1.2} strokeOpacity={0.7} />
                )}
                <rect
                  x={lx - bw / 2}
                  y={ly - bh / 2}
                  width={bw}
                  height={bh}
                  rx={4}
                  fill="#0b1220"
                  fillOpacity={0.92}
                  stroke={lbl.color}
                  strokeWidth={1.5}
                />
                <text x={lx} y={ly - 2} textAnchor="middle" fontSize={9.5} fontWeight={700} fill="#f8fafc">{lbl.line1}</text>
                <text x={lx} y={ly + 10} textAnchor="middle" fontSize={9.5} fontWeight={700} fill="#94a3b8">{lbl.line2}</text>
              </g>
            );
          })}
        </g>
      </svg>
    </div>
  );
};
