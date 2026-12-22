import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  Activity,
  ChevronDown,
  ChevronUp,
  Download,
  HelpCircle,
  Maximize2,
  Pause,
  Play,
  RefreshCw,
  Server,
  SkipForward,
} from "lucide-react";
import {
  blockEdge,
  buildLocalExportText,
  checkHealth,
  createSimulation,
  exportSimulation,
  fetchReplayIndex,
  fetchReplayScenario,
  fetchScenarios,
  getInitialApiBase,
  setStoredApiBase,
  unblockEdges,
} from "./services/api";
import {
  AnnotationMode,
  CameraPreset,
  ConnectionStatus,
  Coord,
  ScenarioMeta,
  SimulationResponse,
  ViewMode,
} from "./types/simulation";
import { Warehouse2D } from "./scenes/Warehouse2D";
import { Warehouse3D } from "./scenes/Warehouse3D";
import { agvColor } from "./utils/floorLabels";

export const App: React.FC = () => {
  const [apiBase, setApiBase] = useState<string>(() => getInitialApiBase());
  const [apiInput, setApiInput] = useState<string>(() => getInitialApiBase());
  const [showApiModal, setShowApiModal] = useState(false);
  const [showHelp, setShowHelp] = useState(false);
  const [quickStartOpen, setQuickStartOpen] = useState<boolean>(() => {
    return localStorage.getItem("agv_twin_qs_seen") !== "1";
  });

  const isReplayMode = !apiBase;
  const [connStatus, setConnStatus] = useState<ConnectionStatus>(() => (apiBase ? "connecting" : "connected"));
  const [scenarios, setScenarios] = useState<ScenarioMeta[]>([]);
  const [scenarioId, setScenarioId] = useState<string>("scenario_1_heading_astar");
  const [replayBlocked, setReplayBlocked] = useState<boolean>(false);
  const [sim, setSim] = useState<SimulationResponse | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const [kOrders, setKOrders] = useState<number>(1);
  const [strategy, setStrategy] = useState<string>("random");
  const [enableRepair, setEnableRepair] = useState<boolean>(false);
  const [wT, setWT] = useState<number>(0.5);
  const [seed, setSeed] = useState<number>(101);

  const [viewMode, setViewMode] = useState<ViewMode>("2d");
  const [cameraPreset, setCameraPreset] = useState<CameraPreset>("iso");
  const [annotationMode, setAnnotationMode] = useState<AnnotationMode>("summary");
  const [showGrid, setShowGrid] = useState(true);
  const [showRoutes, setShowRoutes] = useState(true);
  const [showReservations, setShowReservations] = useState(true);
  const [selectedAgv, setSelectedAgv] = useState<number | null>(null);

  const [playing, setPlaying] = useState(false);
  const [playbackSpeed, setPlaybackSpeed] = useState<number>(1);
  const [playbackStep, setPlaybackStep] = useState<number>(0);

  const shellRef = useRef<HTMLDivElement>(null);

  const maxStep = useMemo(() => {
    if (!sim || !sim.routes.length) return 0;
    return Math.max(...sim.routes.map((r) => r.steps), 1);
  }, [sim]);

  const toggleQuickStart = () => {
    setQuickStartOpen((prev) => {
      const next = !prev;
      localStorage.setItem("agv_twin_qs_seen", "1");
      return next;
    });
  };

  const initDataSource = useCallback(async (baseUrl: string) => {
    setErrorMsg(null);
    if (!baseUrl) {
      setConnStatus("connected");
      try {
        const idx = await fetchReplayIndex();
        setScenarios(idx.scenarios);
        const first = await fetchReplayScenario("scenario_1_heading_astar", false);
        setSim(first);
        setPlaybackStep(0);
      } catch (err) {
        setErrorMsg(err instanceof Error ? err.message : "Failed to load static replay files");
      }
      return;
    }
    setConnStatus("connecting");
    try {
      await checkHealth(baseUrl);
      const list = await fetchScenarios(baseUrl);
      setScenarios(list.scenarios);
      setConnStatus("connected");
      const firstLive = await createSimulation(baseUrl, {
        scenario_id: "scenario_1_heading_astar",
        seed: 101,
        k_orders: 1,
        strategy: "random",
        enable_repair: false,
        w_t: 0.5,
        w_e: 0.5,
      });
      setSim(firstLive);
      setPlaybackStep(0);
    } catch (err) {
      setConnStatus("unavailable");
      setErrorMsg(err instanceof Error ? err.message : "Live backend unavailable");
    }
  }, []);

  useEffect(() => {
    initDataSource(apiBase);
  }, [apiBase, initDataSource]);

  const loadReplay = useCallback(async (targetId: string, blockedFlag: boolean) => {
    setLoading(true);
    setErrorMsg(null);
    setPlaying(false);
    try {
      const res = await fetchReplayScenario(targetId, blockedFlag);
      setSim(res);
      setPlaybackStep(0);
      setSelectedAgv(null);
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : "Failed to load replay");
    } finally {
      setLoading(false);
    }
  }, []);

  const handleScenarioChange = (nextId: string) => {
    setScenarioId(nextId);
    const defaultBlk = nextId === "scenario_5_dynamic_blockage";
    setReplayBlocked(defaultBlk);
    const meta = scenarios.find((s) => s.id === nextId);
    if (meta) {
      setKOrders(meta.default_k);
      setStrategy(meta.default_strategy);
      setEnableRepair(meta.default_repair);
      setSeed(meta.default_seed);
    }
    if (isReplayMode) {
      loadReplay(nextId, defaultBlk);
    }
  };

  const runPlanning = useCallback(async (overrideId?: string) => {
    const targetId = overrideId || scenarioId;
    if (isReplayMode) {
      await loadReplay(targetId, replayBlocked);
      return;
    }
    if (connStatus !== "connected") return;
    setLoading(true);
    setErrorMsg(null);
    setPlaying(false);
    try {
      const meta = scenarios.find((s) => s.id === targetId);
      const res = await createSimulation(apiBase, {
        scenario_id: targetId,
        seed: overrideId && meta ? meta.default_seed : seed,
        k_orders: overrideId && meta ? meta.default_k : kOrders,
        strategy: overrideId && meta ? meta.default_strategy : strategy,
        enable_repair: overrideId && meta ? meta.default_repair : enableRepair,
        w_t: Number(wT.toFixed(2)),
        w_e: Number((1 - wT).toFixed(2)),
      });
      setSim(res);
      setPlaybackStep(0);
      setSelectedAgv(null);
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : "Planning failed");
    } finally {
      setLoading(false);
    }
  }, [apiBase, isReplayMode, connStatus, scenarioId, replayBlocked, loadReplay, scenarios, seed, kOrders, strategy, enableRepair, wT]);

  useEffect(() => {
    if (!playing || !sim) return;
    let last = performance.now();
    let raf = 0;
    const tick = (now: number) => {
      const dt = (now - last) / 1000;
      last = now;
      setPlaybackStep((prev) => {
        const next = prev + dt * playbackSpeed * 1.5;
        if (next >= maxStep) {
          setPlaying(false);
          return maxStep;
        }
        return next;
      });
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [playing, sim, playbackSpeed, maxStep]);

  const handleToggleReplayBlock = async () => {
    if (!sim) return;
    const nextBlk = !replayBlocked;
    setReplayBlocked(nextBlk);
    await loadReplay(sim.scenario.id, nextBlk);
  };

  const handleToggleEdgeBlock = async (u: Coord, v: Coord) => {
    if (!sim) return;
    if (isReplayMode) {
      if (sim.scenario.id === "scenario_5_dynamic_blockage" || sim.scenario.id === "scenario_6_complete_fleet") {
        await handleToggleReplayBlock();
      }
      return;
    }
    setLoading(true);
    setErrorMsg(null);
    try {
      const isAlreadyBlocked = sim.blocked_edges.some(
        (b) => (b.u[0] === u[0] && b.u[1] === u[1] && b.v[0] === v[0] && b.v[1] === v[1]) ||
               (b.v[0] === u[0] && b.v[1] === u[1] && b.u[0] === v[0] && b.u[1] === v[1])
      );
      const updated = isAlreadyBlocked
        ? await unblockEdges(apiBase, sim.simulation_id)
        : await blockEdge(apiBase, sim.simulation_id, u, v, Math.max(1, Math.floor(playbackStep)));
      setSim(updated);
      setPlaying(false);
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : "Edge blockage update failed");
    } finally {
      setLoading(false);
    }
  };

  const handleExport = async (fmt: "json" | "csv") => {
    if (!sim) return;
    try {
      const text = isReplayMode
        ? buildLocalExportText(sim, fmt)
        : await exportSimulation(apiBase, sim.simulation_id, fmt);
      const blob = new Blob([text], { type: fmt === "json" ? "application/json" : "text/csv" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `agv_sim_${sim.scenario.id}_seed${sim.config.seed}.${fmt}`;
      a.click();
      URL.revokeObjectURL(url);
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : "Export failed");
    }
  };

  const selectedRoute = useMemo(() => {
    if (!sim || selectedAgv === null) return null;
    return sim.routes.find((r) => r.agv_id === selectedAgv) || null;
  }, [sim, selectedAgv]);

  const supportsPrecomputedBlock = sim?.scenario.id === "scenario_5_dynamic_blockage" || sim?.scenario.id === "scenario_6_complete_fleet";

  return (
    <div ref={shellRef} className="twin-shell">
      <header className="twin-topbar">
        <div className="twin-brand">
          <Activity size={20} color="#14b8a6" />
          <span>AGV Fleet Digital Twin</span>
          <a href="../index.html" className="twin-btn" style={{ textDecoration: "none", fontSize: "0.78rem" }}>
            Research Site
          </a>
        </div>

        <div className="twin-nav-group">
          <select
            aria-label="Scenario selector"
            className="twin-select"
            value={scenarioId}
            onChange={(e) => handleScenarioChange(e.target.value)}
          >
            {scenarios.map((s) => (
              <option key={s.id} value={s.id}>{s.title}</option>
            ))}
          </select>

          <button className={`twin-btn ${viewMode === "2d" ? "twin-btn-active" : ""}`} onClick={() => setViewMode("2d")}>2D Map</button>
          <button className={`twin-btn ${viewMode === "3d" ? "twin-btn-active" : ""}`} onClick={() => setViewMode("3d")}>3D Twin</button>

          <button className="twin-badge" onClick={() => setShowApiModal(true)} title="Configure live FastAPI backend URL (optional)">
            <span className={`twin-dot ${isReplayMode ? "twin-dot-ok" : connStatus === "connected" ? "twin-dot-ok" : connStatus === "connecting" ? "twin-dot-warn" : "twin-dot-err"}`} />
            {isReplayMode ? "Static Replay Mode" : connStatus === "connected" ? "Live API Connected" : "Live API Offline"}
          </button>

          <button className="twin-btn" onClick={() => { setPlaybackStep(0); setPlaying(false); }} title="Reset playback">
            <RefreshCw size={14} />
          </button>
          <button className="twin-btn" onClick={() => shellRef.current?.requestFullscreen?.()} title="Fullscreen">
            <Maximize2 size={14} />
          </button>
          <button className="twin-btn" onClick={() => setShowHelp(true)} title="Methodology & Assumptions">
            <HelpCircle size={14} /> Help
          </button>
        </div>
      </header>

      <div style={{ padding: "0.5rem 0.75rem 0" }}>
        <div style={{ background: "var(--twin-surface)", border: "1px solid var(--twin-border)", borderRadius: 8, padding: "0.5rem 0.75rem" }}>
          <button
            onClick={toggleQuickStart}
            style={{ background: "none", border: "none", color: "var(--twin-text)", fontWeight: 700, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "space-between", width: "100%", padding: 0, fontSize: "0.86rem" }}
          >
            <span>Judge Quick Start &amp; Definitions</span>
            {quickStartOpen ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
          </button>
          {quickStartOpen && (
            <div style={{ marginTop: "0.5rem", fontSize: "0.8rem", color: "var(--twin-muted)", lineHeight: 1.5 }}>
              <p style={{ margin: "0 0 0.4rem", color: "var(--twin-text)" }}>
                This digital twin visualises routes computed by our heading-aware, time–energy Python planner across six deterministic scenarios. All physical parameters are assumed toy defaults in a discrete point-agent collision model with no hardware validation (the optional congestion penalty showed no one-shot benefit).
              </p>
              <p style={{ margin: "0 0 0.4rem" }}>
                <strong>4-Step Guide:</strong> (1) Pick a scenario above &rarr; (2) Press <strong>Play</strong> &rarr; (3) Switch <strong>2D Map / 3D Twin</strong> &rarr; (4) Toggle a corridor blockage in <strong>Scenario 5</strong>.
              </p>
              <p style={{ margin: 0 }}>
                <strong>Definitions:</strong> <strong>TIME</strong> = simulated duration (s); <strong>ENERGY</strong> = modelled drive + turn + idle energy (J); <strong>turns</strong> = 90°/180° direction changes; <strong>waits</strong> = 1 s pause steps; <strong>certified gap</strong> = an upper bound on how far the plan can be from the best possible, not the true gap.
              </p>
            </div>
          )}
        </div>
      </div>

      <div className="twin-main">
        <aside className="twin-panel">
          <h3>Planner &amp; Playback</h3>

          <button className="twin-btn twin-btn-teal" onClick={() => runPlanning()} disabled={loading}>
            {loading ? "Loading..." : isReplayMode ? "Reload Scenario Replay" : "Run Planner (algo.py)"}
          </button>

          <div style={{ display: "flex", gap: "0.35rem" }}>
            <button className="twin-btn twin-btn-primary" style={{ flex: 1 }} onClick={() => setPlaying((p) => !p)} disabled={!sim}>
              {playing ? <><Pause size={13} /> Pause</> : <><Play size={13} /> Play</>}
            </button>
            <button className="twin-btn" onClick={() => setPlaybackStep((s) => Math.min(maxStep, Math.floor(s) + 1))} disabled={!sim} title="Step forward">
              <SkipForward size={13} />
            </button>
          </div>

          <div className="twin-control-row">
            <label>Playback Step <span>{playbackStep.toFixed(1)} / {maxStep}</span></label>
            <input type="range" min={0} max={Math.max(1, maxStep)} step={0.1} value={playbackStep} onChange={(e) => { setPlaying(false); setPlaybackStep(parseFloat(e.target.value)); }} />
          </div>

          <div className="twin-control-row">
            <label>Playback Speed</label>
            <select className="twin-select" value={playbackSpeed} onChange={(e) => setPlaybackSpeed(parseFloat(e.target.value))}>
              {[0.25, 0.5, 1, 2, 4].map((sp) => <option key={sp} value={sp}>{sp}x</option>)}
            </select>
          </div>

          <div className="twin-control-row">
            <label>Floor Cost Labels</label>
            <select className="twin-select" value={annotationMode} onChange={(e) => setAnnotationMode(e.target.value as AnnotationMode)}>
              <option value="summary">Summary (Totals + Key Turns)</option>
              <option value="detailed">Detailed (Every Segment)</option>
              <option value="clean">Clean (Hide Labels)</option>
            </select>
          </div>

          <div style={{ display: "flex", flexWrap: "wrap", gap: "0.35rem" }}>
            <button className={`twin-btn ${showGrid ? "twin-btn-active" : ""}`} onClick={() => setShowGrid((v) => !v)}>Grid</button>
            <button className={`twin-btn ${showRoutes ? "twin-btn-active" : ""}`} onClick={() => setShowRoutes((v) => !v)}>Routes</button>
            <button className={`twin-btn ${showReservations ? "twin-btn-active" : ""}`} onClick={() => setShowReservations((v) => !v)}>Reservations</button>
          </div>

          {isReplayMode && supportsPrecomputedBlock && (
            <button className="twin-btn twin-btn-active" onClick={handleToggleReplayBlock}>
              {replayBlocked ? "Unblock Edge (precomputed)" : "Block Corridor Edge (precomputed)"}
            </button>
          )}

          {!isReplayMode && (
            <>
              <h3>Live Planner Parameters</h3>
              <div className="twin-control-row">
                <label>Priority Strategy</label>
                <select className="twin-select" value={strategy} onChange={(e) => setStrategy(e.target.value)}>
                  <option value="random">random (Best-of-K)</option>
                  <option value="longest_first">longest_first</option>
                  <option value="shortest_first">shortest_first</option>
                  <option value="most_constrained">most_constrained</option>
                  <option value="mixed">mixed</option>
                </select>
              </div>
              <div className="twin-control-row">
                <label>Best-of-K Orders <span>{kOrders}</span></label>
                <input type="range" min={1} max={20} step={1} value={kOrders} onChange={(e) => setKOrders(parseInt(e.target.value, 10))} />
              </div>
              <div className="twin-control-row">
                <label>Weights W_t / W_E <span>{wT.toFixed(2)} / {(1 - wT).toFixed(2)}</span></label>
                <input type="range" min={0} max={1} step={0.05} value={wT} onChange={(e) => setWT(parseFloat(e.target.value))} />
              </div>
              <div className="twin-control-row">
                <label>Random Seed</label>
                <input className="twin-input" type="number" min={0} max={999999} value={seed} onChange={(e) => setSeed(parseInt(e.target.value, 10) || 0)} />
              </div>
              <label style={{ display: "flex", alignItems: "center", gap: "0.45rem", fontSize: "0.82rem", cursor: "pointer" }}>
                <input type="checkbox" checked={enableRepair} onChange={(e) => setEnableRepair(e.target.checked)} />
                Enable Local Repair (repair_v3)
              </label>
            </>
          )}

          <div style={{ display: "flex", gap: "0.4rem" }}>
            <button className="twin-btn" style={{ flex: 1 }} onClick={() => handleExport("json")} disabled={!sim}><Download size={12} /> JSON</button>
            <button className="twin-btn" style={{ flex: 1 }} onClick={() => handleExport("csv")} disabled={!sim}><Download size={12} /> CSV</button>
          </div>
        </aside>

        <section className="twin-viewport-wrap">
          <div className="twin-viewport-bar">
            <div>
              <strong>{sim ? sim.scenario.title : "AGV Fleet Digital Twin"}</strong>
              {sim && <span style={{ color: "var(--twin-muted)", marginLeft: 8 }}>({sim.scenario.width}×{sim.scenario.height}, Seed {sim.config.seed})</span>}
            </div>
            {viewMode === "3d" && (
              <div style={{ display: "flex", gap: 4 }}>
                <button className={`twin-btn ${cameraPreset === "iso" ? "twin-btn-active" : ""}`} onClick={() => setCameraPreset("iso")}>Iso</button>
                <button className={`twin-btn ${cameraPreset === "top" ? "twin-btn-active" : ""}`} onClick={() => setCameraPreset("top")}>Top</button>
                <button className={`twin-btn ${cameraPreset === "low" ? "twin-btn-active" : ""}`} onClick={() => setCameraPreset("low")}>Low Angle</button>
              </div>
            )}
          </div>

          {isReplayMode && (
            <div style={{ padding: "0.35rem 0.75rem", background: "#112238", borderBottom: "1px solid var(--twin-border)", fontSize: "0.78rem", color: "#93c5fd" }}>
              Replay of results computed by the Python planner (no live server). {sim && sim.routes.length > 3 ? "Tap any AGV to inspect its floor labels." : ""}
            </div>
          )}

          {errorMsg && (
            <div className="twin-banner" style={{ margin: "0.6rem" }}>{errorMsg}</div>
          )}

          <div className="twin-canvas-box">
            {sim && viewMode === "2d" && (
              <Warehouse2D
                width={sim.scenario.width}
                height={sim.scenario.height}
                blockedCells={sim.scenario.blocked_cells}
                blockedEdges={sim.blocked_edges}
                routes={sim.routes}
                playbackStep={playbackStep}
                annotationMode={annotationMode}
                showGrid={showGrid}
                showRoutes={showRoutes}
                showReservations={showReservations}
                selectedAgv={selectedAgv}
                onSelectAgv={setSelectedAgv}
                onToggleEdgeBlock={handleToggleEdgeBlock}
              />
            )}
            {sim && viewMode === "3d" && (
              <Warehouse3D
                width={sim.scenario.width}
                height={sim.scenario.height}
                blockedCells={sim.scenario.blocked_cells}
                blockedEdges={sim.blocked_edges}
                routes={sim.routes}
                playbackStep={playbackStep}
                annotationMode={annotationMode}
                showGrid={showGrid}
                showRoutes={showRoutes}
                selectedAgv={selectedAgv}
                cameraPreset={cameraPreset}
              />
            )}
          </div>
        </section>

        <aside className="twin-panel">
          <h3>Fleet Metrics [Assumed Params]</h3>
          <div style={{ fontSize: "0.74rem", color: "var(--twin-muted)" }}>
            <strong>Model version:</strong> v3 unified (J_norm = 0.5·T/2.0 + 0.5·E/5.0, &kappa;=0, quantisation idle included)
          </div>
          {sim ? (
            <>
              <div className="twin-kpi-grid">
                <div className="twin-kpi"><div className="twin-kpi-lbl">AGVs / Done</div><div className="twin-kpi-val">{sim.metrics.completed_tasks}/{sim.metrics.total_agvs}</div></div>
                <div className="twin-kpi"><div className="twin-kpi-lbl">J_norm</div><div className="twin-kpi-val">{sim.metrics.normalized_objective?.toFixed(2) ?? "N/A"}</div></div>
                <div className="twin-kpi"><div className="twin-kpi-lbl">Energy (J)</div><div className="twin-kpi-val">{sim.metrics.estimated_energy_J.toFixed(1)} J</div></div>
                <div className="twin-kpi"><div className="twin-kpi-lbl">Makespan (s)</div><div className="twin-kpi-val">{sim.metrics.makespan_s.toFixed(1)} s</div></div>
                <div className="twin-kpi"><div className="twin-kpi-lbl">Sum Completion</div><div className="twin-kpi-val">{sim.metrics.sum_completion_s.toFixed(1)} s</div></div>
                <div className="twin-kpi"><div className="twin-kpi-lbl">Move / Turn / Wait</div><div className="twin-kpi-val" style={{ fontSize: "0.78rem" }}>{sim.metrics.movement_time_s.toFixed(1)}/{sim.metrics.turning_time_s.toFixed(1)}/{sim.metrics.waiting_time_s.toFixed(1)}s</div></div>
                <div className="twin-kpi"><div className="twin-kpi-lbl">Certified Gap</div><div className="twin-kpi-val">{sim.metrics.feasible && sim.metrics.certified_gap_pct !== null ? `${sim.metrics.certified_gap_pct.toFixed(2)}%` : "N/A"}</div></div>
                <div className="twin-kpi"><div className="twin-kpi-lbl">Planner CPU Time</div><div className="twin-kpi-val">{(sim.metrics.planning_runtime_s * 1000).toFixed(1)} ms</div></div>
              </div>

              {sim.baseline_comparison && (
                <div className="twin-kpi" style={{ borderColor: "#14b8a6" }}>
                  <div className="twin-kpi-lbl">vs B1 Distance-First</div>
                  <div style={{ fontSize: "0.78rem" }}>
                    B1 J_norm: <strong>{sim.baseline_comparison.j_norm.toFixed(2)}</strong> ({sim.baseline_comparison.turns} turns) vs Proposed: <strong>{sim.metrics.normalized_objective?.toFixed(2)}</strong>
                  </div>
                </div>
              )}

              {sim.pre_repair_j_norm !== null && (
                <div className="twin-kpi" style={{ borderColor: "#3b82f6" }}>
                  <div className="twin-kpi-lbl">Local Repair (repair_v3)</div>
                  <div style={{ fontSize: "0.78rem" }}>
                    Before: <strong>{sim.pre_repair_j_norm.toFixed(3)}</strong> &rarr; After: <strong>{sim.metrics.normalized_objective?.toFixed(3)}</strong>
                  </div>
                </div>
              )}

              {sim.pre_block_j_norm !== null && (
                <div className="twin-kpi" style={{ borderColor: "#f97316" }}>
                  <div className="twin-kpi-lbl">Dynamic Blockage Recovery</div>
                  <div style={{ fontSize: "0.78rem" }}>
                    Pre-block: <strong>{sim.pre_block_j_norm.toFixed(3)}</strong> &rarr; Recovered: <strong>{sim.metrics.normalized_objective?.toFixed(3)}</strong>
                  </div>
                </div>
              )}

              {sim.candidates.length > 1 && (
                <>
                  <h3>Best-of-K Candidates ({sim.candidates.length})</h3>
                  <div className="twin-event-list" style={{ maxHeight: 130 }}>
                    {sim.candidates.map((c) => (
                      <div key={c.order_index} className="twin-event-item" style={{ borderLeftColor: c.selected ? "#22c55e" : c.feasible ? "#3b82f6" : "#ef4444" }}>
                        #{c.order_index} {c.selected ? "[SELECTED] " : ""}{c.feasible ? `J=${c.j_norm?.toFixed(2)} (gap ${c.gap_pct?.toFixed(1)}%)` : "INFEASIBLE"}
                      </div>
                    ))}
                  </div>
                </>
              )}

              {selectedRoute && (
                <>
                  <h3 style={{ color: agvColor(selectedRoute.agv_id) }}>AGV-{selectedRoute.agv_id} Segments</h3>
                  <div className="twin-event-list" style={{ maxHeight: 140 }}>
                    {selectedRoute.segments.map((seg) => (
                      <div key={seg.segment_id} className="twin-event-item">
                        {seg.segment_type.toUpperCase()} [{seg.start_vertex.join(",")}]&rarr;[{seg.end_vertex.join(",")}] · {seg.segment_total_time_s.toFixed(1)}s · {seg.segment_total_energy_J.toFixed(1)}J
                      </div>
                    ))}
                  </div>
                </>
              )}

              <h3>Algorithm Event Log</h3>
              <div className="twin-event-list">
                {sim.events.slice(0, 40).map((ev) => (
                  <div key={ev.seq} className="twin-event-item" style={{ borderLeftColor: ev.event_type.includes("REJECTED") || ev.event_type.includes("FAILED") ? "#ef4444" : ev.event_type.includes("BLOCKED") ? "#f97316" : "#14b8a6" }}>
                    <strong>[t={ev.step}] {ev.event_type}</strong>: {ev.message}
                  </div>
                ))}
              </div>
            </>
          ) : (
            <p style={{ color: "var(--twin-muted)", fontSize: "0.82rem" }}>Loading scenario replay...</p>
          )}
        </aside>
      </div>

      {showApiModal && (
        <div className="twin-modal-backdrop" onClick={() => setShowApiModal(false)}>
          <div className="twin-modal" onClick={(e) => e.stopPropagation()}>
            <h2 style={{ marginTop: 0 }}>Optional Live FastAPI Backend</h2>
            <p style={{ color: "var(--twin-muted)" }}>
              By default, the simulator runs in <strong>Static Replay Mode</strong> using precomputed Python planner JSONs. To run custom seeds or weights live, enter a deployed FastAPI HTTPS URL (or leave empty for Static Replay Mode).
            </p>
            <input
              className="twin-input"
              style={{ width: "100%", marginBottom: "0.75rem" }}
              placeholder="Leave empty for Static Replay Mode"
              value={apiInput}
              onChange={(e) => setApiInput(e.target.value)}
            />
            <div style={{ display: "flex", gap: "0.5rem", justifyContent: "flex-end" }}>
              <button className="twin-btn" onClick={() => setShowApiModal(false)}>Cancel</button>
              <button
                className="twin-btn twin-btn-primary"
                onClick={() => {
                  const saved = setStoredApiBase(apiInput);
                  setApiBase(saved);
                  setShowApiModal(false);
                }}
              >
                <Server size={13} /> Apply
              </button>
            </div>
          </div>
        </div>
      )}

      {showHelp && (
        <div className="twin-modal-backdrop" onClick={() => setShowHelp(false)}>
          <div className="twin-modal" onClick={(e) => e.stopPropagation()}>
            <h2 style={{ marginTop: 0 }}>Methodology &amp; Honest Scope</h2>
            <ul>
              <li><strong>Single Source of Truth:</strong> All routes are computed by the Python planner (<code>algo.py</code>, <code>energy_model.py</code>, <code>reservations.py</code>, <code>evaluation.py</code>).</li>
              <li><strong>Normalised Objective:</strong> <code>J_norm = W_t*(T/T_ref) + W_E*(E/E_ref)</code> with <code>W_t + W_E = 1</code>.</li>
              <li><strong>Floor-Anchored Labels:</strong> Time (s) and Energy (J) labels are attached directly to warehouse floor segments in both 2D and 3D.</li>
              <li><strong>Limitations:</strong> Simulation with assumed parameters, point-agent collision model, no hardware validation. Congestion penalty is an optional term that showed no one-shot benefit.</li>
            </ul>
            <button className="twin-btn twin-btn-primary" onClick={() => setShowHelp(false)}>Close</button>
          </div>
        </div>
      )}
    </div>
  );
};
