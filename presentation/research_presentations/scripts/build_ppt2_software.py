"""Build PPT 2: Software Architecture, Algorithmic Logic and Low-Cost Embedded Deployment (34 slides)."""
import os
import sys
from pptx.enum.shapes import MSO_SHAPE
from pptx.enum.text import PP_ALIGN
from pptx.util import Inches, Pt

sys.path.insert(0, os.path.dirname(__file__))
import common_pptx as cp


def add_arrow_label(s, x, y, w, h, text, col=cp.TEXT_DARK, pt=9):
    tb = s.shapes.add_textbox(Inches(x), Inches(y), Inches(w), Inches(h))
    p = tb.text_frame.paragraphs[0]
    p.text = text
    p.alignment = PP_ALIGN.CENTER
    p.font.size = Pt(pt)
    p.font.bold = True
    p.font.color.rgb = col


def build_ppt2():
    cp.generate_charts()
    prs = cp.new_pres()

    # S1: Title
    cp.add_title_slide(
        prs,
        "Software Architecture, Algorithmic Logic and Low-Cost Embedded Deployment for Coordinated Multi-AGV Routing",
        "From Graph-Based Planning to Intelligent AGV Execution Using Affordable Computing Platforms",
        "Problem P11 · Team: Harish Narayanaan V, Shanmugavadivu M, Swethasri\nRepo: github.com/harishnarayanaan-prog/agv-router-explorer · Live: harishnarayanaan-prog.github.io/agv-router-explorer/",
        "What is shown: Title slide for Presentation 2 (Software Logic & Embedded Deployment). What to say: This presentation bridges our mathematical planner to real software architecture, AGV execution responsibilities, and affordable Raspberry Pi 4 + ESP32 deployment. Why it matters: Algorithms only create value when we know how they run on real robots safely."
    )

    # S2: Original Problem Statement
    s = cp.style_slide(prs, 2, "Original Problem Statement",
                       "Coordinating low-cost AGVs in shared warehouse corridors", "IMPLEMENTED & VERIFIED", cp.GREEN)
    cp.add_card(s, 0.55, 1.3, 12.2, 5.4, "Core Engineering & Research Question", [
        "How can multiple low-cost AGVs navigate a shared warehouse efficiently while avoiding conflicting movements and considering both time and energy?",
        "Multiple AGVs share narrow aisles and intersections -> independent shortest paths collide.",
        "Turning and waiting increase travel time; high speeds increase quadratic energy draw.",
        "Unexpected edge blockages can invalidate precomputed routes mid-execution."
    ], font_pt=14)
    s.notes_slide.notes_text_frame.text = "What is shown: The core operational problem. What to say: We need coordinated, conflict-free routes that respect turning, speed, energy, and unexpected blockages, without requiring expensive industrial onboard computers."

    # S3: Existing Approach and Limitations
    s = cp.style_slide(prs, 3, "Conventional Baselines & Limitations in This Context",
                       "Why single-criterion or fixed-order planning falls short", "IMPLEMENTED & VERIFIED", cp.GREEN)
    cp.add_card(s, 0.55, 1.3, 12.2, 5.4, "Baselines Tested in Our Project", [
        "Distance-only Dijkstra / B1: ignores turn delays, turn energy, and speed trade-offs (+6.15% to +6.37% higher J_norm).",
        "Independent shortest paths: ignores other AGVs, causing vertex and head-on swap collisions.",
        "Fixed-speed routing (B3, 0.5 m/s): cannot adapt speed to W_t / W_E weights (+1.36% to +1.90% higher J_norm).",
        "Single-order sequential planning (K=1): fails when early AGVs block corridors (80% vs 95% with K=10).",
        "Note: Turning-aware MAPF and energy models exist in literature; we address their unified integration here."
    ], font_pt=13.5)
    s.notes_slide.notes_text_frame.text = "What is shown: Limitations of conventional baselines in our experiments. What to say: We do not claim nobody has studied MAPF or energy before; rather, distance-only, fixed-speed, and single-order baselines underperform in our integrated evaluation."

    # S4: Our Proposed Solution
    s = cp.style_slide(prs, 4, "Our Proposed 11-Stage Solution",
                       "Distinguishing verified software (1–10) from proposed hardware dispatch (11)", "IMPLEMENTED + PROPOSED", cp.BLUE)
    cp.add_card(s, 0.55, 1.3, 6.0, 5.4, "Implemented & Verified Software (Stages 1–10)", [
        "1. Represent warehouse as 4-connected graph G=(V,E).",
        "2. Initialise AGV states (ID, start, goal, heading).",
        "3. Load normalised time-energy cost model.",
        "4. Plan heading-aware routes via Space-Time A*.",
        "5. Reserve vertex, edge, headway & goal-parking slots.",
        "6. Coordinate N AGVs across Best-of-K priority orders.",
        "7. Apply local repair (repair_v3) & blockage recovery.",
        "8. Validate fleet & evaluate unified metrics."
    ], font_pt=12.5)
    cp.add_card(s, 6.8, 1.3, 5.95, 5.4, "Proposed Physical Integration (Stage 11)", [
        "9–11. Dispatch validated waypoints from a central Raspberry Pi 4 coordinator to AGV onboard controllers.",
        "Onboard microcontroller (ESP32) executes motor PWM, odometry, obstacle sensing, and independent E-stop.",
        "Status: Software stages 1–10 are implemented & tested (27/27 tests). Physical dispatch & hardware are PROPOSED."
    ], font_pt=13)
    s.notes_slide.notes_text_frame.text = "What is shown: End-to-end 11-stage solution. What to say: Stages 1–10 are implemented and verified in Python; stage 11 (physical dispatch and onboard execution) is our proposed embedded architecture."

    # S5: THE MOST IMPORTANT SLIDE — COMPLETE ALGORITHMIC FLOWCHART
    s = cp.style_slide(prs, 5, "Complete Algorithmic Logic of Our Proposed System",
                       "Full end-to-end flowchart: Planning (solid) vs Proposed Hardware Dispatch (dashed)", "KEY ARCHITECTURE SLIDE", cp.NAVY)
    # Column 1 (left, x=0.45..3.3): Input & Init
    cp.add_box(s, 0.55, 1.22, 2.5, 0.42, "START", fill_col=cp.NAVY, font_pt=10)
    add_arrow_label(s, 1.5, 1.63, 0.6, 0.2, "↓")
    cp.add_box(s, 0.45, 1.84, 2.7, 0.72, "Warehouse Env Input\nGraph G=(V,E), blocked, goals", fill_col=cp.BLUE, font_pt=9.5)
    add_arrow_label(s, 1.5, 2.56, 0.6, 0.2, "↓")
    cp.add_box(s, 0.45, 2.77, 2.7, 0.68, "AGV Initialization\nID, start, goal, heading h0", fill_col=cp.BLUE, font_pt=9.5)
    add_arrow_label(s, 1.5, 3.45, 0.6, 0.2, "↓")
    cp.add_box(s, 0.45, 3.66, 2.7, 0.72, "Load Cost Model\nEnergyParams, ObjectiveConfig", fill_col=cp.BLUE, font_pt=9.5)
    add_arrow_label(s, 1.5, 4.38, 0.6, 0.2, "↓")
    cp.add_box(s, 0.45, 4.59, 2.7, 0.65, "Generate Priority Orders\ncompute_priority_orders(K)", fill_col=cp.BLUE, font_pt=9.5)
    add_arrow_label(s, 1.5, 5.24, 0.6, 0.2, "↓")
    cp.add_box(s, 0.45, 5.45, 2.7, 0.55, "Select Next Priority Order\n& Next AGV i", fill_col=cp.BLUE, font_pt=9.5)

    # Column 2 (middle, x=3.65..6.8): A* & Reservations Loop
    add_arrow_label(s, 3.18, 5.55, 0.45, 0.25, "→")
    cp.add_box(s, 3.65, 1.25, 2.95, 0.78, "Heading-Aware Space-Time A*\nplan_v3() + cost_to_go_v3()", fill_col=cp.BLUE, font_pt=9.5)
    add_arrow_label(s, 4.8, 2.03, 0.6, 0.2, "↓")
    cp.add_box(s, 3.75, 2.24, 2.75, 0.85, "Conflict-Free?\nvfree & efree", fill_col=cp.ORANGE, font_pt=9.5, shape=MSO_SHAPE.DIAMOND)
    add_arrow_label(s, 6.5, 2.5, 0.75, 0.22, "NO→Wait/Alt", col=cp.ORANGE, pt=8)
    add_arrow_label(s, 4.7, 3.09, 0.8, 0.2, "↓ YES")
    cp.add_box(s, 3.65, 3.30, 2.95, 0.58, "Register Reservations\nres.add(path)", fill_col=cp.CYAN, font_pt=9.5)
    add_arrow_label(s, 4.8, 3.88, 0.6, 0.2, "↓")
    cp.add_box(s, 3.75, 4.09, 2.75, 0.82, "All AGVs\nPlanned?", fill_col=cp.ORANGE, font_pt=9.5, shape=MSO_SHAPE.DIAMOND)
    add_arrow_label(s, 3.18, 4.35, 0.6, 0.22, "NO↺", col=cp.ORANGE, pt=8.5)
    add_arrow_label(s, 4.7, 4.91, 0.8, 0.2, "↓ YES")
    cp.add_box(s, 3.75, 5.12, 2.75, 0.82, "Fleet Plan\nFeasible?", fill_col=cp.ORANGE, font_pt=9.5, shape=MSO_SHAPE.DIAMOND)
    add_arrow_label(s, 6.5, 5.38, 0.75, 0.22, "NO→Reject", col=cp.ORANGE, pt=8)

    # Column 3 (right-mid, x=7.1..10.0): Best-of-K, Repair, Blockage
    add_arrow_label(s, 6.52, 5.75, 0.55, 0.25, "YES→", col=cp.GREEN, pt=8.5)
    cp.add_box(s, 7.1, 1.25, 2.8, 0.62, "Score Candidate\nevaluate_fleet() J_search", fill_col=cp.CYAN, font_pt=9.5)
    add_arrow_label(s, 8.2, 1.87, 0.6, 0.2, "↓")
    cp.add_box(s, 7.15, 2.08, 2.7, 0.82, "More Orders\nto Test?", fill_col=cp.ORANGE, font_pt=9.5, shape=MSO_SHAPE.DIAMOND)
    add_arrow_label(s, 9.85, 2.35, 0.45, 0.2, "YES↺", col=cp.ORANGE, pt=8)
    add_arrow_label(s, 8.1, 2.90, 0.8, 0.2, "↓ NO")
    cp.add_box(s, 7.1, 3.11, 2.8, 0.62, "Select Best Plan\nbest_of_k_v3()", fill_col=cp.CYAN, font_pt=9.5)
    add_arrow_label(s, 8.2, 3.73, 0.6, 0.2, "↓")
    cp.add_box(s, 7.1, 3.94, 2.8, 0.68, "Local Repair\nrepair_v3() & validate", fill_col=cp.BLUE, font_pt=9.5)
    add_arrow_label(s, 8.2, 4.62, 0.6, 0.2, "↓")
    cp.add_box(s, 7.1, 4.83, 2.8, 0.72, "Dynamic Blockage\nreplan_blocked_edge()", fill_col=cp.BLUE, font_pt=9.5)
    add_arrow_label(s, 8.2, 5.55, 0.6, 0.2, "↓")
    cp.add_box(s, 7.1, 5.76, 2.8, 0.56, "Final Fleet Validation\nvalidate_fleet_paths()", fill_col=cp.GREEN, font_pt=9.5)

    # Column 4 (far right, x=10.3..12.95): Proposed Hardware Execution + Legend
    add_arrow_label(s, 9.92, 5.9, 0.38, 0.22, "→")
    cp.add_box(s, 10.3, 1.3, 2.6, 0.82, "[PROPOSED] Dispatch\nWaypoints via Wi-Fi", fill_col=cp.NAVY, font_pt=9.5, dashed=True)
    add_arrow_label(s, 11.3, 2.12, 0.6, 0.2, "↓")
    cp.add_box(s, 10.3, 2.34, 2.6, 0.92, "[PROPOSED] AGV Exec\nOnboard PID, Sensors,\nIndependent E-Stop", fill_col=cp.NAVY, font_pt=9.5, dashed=True)
    add_arrow_label(s, 11.3, 3.26, 0.6, 0.2, "↓")
    cp.add_box(s, 10.3, 3.48, 2.6, 0.68, "[PROPOSED] Arrival &\nTelemetry Report", fill_col=cp.NAVY, font_pt=9.5, dashed=True)
    add_arrow_label(s, 11.3, 4.16, 0.6, 0.2, "↓")
    cp.add_box(s, 10.55, 4.38, 2.1, 0.42, "END", fill_col=cp.GREEN, font_pt=10)

    cp.add_card(s, 10.2, 5.0, 2.8, 1.95, "Flowchart Legend", [
        "Blue: Planning/Compute",
        "Cyan: Coordination/Res.",
        "Orange: Decision Diamond",
        "Green: Validated Output",
        "Dashed: Proposed HW"
    ], font_pt=8.5)
    s.notes_slide.notes_text_frame.text = "What is shown: Complete algorithmic flowchart of the entire system on one slide. What to say: Walk left-to-right through the 4 columns: (1) Input & initialisation; (2) Space-Time A* and reservation conflict loop per AGV; (3) Best-of-K selection, local repair, dynamic blockage handling, and final validation; (4) Proposed physical dispatch and onboard execution (dashed boxes). Emphasise that columns 1–3 are implemented and tested in Python, while column 4 is proposed hardware integration."

    # S6: Software Architecture
    s = cp.style_slide(prs, 6, "Modular Software Architecture",
                       "Mapped directly to python/*.py modules", "IMPLEMENTED + PROPOSED", cp.BLUE)
    cp.add_box(s, 0.6, 1.4, 3.8, 1.2, "Input Layer\nalgo.build_grid(), bench_*.py\nconfig_defaults.json", fill_col=cp.BLUE, font_pt=11)
    cp.add_box(s, 4.75, 1.4, 3.8, 1.2, "Mathematical Cost Layer\nenergy_model.py + cost_model.py\nObjectiveConfig (J_norm)", fill_col=cp.BLUE, font_pt=11)
    cp.add_box(s, 8.9, 1.4, 3.8, 1.2, "Coordination Layer\nreservations.py\nReservations, validate_fleet_paths", fill_col=cp.CYAN, font_pt=11)
    cp.add_box(s, 0.6, 3.1, 5.9, 1.3, "Planning Layer (python/algo.py)\ncost_to_go_v3, plan_v3, prioritized_v3, best_of_k_v3, repair_v3, replan_blocked_edge", fill_col=cp.NAVY, font_pt=11.5)
    cp.add_box(s, 6.8, 3.1, 5.9, 1.3, "Evaluation Layer (python/evaluation.py & benchmark_runner.py)\nevaluate_path, evaluate_fleet, paired stats, JSON results", fill_col=cp.GREEN, font_pt=11.5)
    cp.add_box(s, 0.6, 4.9, 12.1, 1.4, "[PROPOSED] Future Physical Integration Layer\nCentral Coordinator (Pi 4)  <-- Wi-Fi -->  Onboard SBC / ESP32  -->  Motor Driver, Encoders, IMU, E-Stop", fill_col=cp.NAVY, font_pt=12, dashed=True)
    s.notes_slide.notes_text_frame.text = "What is shown: Actual Python module architecture plus proposed hardware layer. What to say: Each responsibility lives in its own module so A*, Best-of-K, repair, and reporting share one objective."

    # S7: Warehouse Representation
    s = cp.style_slide(prs, 7, "How the Software Represents the Warehouse",
                       "build_grid() & external benchmark adapters", "IMPLEMENTED & VERIFIED", cp.GREEN)
    cp.add_card(s, 0.55, 1.3, 12.2, 5.4, "Adjacency Dictionary Format", [
        "g[(x, y)] = [((nx, ny), heading_k), ...] for each traversable cell.",
        "Blocked shelves/obstacles are excluded from V so A* never expands them.",
        "Moving AI (.map) and SafeLog (test_nodes.txt + test_edgesX.txt) adapters convert external benchmarks into this exact dict.",
        "Moving AI 4-connected reference verified on all 4 maps (6=6, 16=16, 26=26, 174=174)."
    ], font_pt=14)
    s.notes_slide.notes_text_frame.text = "What is shown: Graph data structure in Python. What to say: Using a dictionary of outgoing (neighbor, heading) tuples works uniformly for synthetic grids, Moving AI maps, and SafeLog graphs."

    # S8: AGV Initialization
    s = cp.style_slide(prs, 8, "AGV Initialization",
                       "Agent tuples & EnergyParams configuration", "IMPLEMENTED & VERIFIED", cp.GREEN)
    cp.add_card(s, 0.55, 1.3, 12.2, 5.4, "Agent State & Configuration", [
        "Each AGV i is represented as (start_coord, initial_heading, goal_coord).",
        "Initial heading h0 in {0, 1, 2, 3} determines whether the very first move requires a turn.",
        "Speed levels Q = (0.3, 0.5, 0.7) m/s [ASSUMED] and objective weights (W_t, W_E) are loaded from EnergyParams / ObjectiveConfig.",
        "Example: AGV-0 ((0,0), E, (7,7)), AGV-1 ((7,0), W, (0,7)), AGV-2 ((3,0), N, (3,7))."
    ], font_pt=14)
    s.notes_slide.notes_text_frame.text = "What is shown: How each AGV is initialised. What to say: Every robot has a unique ID, start cell, initial heading, and goal cell."

    # S9: Cost Model Initialization
    s = cp.style_slide(prs, 9, "Cost Model Initialization",
                       "python/config_defaults.json & python/energy_model.py", "ASSUMED PARAMETERS", cp.ORANGE)
    cp.add_card(s, 0.55, 1.3, 12.2, 5.4, "Configurable Parameters [All Physical Defaults ASSUMED]", [
        "EnergyParams: d=1.0 m, omega=1.0 rad/s, t_stop=0.6 s, dt=1.0 s, a0=3.0 J/m, a2=8.0 J·s²/m³, beta=1.2 J/rad, gamma=0.9 J, P_idle=0.3 W.",
        "ObjectiveConfig: W_t=0.5, W_E=0.5, T_ref=2.0 s, E_ref=5.0 J, kappa=0.0.",
        "CostParams: tariff=₹8/kWh, op_cost=₹120/hr, wear=₹0/kWh [ASSUMED illustrative].",
        "All parameters validated at startup via .validate()."
    ], font_pt=13.5)
    s.notes_slide.notes_text_frame.text = "What is shown: Startup parameter loading and validation. What to say: Every parameter is stored in config_defaults.json, validated for positivity/non-negativity, and labelled [ASSUMED]."

    # S10: Heading-Aware Path Planning
    s = cp.style_slide(prs, 10, "Heading-Aware Path Planning",
                       "How incoming heading alters edge cost at an intersection", "IMPLEMENTED & VERIFIED", cp.GREEN)
    cp.add_card(s, 0.55, 1.3, 12.2, 5.4, "Intersection Cost Example (q = 0.5 m/s)", [
        "Arriving at (3,3) facing East (h=0) and moving East (k=0): Δθ = 0 -> T_cont = 2.00 s, E = 5.00 J.",
        "Arriving at (3,3) facing East (h=0) and turning North (k=1): Δθ = π/2 -> T_cont = 4.17 s (5 steps), E = 8.03 J (incl. T_quant idle).",
        "Arriving facing West (h=2) and reversing East (k=0): Δθ = π -> T_cont = 5.74 s (6 steps), E = 9.75 J.",
        "Therefore A* naturally prefers straight corridors and L-routes over zig-zags."
    ], font_pt=13.5)
    s.notes_slide.notes_text_frame.text = "What is shown: Concrete numerical costs at an intersection. What to say: A 90-degree turn more than doubles continuous move time and adds >60% energy compared to going straight."

    # S11: Time-Energy Route Evaluation
    s = cp.style_slide(prs, 11, "Time-Energy Route Evaluation",
                       "Comparing routes under unified J_norm", "ILLUSTRATIVE EXAMPLE", cp.ORANGE)
    cp.add_card(s, 0.55, 1.3, 5.7, 5.4, "Comparing Two Candidate Routes", [
        "Route A (Staircase): 6 m, 5 turns -> 22.85 s, 43.93 J.",
        "Route B (L-route): 6 m, 1 turn -> 14.17 s, 32.79 J.",
        "Under J_norm = 0.5*(T/2.0) + 0.5*(E/5.0):",
        "J_norm(A) = 10.11   vs   J_norm(B) = 6.82.",
        "Note: Illustrative toy calculation; actual fleet results are in Slide 31."
    ], font_pt=13)
    s.shapes.add_picture(os.path.join(cp.IMG_DIR, "chart_staircase_vs_l.png"), Inches(6.45), Inches(1.5), width=Inches(6.35))
    s.notes_slide.notes_text_frame.text = "What is shown: Route comparison under J_norm. What to say: Route B wins decisively on both time and energy under the model."

    # S12: A* Software Workflow
    s = cp.style_slide(prs, 12, "A* Software Workflow (plan_v3)",
                       "Step-by-step execution inside python/algo.py", "IMPLEMENTED & VERIFIED", cp.GREEN)
    wf = [
        ("1. Init", "s0=(start,h0,t_start)\npq=[(h0, 0, s0)]"),
        ("2. Pop Min f", "s=(v,h,t)\nDiscard stale g"),
        ("3. Goal Check", "v==goal and\nparkable(v,t)?"),
        ("4. Expand Wait", "vfree(v,t+1)\ng += wait_cost"),
        ("5. Expand Moves", "For (w,k), q in Q\nCheck vfree, efree"),
        ("6. Push Frontier", "g2 < best[s2]?\npush(g2+h, g2, s2)"),
        ("7. Reconstruct", "Follow parent[]\nReturn path list"),
    ]
    for i, (t1, t2) in enumerate(wf):
        row, col = divmod(i, 4)
        cp.add_box(s, 0.6 + col * 3.1, 1.6 + row * 2.3, 2.8, 1.5, f"{t1}\n{t2}", fill_col=cp.BLUE if i != 2 and i != 6 else (cp.ORANGE if i == 2 else cp.GREEN), font_pt=11)
    s.notes_slide.notes_text_frame.text = "What is shown: Internal loop of plan_v3(). What to say: Standard priority-queue A* over (v, heading, step) with reservation checks before pushing neighbours."

    # S13: Reservation Table
    s = cp.style_slide(prs, 13, "Reservation Table (python/reservations.py)",
                       "Vertex, swap, edge-overlap, multi-slot, headway, start locks & parking", "IMPLEMENTED & VERIFIED", cp.GREEN)
    cp.add_card(s, 0.55, 1.3, 12.2, 5.4, "How Reservations Prevent Discrete Conflicts", [
        "v_counts[(v, t)]: prevents same-vertex occupancy.",
        "e_counts[(frozenset((u, w)), t)]: prevents opposite swaps and overlapping multi-slot edge traversals.",
        "headway_steps: extends edge/vertex lock after traversal to enforce following headway.",
        "park[v] = t_end: reserves goal indefinitely from t_end onward; parkable() ensures no later visitor.",
        "start_locks[(v, t)]: optional protection of unscheduled AGVs' start cells for D=6 steps.",
        "remove(path): reference-counted removal so repair_v3() leaves zero stale reservations."
    ], font_pt=13)
    s.notes_slide.notes_text_frame.text = "What is shown: Exact data structures inside Reservations. What to say: Using reference-counted dicts lets us both add and cleanly remove paths during local repair."

    # S14: Multi-AGV Coordination
    s = cp.style_slide(prs, 14, "Multi-AGV Coordination in Corridors",
                       "Sequential planning & wait-step resolution", "IMPLEMENTED & VERIFIED", cp.GREEN)
    cp.add_card(s, 0.55, 1.3, 12.2, 5.4, "Narrow-Corridor Conflict Resolution", [
        "AGV-1 (higher priority) plans first and reserves corridor cells (3,2)->(4,2)->(5,2) for t=2..6.",
        "AGV-2 (lower priority) needs (5,2)->(4,2)->(3,2). Opposite-swap check efree() blocks simultaneous entry.",
        "Space-Time A* for AGV-2 automatically inserts wait steps at a siding or before entry, or chooses an alternate aisle.",
        "All multi-AGV plans are independently checked by validate_fleet_paths()."
    ], font_pt=13.5)
    s.notes_slide.notes_text_frame.text = "What is shown: How sequential reservation resolves corridor conflicts. What to say: AGV-2 sees AGV-1's reservations as occupied space-time obstacles and either waits or detours."

    # S15: Priority Ordering
    s = cp.style_slide(prs, 15, "Priority Ordering Strategies",
                       "compute_priority_orders() in python/algo.py", "IMPLEMENTED & VERIFIED", cp.GREEN)
    cp.add_card(s, 0.55, 1.3, 12.2, 5.4, "Why Order Matters & Strategies Implemented", [
        "random: K deterministic shuffles (seed-controlled).",
        "longest_first: schedules longest LB routes first (18/20 = 90% on 8x8 N=10).",
        "shortest_first: schedules shortest LB routes first (15/20 = 75% on 8x8 N=10).",
        "most_constrained: orders by lowest start+goal degree first (17/20 = 85%).",
        "Observation: longest_first avoids short-route AGVs parking early in corridors needed by long routes."
    ], font_pt=13.5)
    s.notes_slide.notes_text_frame.text = "What is shown: Priority order heuristics and their measured performance. What to say: Order strongly impacts feasibility in dense maps; longest_first beat shortest_first 90% vs 75% on 8x8 N=10."

    # S16: Best-of-K Planning
    s = cp.style_slide(prs, 16, "Best-of-K Planning (best_of_k_v3)",
                       "Sampling priority orders to improve feasibility and cost", "IMPLEMENTED & VERIFIED", cp.GREEN)
    cp.add_card(s, 0.55, 1.3, 5.7, 5.4, "Workflow & Measured Benefit", [
        "Generates K priority orders -> runs prioritized_v3() on each.",
        "Evaluates every feasible fleet plan with evaluate_fleet() (J_search).",
        "8x8, N=10 (20 seeds): K=1 solves 16/20 (80%, gap 12.10%); K=10 solves 19/20 (95%, gap 7.50%).",
        "Does NOT guarantee global optimality (samples K of N! orders)."
    ], font_pt=13)
    s.shapes.add_picture(os.path.join(cp.IMG_DIR, "chart_v3_coord.png"), Inches(6.45), Inches(1.5), width=Inches(6.35))
    s.notes_slide.notes_text_frame.text = "What is shown: Best-of-K workflow and success/gap plot. What to say: K=10 raises success from 80% to 95% and reduces mean gap by 4.6 percentage points."

    # S17: Local Repair
    s = cp.style_slide(prs, 17, "Local Repair (repair_v3)",
                       "LNS-style iterative improvement in python/algo.py", "IMPLEMENTED & VERIFIED", cp.GREEN)
    cp.add_card(s, 0.55, 1.3, 12.2, 5.4, "Exact Behaviour of repair_v3()", [
        "1. Triggered after Best-of-K returns a valid incumbent fleet plan.",
        "2. Copies incumbent reservations (trial_res = res.clone()) and removes k=2 random AGVs via remove().",
        "3. Replans those k AGVs in shuffled order around the unchanged fleet.",
        "4. Validates the complete trial plan via validate_fleet_paths().",
        "5. Accepts ONLY if valid and J_search < best_c - 1e-9; failed trials leave incumbent untouched.",
        "Measured (8x8 N=10): reduced mean J_norm from 73.15 to 72.99 (gap 7.50% -> 7.28%)."
    ], font_pt=13)
    s.notes_slide.notes_text_frame.text = "What is shown: Exact step-by-step logic of repair_v3. What to say: Notice the safety invariant: cloning Reservations and running validate_fleet_paths guarantees a failed repair never corrupts the incumbent."

    # S18: Dynamic Edge-Blockage Recovery
    s = cp.style_slide(prs, 18, "Dynamic Edge-Blockage Recovery",
                       "replan_blocked_edge() — Simulation evidence (13/14 = 92.9%)", "IMPLEMENTED & VERIFIED", cp.GREEN)
    cp.add_card(s, 0.55, 1.3, 12.2, 5.4, "Actual Graph Mutation & Replanning", [
        "1. Removes blocked_edge = (u, w) in both directions from a copy of G.",
        "2. Keeps executed prefixes up to block_step and preserves unaffected AGVs' reservations.",
        "3. Replans only affected AGVs from their block_step state using plan_v3(..., t_start=cur_t).",
        "4. Verified in verify_math_and_reservations.py: 13/14 (92.9%) recovered on 8x8, N=6; 1/14 failed when no valid detour existed.",
        "Note: Simulation evidence only—not physical obstacle avoidance."
    ], font_pt=13.5)
    s.notes_slide.notes_text_frame.text = "What is shown: Dynamic edge-blockage recovery. What to say: We reproduced the 13/14 recovery claim seed-by-seed in verify_math_and_reservations.py."

    # S19: Fleet Validation
    s = cp.style_slide(prs, 19, "Independent Fleet Validation",
                       "validate_fleet_paths() in python/reservations.py", "IMPLEMENTED & VERIFIED", cp.GREEN)
    cp.add_card(s, 0.55, 1.3, 12.2, 5.4, "Discrete Conflict Prevention vs Physical Safety", [
        "validate_fleet_paths(paths, headway_steps) replays every AGV path sequentially into a fresh Reservations table.",
        "Checks: strictly increasing steps, vfree(v, s) for all occupied steps, vfree(w, t2), efree(v, w, t, dur), and parkable(v_end, t_end).",
        "Guarantees trajectories are conflict-free wrt discrete constraints.",
        "Does NOT guarantee physical collision safety (no robot footprint, swept turn radius, or sensor uncertainty)."
    ], font_pt=13.5)
    s.notes_slide.notes_text_frame.text = "What is shown: Independent post-hoc fleet validator. What to say: We never trust a plan blindly; validate_fleet_paths checks every constraint independently."

    # S20: PART F — From Software Planning to Real AGV Movement
    s = cp.style_slide(prs, 20, "From Software Planning to Real AGV Movement",
                       "End-to-end physical execution loop (Software verified; HW dispatch proposed)", "PROPOSED HW ARCHITECTURE", cp.ORANGE)
    chain = [
        ("Central Planner\n(algo.py)", cp.BLUE, False),
        ("Route Dispatch\n(Wi-Fi)", cp.NAVY, True),
        ("Onboard SBC /\nController", cp.NAVY, True),
        ("Motor Driver\n(PWM)", cp.NAVY, True),
        ("Motors &\nWheels", cp.NAVY, True),
        ("Sensors &\nOdometry", cp.NAVY, True),
        ("Telemetry\nFeedback", cp.NAVY, True),
    ]
    for i, (txt, col, dsh) in enumerate(chain):
        cp.add_box(s, 0.45 + i * 1.8, 2.2, 1.6, 1.35, txt, fill_col=col, font_pt=10, dashed=dsh)
    cp.add_card(s, 0.55, 4.1, 12.2, 2.6, "Boundary Between Implemented & Proposed", [
        "Implemented (solid blue): Central planner computes conflict-free (cell, heading, step, speed) schedules.",
        "Proposed (dashed orange border): Wireless route dispatch, onboard PID motor control, wheel odometry, and telemetry feedback.",
        "Existing Python software does NOT perform low-level PWM motor control."
    ], font_pt=13)
    s.notes_slide.notes_text_frame.text = "What is shown: Complete software-to-hardware execution loop. What to say: Clearly tell the panel that our Python code handles central planning (solid), while wireless dispatch, motor drivers, and sensor feedback are proposed hardware stages (dashed)."

    # S21: What Happens Inside Each AGV?
    s = cp.style_slide(prs, 21, "What Happens Inside Each AGV? (Proposed Onboard Logic)",
                       "10-step onboard execution cycle", "PROPOSED HW ARCHITECTURE", cp.ORANGE)
    cp.add_card(s, 0.55, 1.3, 6.0, 5.4, "Onboard Execution Steps 1–5", [
        "1. Receive assigned route (list of waypoints & speeds).",
        "2. Extract next target waypoint (w, k, t_target, q).",
        "3. Read local pose (x, y, θ) from encoders + IMU.",
        "4. Compare estimated pose against assigned route.",
        "5. Compute required linear/angular velocity command."
    ], font_pt=13)
    cp.add_card(s, 6.8, 1.3, 5.95, 5.4, "Onboard Execution Steps 6–10", [
        "6. Execute motion via motor controller (PID).",
        "7. Monitor ultrasonic/ToF obstacle sensors & battery.",
        "8. Report pose, heading, status & faults to coordinator.",
        "9. Wait in place when scheduled or not yet authorised.",
        "10. Report destination arrival & await next task."
    ], font_pt=13)
    s.notes_slide.notes_text_frame.text = "What is shown: What each AGV's onboard controller is expected to do. What to say: The central planner decides *where and when* to go; the onboard controller handles *how* to drive there safely."

    # S22: Central Coordinator vs Onboard Intelligence
    s = cp.style_slide(prs, 22, "Central Coordinator vs Onboard Intelligence",
                       "Division of responsibilities", "IMPLEMENTED + PROPOSED", cp.BLUE)
    cp.add_card(s, 0.55, 1.3, 6.0, 5.4, "Central Coordinator [Planner Implemented]", [
        "Maintains warehouse graph G=(V,E) [Implemented].",
        "Plans fleet routes & priority orders [Implemented].",
        "Checks shared Reservations & resolves conflicts [Implemented].",
        "Handles fleet-level blockage replanning [Implemented].",
        "Evaluates fleet metrics & dispatches routes [Dispatch Proposed]."
    ], font_pt=12.5)
    cp.add_card(s, 6.8, 1.3, 5.95, 5.4, "Individual AGV [Proposed Onboard]", [
        "Maintains local pose & velocity state [Proposed].",
        "Executes assigned waypoint sequence [Proposed].",
        "Reports position, heading & status [Proposed].",
        "Stops or enters safe state when instructed [Proposed].",
        "Reports unexpected obstacles & task completion [Proposed]."
    ], font_pt=12.5)
    s.notes_slide.notes_text_frame.text = "What is shown: Side-by-side responsibility split. What to say: Keeping global reservations centralised avoids distributed consensus overhead on small microcontrollers."

    # S23: Multi-AGV Communication
    s = cp.style_slide(prs, 23, "Proposed Multi-AGV Communication Protocol",
                       "Lightweight JSON telemetry over Wi-Fi (MQTT / WebSocket)", "PROPOSED HW ARCHITECTURE", cp.ORANGE)
    cp.add_card(s, 0.55, 1.3, 6.0, 5.4, "Proposed Message Fields (JSON)", [
        "agv_id (int), route_version (int), timestamp (float).",
        "current_pos (x, y), current_heading (0..3).",
        "assigned_waypoint (w, k, t_target, speed_q).",
        "status ('IDLE', 'MOVING', 'WAITING', 'ARRIVED', 'FAULT').",
        "battery_pct (if available), obstacle_flag (bool)."
    ], font_pt=13)
    cp.add_card(s, 6.8, 1.3, 5.95, 5.4, "Transport Options (Not Yet Implemented)", [
        "Wi-Fi LAN linking central Raspberry Pi 4 to AGVs.",
        "MQTT (pub/sub topics per AGV ID) or lightweight WebSocket/HTTP.",
        "Status: Communication protocol is PROPOSED; no network stack is implemented in the current Python repo."
    ], font_pt=13)
    s.notes_slide.notes_text_frame.text = "What is shown: Proposed message schema and Wi-Fi transport. What to say: Our routes are compact lists of (cell, heading, step, speed) tuples, so bandwidth needs are tiny."

    # S24: Safety and Failure Handling
    s = cp.style_slide(prs, 24, "Physical Safety and Failure Handling",
                       "Critical rule: Onboard E-stop must NOT depend on central Python or Wi-Fi", "PROPOSED HW ARCHITECTURE", cp.ORANGE)
    cp.add_card(s, 0.55, 1.3, 12.2, 5.4, "Mandatory Safety Architecture", [
        "INDEPENDENT ONBOARD SAFETY: The onboard safety controller (ESP32 / hardware relay) must stop the AGV independently of the central planner.",
        "Obstacle detection (ToF/ultrasonic/LiDAR) triggers immediate local braking; coordinator is notified afterwards.",
        "Communication loss (heartbeat timeout): AGV halts safely in current cell.",
        "Localization drift, low battery, or motor driver fault -> transition to FAULT state and trigger fleet replanning.",
        "Reservation planning prevents discrete schedule conflicts; it NEVER replaces physical safety sensors or E-stop."
    ], font_pt=13.5)
    s.notes_slide.notes_text_frame.text = "What is shown: Physical safety rules. What to say: Never rely on Wi-Fi or Python for emergency stopping. Local hardware E-stop is mandatory."

    # S25: PART G — Low-Cost Embedded Deployment Strategy
    s = cp.style_slide(prs, 25, "Low-Cost Embedded Deployment Strategy",
                       "Affordable central coordinator + lightweight onboard controllers", "PROPOSED HW ARCHITECTURE", cp.ORANGE)
    cp.add_box(s, 4.6, 1.4, 4.1, 1.2, "Central Coordinator\nRaspberry Pi 4 (4 GB / 2 GB)\nRuns algo.py + Reservations", fill_col=cp.BLUE, font_pt=11, dashed=True)
    for i in range(3):
        cp.add_box(s, 1.2 + i * 4.0, 3.6, 3.0, 1.2, f"AGV-{i+1} Onboard\nESP32 + Motor Driver\nSensors + E-Stop", fill_col=cp.NAVY, font_pt=10.5, dashed=True)
    cp.add_card(s, 0.55, 5.2, 12.2, 1.6, "Why This Strategy Scales Affordably", [
        "Heavy graph search runs once centrally on a single Pi 4; each AGV only needs a low-cost microcontroller for motion & safety.",
        "Status: Proposed architecture; physical Pi 4 / ESP32 integration has not yet been built or tested."
    ], font_pt=12.5)
    s.notes_slide.notes_text_frame.text = "What is shown: Centralised Pi 4 + multi-AGV topology. What to say: Putting the optimiser on one central Pi 4 avoids needing expensive computers on every robot."

    # S26: Raspberry Pi 4 Feasibility
    s = cp.style_slide(prs, 26, "Raspberry Pi 4 Feasibility Analysis",
                       "Static dependency & host memory check (Physical Pi 4 NOT tested)", "UNVERIFIED ON PI 4 HW", cp.ORANGE)
    cp.add_card(s, 0.55, 1.3, 6.2, 5.4, "Feasibility Matrix (Static + x86 Host Data)", [
        "Python runtime: Stdlib only (zero external deps for core planner) -> ARM64 compatible.",
        "Memory (x86 tracemalloc): 0.64 MB (8x8 N=10), 2.14 MB (12x12 N=20) -> fits easily in 2 GB / 4 GB Pi 4.",
        "A*, Reservations, Best-of-K: x86 host 12x12 N=20 = 1.92 s; Pi 4 runtime UNVERIFIED.",
        "Network / Sensors / Motor GPIO: Requires hardware integration & latency tests."
    ], font_pt=12)
    s.shapes.add_picture(os.path.join(cp.IMG_DIR, "chart_v3_scaling.png"), Inches(6.95), Inches(1.5), width=Inches(5.85))
    s.notes_slide.notes_text_frame.text = "What is shown: Raspberry Pi 4 feasibility table and x86 scaling chart. What to say: Because our core planner uses only Python stdlib and <3 MB RAM, it is ARM64-compatible, but we explicitly state that physical Pi 4 benchmarks have not been run."

    # S27: Lower-Cost Alternatives & 3-Tier Computing
    s = cp.style_slide(prs, 27, "Lower-Cost Hardware Alternatives & 3-Tier Split",
                       "Matching computing tiers to responsibilities (No invented prices)", "PROPOSED HW ARCHITECTURE", cp.ORANGE)
    cp.add_card(s, 0.55, 1.3, 3.85, 5.4, "Tier 1: Fleet Planning", [
        "Runs graph, A*, Reservations, Best-of-K.",
        "Candidates: Raspberry Pi 4 (2/4 GB) or Pi 5 (quad-core ARM64).",
        "Pi 3B+ / Zero 2 W: slower single-core Python, tight for large Best-of-K."
    ], font_pt=12)
    cp.add_card(s, 4.7, 1.3, 3.85, 5.4, "Tier 2: Onboard Execution", [
        "Waypoint tracking, Wi-Fi telemetry, pose estimation.",
        "Candidates: Pi Zero 2 W (512 MB Linux) OR handled directly by ESP32.",
        "Does NOT run fleet optimiser."
    ], font_pt=12)
    cp.add_card(s, 8.85, 1.3, 3.9, 5.4, "Tier 3: Real-Time Control", [
        "Deterministic PWM motor control, encoder interrupts, obstacle E-stop.",
        "Candidate: ESP32 microcontroller (dual-core, hardware timers, Wi-Fi).",
        "Independent of Linux scheduling."
    ], font_pt=12)
    s.notes_slide.notes_text_frame.text = "What is shown: Three-tier computing split across Pi 4, optional Pi Zero 2 W, and ESP32. What to say: Real-time motor control and E-stop belong on a deterministic microcontroller like ESP32, not Linux."

    # S28: Proposed AGV Hardware Architecture
    s = cp.style_slide(prs, 28, "Proposed Single-AGV Hardware Block Diagram",
                       "Planning, control, sensing, actuation, and safety separation", "PROPOSED HW ARCHITECTURE", cp.ORANGE)
    cp.add_box(s, 0.6, 1.5, 3.2, 1.1, "Wi-Fi Link\n<-- Central Pi 4", fill_col=cp.BLUE, font_pt=11, dashed=True)
    cp.add_box(s, 4.4, 1.5, 4.2, 1.1, "Onboard Controller\nESP32 (or Pi Zero 2 W + ESP32)", fill_col=cp.NAVY, font_pt=11, dashed=True)
    cp.add_box(s, 9.2, 1.5, 3.5, 1.1, "Hardware E-Stop\nIndependent Cut-Off", fill_col=cp.ORANGE, font_pt=11, dashed=True)
    cp.add_box(s, 0.6, 3.5, 3.8, 1.3, "Sensors\nWheel Encoders · IMU\nObstacle Sensors · Battery V/I", fill_col=cp.CYAN, font_pt=11, dashed=True)
    cp.add_box(s, 4.8, 3.5, 3.8, 1.3, "Motor Driver\nDual H-Bridge / ESC\nPWM + Dir Signals", fill_col=cp.NAVY, font_pt=11, dashed=True)
    cp.add_box(s, 9.0, 3.5, 3.7, 1.3, "Actuators\nLeft & Right Drive Motors\nDifferential Drive", fill_col=cp.NAVY, font_pt=11, dashed=True)
    cp.add_card(s, 0.6, 5.2, 12.1, 1.5, "Design Note", [
        "Generic component classes shown; specific motor/driver/sensor part numbers depend on payload mass and chassis sizing."
    ], font_pt=12)
    s.notes_slide.notes_text_frame.text = "What is shown: Hardware block diagram for one AGV. What to say: Sensors feed the onboard controller, which drives the motors while hardware E-stop can cut power independently."

    # S29: Low-Cost Deployment Workflow
    s = cp.style_slide(prs, 29, "Proposed Low-Cost Deployment Workflow",
                       "10-step bring-up and validation plan (Future Work)", "FUTURE WORK", cp.ORANGE)
    cp.add_card(s, 0.55, 1.3, 6.0, 5.4, "Steps 1–5: Software & Connectivity", [
        "1. Install Python 3.11+ & repo on central Pi 4.",
        "2. Configure warehouse graph G=(V,E).",
        "3. Register AGV IDs & initial poses.",
        "4. Start central coordinator service.",
        "5. Connect onboard ESP32/SBC controllers via Wi-Fi."
    ], font_pt=13)
    cp.add_card(s, 6.8, 1.3, 5.95, 5.4, "Steps 6–10: Hardware & Fleet Trials", [
        "6. Validate telemetry & heartbeat timeout.",
        "7. Test single-AGV waypoint tracking & turns.",
        "8. Test multi-AGV corridor & reservation compliance.",
        "9. Validate obstacle braking & hardware E-stop.",
        "10. Run repeatable benchmark & power trials."
    ], font_pt=13)
    s.notes_slide.notes_text_frame.text = "What is shown: 10-step deployment plan. What to say: This is our structured roadmap for bringing the verified planner onto physical hardware."

    # S30: PART H — Our Unique Solution
    s = cp.style_slide(prs, 30, "Our Integrated Solution & Contribution",
                       "Integration, dimensional consistency, and honest evaluation", "IMPLEMENTED & VERIFIED", cp.GREEN)
    cp.add_card(s, 0.55, 1.3, 12.2, 5.4, "Nine Integrated Pillars", [
        "1. Heading-aware route planning (s = (v, θ, t))   2. Dimensionless normalised objective J_norm.",
        "3. Exact discrete speed selection (avoiding q* rounding error)   4. Discrete reservation coordination.",
        "5. Best-of-K + priority heuristics   6. LNS local repair (repair_v3)   7. Dynamic edge-blockage recovery.",
        "8. Unified evaluation (time, energy, gap, INR proxy)   9. Stdlib-only core suited for Raspberry Pi 4.",
        "Positioning: Our contribution is the integration, verification, and transparent evaluation of these methods."
    ], font_pt=13.5)
    s.notes_slide.notes_text_frame.text = "What is shown: Summary of our integrated contribution. What to say: We combine established methods into a single verified, low-footprint framework."

    # S31: Experimental Results
    s = cp.style_slide(prs, 31, "Verified Experimental Results (v3)",
                       "Reproduced from results/v3/*.json (diff <= 8.88e-16)", "IMPLEMENTED & VERIFIED", cp.GREEN)
    cp.add_card(s, 0.55, 1.3, 5.8, 5.4, "Exact Measured Simulation Metrics", [
        "B1_dist vs B4_full (8x8_N8, n=19): +6.1489% J_norm (p_holm=1.23e-4).",
        "B1_dist vs B4_full (10x10_N14, n=19): +6.3654% J_norm (p_holm<1e-4).",
        "Best-of-K (8x8, N=10, 20 seeds): K=1 16/20 (80%, gap 12.10%) vs K=10 19/20 (95%, gap 7.50%).",
        "Priority strategies: longest_first 18/20 (90%) vs shortest_first 15/20 (75%).",
        "repair_v3: J_norm 73.15 -> 72.99; Dynamic blockage: 13/14 (92.9%)."
    ], font_pt=12.5)
    s.shapes.add_picture(os.path.join(cp.IMG_DIR, "chart_v3_ablation.png"), Inches(6.5), Inches(1.5), width=Inches(6.3))
    s.notes_slide.notes_text_frame.text = "What is shown: Exact verified experimental numbers. What to say: Every number shown here was independently reproduced in verify_experiments.py."

    # S32: What Did Not Improve?
    s = cp.style_slide(prs, 32, "What Did Not Improve? (Negative Result)",
                       "Bounded reservation pressure (kappa > 0) showed no one-shot benefit", "IMPLEMENTED & VERIFIED", cp.GREEN)
    cp.add_card(s, 0.55, 1.3, 5.7, 5.4, "Why Reporting Negative Results Matters", [
        "Tested kappa in {0.25, 0.5, 1.0, 2.0} vs kappa=0.0 (n=20 seeds).",
        "All comparisons yielded p_holm = 1.0 (no statistically significant benefit).",
        "Reason: hard reservations already block occupied edges; soft penalties can force unnecessary detours.",
        "We retain kappa=0.0 as default and report this honestly."
    ], font_pt=13)
    s.shapes.add_picture(os.path.join(cp.IMG_DIR, "chart_v3_congestion.png"), Inches(6.45), Inches(1.5), width=Inches(6.35))
    s.notes_slide.notes_text_frame.text = "What is shown: Congestion negative result chart. What to say: We did not tune parameters to manufacture a positive result; reporting negative findings prevents wasted effort."

    # S33: Current Limitations
    s = cp.style_slide(prs, 33, "Current Limitations",
                       "Clear scope of what remains unverified or future work", "NOT PHYSICALLY VALIDATED", cp.ORANGE)
    cp.add_card(s, 0.55, 1.3, 12.2, 5.4, "Limitations Stated Openly", [
        "No physical AGV calibration or physical robot trials; all physical/INR parameters are [ASSUMED].",
        "No demonstrated Raspberry Pi 4 hardware benchmark (only x86 host RAM/runtime + static ARM64 check).",
        "Point-agent discrete model: no physical footprint or swept-turning collision validation.",
        "Partial external benchmarks: Moving AI (110 runs) and SafeLog (32 runs) were 240s-guarded; POGEMA reference-only.",
        "detect_wait_for_cycles() lacks dedicated unit test coverage; Wi-Fi & motor integration remain proposed."
    ], font_pt=13.5)
    s.notes_slide.notes_text_frame.text = "What is shown: Complete list of current limitations. What to say: Being upfront about what is simulation-only vs hardware-proposed builds trust with technical reviewers."

    # S34: Final Architecture and Conclusion
    s = cp.style_slide(prs, 34, "Final Architecture & Conclusion",
                       "Bridging mathematical optimisation and affordable embedded deployment", "IMPLEMENTED + PROPOSED", cp.BLUE)
    flow_end = [
        ("Mathematical\nModel", cp.BLUE, False),
        ("Graph\nPlanner", cp.BLUE, False),
        ("Fleet\nCoordinator", cp.CYAN, False),
        ("Route\nDispatcher", cp.NAVY, True),
        ("Onboard\nAGV", cp.NAVY, True),
        ("Sensor\nFeedback", cp.NAVY, True),
        ("Fleet\nReplanning", cp.GREEN, False),
    ]
    for i, (txt, col, dsh) in enumerate(flow_end):
        cp.add_box(s, 0.45 + i * 1.8, 2.0, 1.6, 1.25, txt, fill_col=col, font_pt=10, dashed=dsh)
    cp.add_card(s, 0.55, 3.8, 12.2, 2.8, "Conclusion", [
        "Our goal is to bridge mathematically optimized multi-AGV routing with practical, affordable robotic deployment, while keeping planning and safety responsibilities clearly separated.",
        "Verified software core (27/27 tests, reproduced v3 experiments) + transparent, modular path to Raspberry Pi 4 & ESP32 deployment."
    ], font_pt=14)
    s.notes_slide.notes_text_frame.text = "What is shown: Final end-to-end architecture and conclusion. What to say: Thank you—we are ready for questions."

    out = os.path.join(cp.OUT_ROOT, "AGV_Software_Logic_Unique_Solution_and_Low_Cost_Deployment.pptx")
    prs.save(out)
    print("Saved PPT 2:", out, "slides:", len(prs.slides))


if __name__ == "__main__":
    build_ppt2()
