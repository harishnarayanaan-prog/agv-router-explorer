"""Build PPT 1: Mathematical Modelling and Optimization of Multi-AGV Routing (23 slides)."""
import json
import os
import sys
from pptx.enum.shapes import MSO_SHAPE
from pptx.util import Inches, Pt

sys.path.insert(0, os.path.dirname(__file__))
import common_pptx as cp


def build_ppt1():
    cp.generate_charts()
    abj = json.load(open(os.path.join(cp.RES_V3, "exp_abj_unified.json")))
    ef = json.load(open(os.path.join(cp.RES_V3, "exp_ef_coordination.json")))
    cs = json.load(open(os.path.join(cp.RES_V3, "exp_c_sensitivity.json")))
    ghi = json.load(open(os.path.join(cp.RES_V3, "exp_ghi_topology_blockage.json")))

    prs = cp.new_pres()

    # S1: Title
    cp.add_title_slide(
        prs,
        "Mathematical Modelling and Optimization of Multi-AGV Routing",
        "A Heading-Aware, Time-Energy-Aware Graph-Theoretic Approach to Coordinated Autonomous Vehicle Navigation",
        "Problem P11 · Team: Harish Narayanaan V, Shanmugavadivu M, Swethasri\nRepo: github.com/harishnarayanaan-prog/agv-router-explorer · Live: harishnarayanaan-prog.github.io/agv-router-explorer/",
        "What is shown: Title slide for Presentation 1 (Mathematical Modelling). What to say: Today we derive how a warehouse multi-AGV navigation problem is converted into a heading-aware, dimensionally normalised space-time optimisation problem. Why it matters: Distance-only routing misses turning delays, quadratic drag, and multi-robot conflicts. Examiner Q: Are parameters calibrated on an industrial AGV? Answer: No, all physical constants are [ASSUMED] toy parameters in simulation."
    )

    # S2: Problem Statement
    s = cp.style_slide(prs, 2, "Problem Statement: Multi-AGV Warehouse Routing",
                       "Coordinating N vehicles over shared corridors under time & energy objectives", "IMPLEMENTED & VERIFIED", cp.GREEN)
    cp.add_card(s, 0.55, 1.3, 6.0, 5.4, "Problem Definition", [
        "Given N AGVs with starts s_i, initial headings h_i0, and goals g_i on a shared warehouse.",
        "Shared aisles and intersections create vertex, swap, and following conflicts.",
        "Routes of equal distance can have vastly different turn counts, travel times, and energy.",
        "Objective: find conflict-free trajectories minimising normalised time and energy J_norm."
    ], font_pt=13.5)
    cp.add_card(s, 6.8, 1.3, 5.95, 5.4, "Inputs, Decisions & Constraints", [
        "Inputs: 4-connected graph G=(V,E), physical params [ASSUMED], weights (W_t, W_E).",
        "Decisions: discrete path, heading sequence, wait steps, and edge speed q in Q.",
        "Constraints: no vertex collisions, no opposite swaps, no overlapping edge use, valid goal parking.",
        "Scope: discrete point-agent model; not industrial safety-certified."
    ], font_pt=13.5)
    s.notes_slide.notes_text_frame.text = "What is shown: Formal statement of the multi-AGV routing problem. What to say: We must route N AGVs from starts to goals without collisions while trading off travel time and energy. Technical details: Implemented in python/algo.py (best_of_k_v3) and python/evaluation.py. Examiner Q: Do you guarantee global fleet optimality? Answer: No, prioritised planning is incomplete and suboptimal; we bound suboptimality via LB."

    # S3: Graph-Theoretic Warehouse Model
    s = cp.style_slide(prs, 3, "Graph-Theoretic Warehouse Model: G = (V, E)",
                       "build_grid(n, m, blocked) in python/algo.py", "IMPLEMENTED & VERIFIED", cp.GREEN)
    cp.add_card(s, 0.55, 1.3, 6.2, 5.4, "Discrete 4-Connected Graph", [
        "Vertices V: traversable grid cells (x, y) with obstacles/shelves removed.",
        "Directed Edges E: (v, u) with length d = 1.0 m [ASSUMED] and compass heading k in {0,1,2,3}.",
        "DIRS = [(1,0): E (0), (0,1): N (1), (-1,0): W (2), (0,-1): S (3)].",
        "Also supports general axis-aligned warehouse graphs (e.g. SafeLog Zenodo 4439404)."
    ], font_pt=13)
    # Visual grid diagram
    for r in range(4):
        for c in range(4):
            is_blk = (r == 1 and c in (1, 2))
            col = cp.MUTED if is_blk else cp.BLUE
            lbl = "BLK" if is_blk else f"({c},{3-r})"
            cp.add_box(s, 7.2 + c * 1.35, 1.5 + r * 1.25, 1.1, 0.9, lbl, fill_col=col, font_pt=10)
    s.notes_slide.notes_text_frame.text = "What is shown: 4-connected graph G=(V,E) with obstacle cells removed. What to say: Each free cell is a vertex and each corridor step is a directed edge with an explicit compass heading. Technical details: Built by build_grid() in algo.py; Moving AI and SafeLog parsers map external topologies into the exact same adjacency dict. Examiner Q: Why 4-connected instead of 8-connected? Answer: Warehouse aisles are orthogonal; 4-connected keeps turning kinematics explicit."

    # S4: AGV State Representation
    s = cp.style_slide(prs, 4, "AGV State Representation: s = (v, θ, t)",
                       "Why position alone is insufficient for turn- and collision-aware planning", "IMPLEMENTED & VERIFIED", cp.GREEN)
    cp.add_card(s, 0.55, 1.3, 12.2, 2.3, "Expanded State Tuple in plan_v3()", [
        "v in V: current cell coordinate (x, y).   θ in {0, 1, 2, 3}: current compass heading.   t in {0..t_max}: discrete time step.",
        "Heading θ is required because the cost of moving (v -> w) depends on the incoming heading θ.",
        "Time t is required so reservation checks are stationary in the time-expanded graph (no FIFO violation)."
    ], font_pt=13.5)
    cp.add_box(s, 0.8, 4.1, 3.4, 1.3, "Enter (2,2) facing East (θ=0)\nNext move North: 90° Turn!", fill_col=cp.ORANGE, font_pt=12)
    cp.add_box(s, 4.9, 4.1, 3.4, 1.3, "Enter (2,2) facing North (θ=1)\nNext move North: 0° Straight!", fill_col=cp.CYAN, font_pt=12)
    cp.add_box(s, 9.0, 4.1, 3.6, 1.3, "State space size:\n|V| × 4 headings × (t_max + 1)", fill_col=cp.NAVY, font_pt=12)
    s.notes_slide.notes_text_frame.text = "What is shown: State representation s=(v, theta, t). What to say: Two robots at the same cell (2,2) have different future costs if one faces East and one faces North. Including time t makes every transition cost fixed. Examiner Q: Does adding heading and time blow up memory? Answer: On a 12x12 grid with N=20, traced Python peak memory is only 2.14 MB."

    # S5: Heading & Turning Mathematics
    s = cp.style_slide(prs, 5, "Heading and Turning Mathematics",
                       "turn_angle(h0, h1) in python/energy_model.py", "IMPLEMENTED & VERIFIED", cp.GREEN)
    cp.add_card(s, 0.55, 1.3, 6.2, 5.4, "Turn-Angle Calculation", [
        "Headings h0, h1 in {0:E, 1:N, 2:W, 3:S} correspond to unit vectors DIRS[h].",
        "Signed step difference: delta = (h1 - h0) mod 4 in {0, 1, 2, 3}.",
        "Absolute turn angle: Δθ = {0: 0, 1: π/2, 2: π, 3: π/2}[delta] rad.",
        "delta=1 is a 90° left turn (+π/2); delta=3 is a 90° right turn (-π/2 signed, π/2 abs); delta=2 is a 180° U-turn."
    ], font_pt=13)
    cp.add_box(s, 7.2, 1.5, 2.5, 1.1, "Δ=0: Straight\nΔθ = 0 rad", fill_col=cp.CYAN, font_pt=12)
    cp.add_box(s, 10.1, 1.5, 2.5, 1.1, "Δ=1: Left 90°\nΔθ = π/2 rad", fill_col=cp.BLUE, font_pt=12)
    cp.add_box(s, 7.2, 3.1, 2.5, 1.1, "Δ=3: Right 90°\nΔθ = π/2 rad", fill_col=cp.BLUE, font_pt=12)
    cp.add_box(s, 10.1, 3.1, 2.5, 1.1, "Δ=2: U-Turn 180°\nΔθ = π rad", fill_col=cp.ORANGE, font_pt=12)
    cp.add_card(s, 7.2, 4.6, 5.4, 2.1, "Turn Indicator", [
        "I(turn) = 1 if Δθ > 0 else 0.",
        "Verified in test_energy_model.py (Tests 1, 2, 3)."
    ], font_pt=12)
    s.notes_slide.notes_text_frame.text = "What is shown: Vector-based heading and turn angle calculation. What to say: We compute the modular difference (h1-h0)%4 to classify straight, left 90°, right 90°, and 180° U-turns. Technical details: Implemented identically in turn_angle() in energy_model.py and algo.py. Examiner Q: Why treat left and right turns symmetrically? Answer: Symmetric differential-drive rotation cost; asymmetric turns could be added via signed delta."

    # S6: Movement-Time Model
    s = cp.style_slide(prs, 6, "Movement-Time Model & Discrete Quantisation",
                       "move_kinematics(h0, h1, v, params) in python/energy_model.py", "ASSUMED PARAMETERS", cp.ORANGE)
    cp.add_card(s, 0.55, 1.3, 12.2, 2.7, "Continuous Duration vs Discrete Reservation Slots", [
        "T_cont = d / q + Δθ / ω + t_stop · 1(Δθ > 0)   [seconds]",
        "Discrete reservation slots: dur_steps = max(1, ceil(T_cont / Δt)),   T_disc = dur_steps · Δt   [seconds]",
        "Quantisation slack: T_quant = T_disc - T_cont >= 0   [seconds] (AGV waits out remainder of last slot)"
    ], font_pt=14)
    cp.add_card(s, 0.55, 4.3, 6.0, 2.4, "Variables & [ASSUMED] Defaults", [
        "d = 1.0 m,  q in {0.3, 0.5, 0.7} m/s,  Δt = 1.0 s",
        "ω = 1.0 rad/s (in-place rotation rate),  t_stop = 0.6 s",
        "Simplified turn-in-place kinematics (no accel/brake curve)."
    ], font_pt=12.5)
    cp.add_card(s, 6.8, 4.3, 5.95, 2.4, "Worked 90° Turn (q = 0.5 m/s)", [
        "T_drive = 1.0/0.5 = 2.000 s;  T_rot = 1.571 s;  T_stop = 0.600 s",
        "T_cont = 4.171 s -> dur_steps = ceil(4.171) = 5 steps (5.0 s)",
        "T_quant = 5.000 - 4.171 = 0.829 s (explicitly tracked!)"
    ], font_pt=12.5)
    s.notes_slide.notes_text_frame.text = "What is shown: Movement time equation and quantisation overhead. What to say: A move takes continuous physical time T_cont, which rounds up to integer reservation slots dur_steps. Unlike v1/v2, v3 tracks T_quant explicitly. Examiner Q: Does the AGV occupy the source vertex during all dur_steps? Answer: Yes, Reservations.add reserves source v for [t, t+dur-1] and edge {v,w} for [t, t+dur-1], arriving at w at t+dur."

    # S7: Energy-Consumption Model
    s = cp.style_slide(prs, 7, "Energy-Consumption Model",
                       "move_energy() in python/energy_model.py — All constants [ASSUMED]", "ASSUMED PARAMETERS", cp.ORANGE)
    cp.add_card(s, 0.55, 1.3, 12.2, 2.2, "Physical Energy Equation (Joules)", [
        "E_move = (a0 + a2 · q²) · d  +  β · Δθ  +  γ · 1(Δθ > 0)  +  P_idle · T_quant   [J]",
        "Quadratic term a2·q² captures higher power draw at high speeds; β·Δθ and γ capture turning & restart losses."
    ], font_pt=14)
    cp.add_card(s, 0.55, 3.8, 6.0, 2.9, "[ASSUMED] Parameter Table", [
        "a0 = 3.0 J/m [ASSUMED]: base rolling energy per metre",
        "a2 = 8.0 J·s²/m³ [ASSUMED]: speed-squared coefficient",
        "β = 1.2 J/rad [ASSUMED]: rotational energy per radian",
        "γ = 0.9 J [ASSUMED]: fixed stop-start energy per turn"
    ], font_pt=12.5)
    cp.add_card(s, 6.8, 3.8, 5.95, 2.9, "Optional Extensions (Inactive by Default)", [
        "accel_energy_per_turn = 0.0 J (optional extra accel term)",
        "payload_kg = 0.0 kg, payload_j_per_kg_m = 0.0",
        "Kept at 0.0 so no uncalibrated coefficients are silently active.",
        "Model structure supported qualitatively by Jaramillo-Morales (2020)."
    ], font_pt=12.5)
    s.notes_slide.notes_text_frame.text = "What is shown: Decomposed movement energy model. What to say: Straight energy grows quadratically with speed, and turning adds proportional and fixed stop-start energy. Why it matters: All parameters are explicitly tagged [ASSUMED] in EnergyParams because no industrial AGV telemetry dataset was found. Examiner Q: Did GTernal calibrate these? Answer: No, GTernal is a miniature Robotarium robot used only as a sanity check."

    # S8: Waiting and Idle Energy
    s = cp.style_slide(prs, 8, "Waiting and Idle Energy Accounting",
                       "idle_energy() & evaluate_path() in python/energy_model.py & evaluation.py", "IMPLEMENTED & VERIFIED", cp.GREEN)
    cp.add_card(s, 0.55, 1.3, 12.2, 2.4, "Two Sources of Idle Energy", [
        "1. Explicit Wait Action: E_idle_wait = P_idle · T_wait   (where P_idle = 0.3 W [ASSUMED], T_wait = waits · Δt).",
        "2. Quantisation Slack: E_idle_quant = P_idle · T_quant   (when include_quant_idle=True, default in v3).",
        "Total AGV Energy: E_total = E_straight + E_rot + E_stop + E_idle_wait + E_idle_quant."
    ], font_pt=13.5)
    cp.add_card(s, 0.55, 4.0, 12.2, 2.7, "Time Accounting Identity (Fixed in v3)", [
        "In v1/v2, metrics()['time'] omitted waiting time and quantisation slack.",
        "In v3 (evaluate_path): T_elapsed_i = (arrival_step_i - start_step_i) · Δt = T_move_cont + T_wait + T_quant.",
        "Fleet Makespan (s) = max_i T_elapsed_i;   Sum of Completion Times (s) = sum_i T_elapsed_i."
    ], font_pt=13.5)
    s.notes_slide.notes_text_frame.text = "What is shown: Idle energy and corrected time accounting. What to say: When an AGV waits for a corridor to clear, it burns idle power P_idle. In v3 we also account for quantisation slack and ensure T_elapsed equals T_move_cont + T_wait + T_quant. Examiner Q: Why distinguish makespan from sum of completion times? Answer: Makespan measures last arrival; sum of completion times (SoC in seconds) measures total fleet time."

    # S9: Why Distance Alone Is Not Enough
    s = cp.style_slide(prs, 9, "Why Distance Alone Is Not Enough",
                       "Illustrative 6 m example [ASSUMED toy parameters]", "ILLUSTRATIVE EXAMPLE", cp.ORANGE)
    cp.add_card(s, 0.55, 1.3, 5.7, 5.4, "Distance Ties Hide Huge Costs", [
        "Both routes travel exactly 6.0 m (6 edges) at q = 0.5 m/s.",
        "Distance-only planner (B1) sees a 6 m = 6 m tie.",
        "Staircase (5 turns): T_cont = 22.85 s, E = 43.93 J.",
        "L-route (1 turn): T_cont = 14.17 s, E = 32.79 J.",
        "Note: 38% less time / 25% less energy is an illustrative toy calculation, NOT a measured warehouse result."
    ], font_pt=13)
    s.shapes.add_picture(os.path.join(cp.IMG_DIR, "chart_staircase_vs_l.png"), Inches(6.45), Inches(1.5), width=Inches(6.35))
    s.notes_slide.notes_text_frame.text = "What is shown: 6 m staircase vs L-route comparison. What to say: A distance-only planner treats both routes identically, yet the staircase makes 5 turns vs 1. Technical details: Computed from EnergyParams defaults. Examiner Q: Is 38% faster what you get on real fleets? Answer: No, that is a single-agent illustrative toy example; multi-AGV v3 ablation shows +6.15% to +6.37% J_norm penalty for B1_dist."

    # S10: Normalized Time-Energy Objective
    s = cp.style_slide(prs, 10, "Normalized Time-Energy Objective (v3 Correction)",
                       "ObjectiveConfig in python/evaluation.py", "IMPLEMENTED & VERIFIED", cp.GREEN)
    cp.add_card(s, 0.55, 1.3, 12.2, 2.5, "Dimensionless Convex Combination", [
        "v1/v2 Defect: J = w_t·T + w_e·E added seconds and joules directly (dimensionally inconsistent).",
        "v3 Correction: J_norm = W_t · (T / T_ref) + W_E · (E / E_ref),   with W_t, W_E >= 0,  W_t + W_E = 1.",
        "Nominal defaults: T_ref = 2.0 s, E_ref = 5.0 J (1 straight edge at 0.5 m/s), W_t = 0.5, W_E = 0.5."
    ], font_pt=13.5)
    cp.add_card(s, 0.55, 4.1, 12.2, 2.6, "Unified Across Search, Selection & Evaluation", [
        "When kappa = 0, plan_v3(), best_of_k_v3(), repair_v3(), and evaluate_fleet() optimise the exact same J_norm.",
        "Verified in verify_math_and_reservations.py: |J_norm - J_search| < 1e-12 across (1,0), (0,1), and (0.5,0.5).",
        "Changing W_t vs W_E smoothly shifts routes between fast/high-drag and slow/low-energy speeds."
    ], font_pt=13)
    s.notes_slide.notes_text_frame.text = "What is shown: Normalized dimensionless objective J_norm. What to say: Normalising by T_ref and E_ref makes W_t and W_E true dimensionless weights summing to 1. Crucially, v3 uses this same objective everywhere. Examiner Q: What if W_t=1, W_E=0? Answer: Pure time minimisation (picks fastest speed 0.7 m/s)."

    # S11: Speed Optimization
    s = cp.style_slide(prs, 11, "Speed Optimization: Continuous Derivation",
                       "Deriving stationary speed q* from J_norm(q)", "IMPLEMENTED & VERIFIED", cp.GREEN)
    cp.add_card(s, 0.55, 1.3, 12.2, 5.4, "Step-by-Step Calculus Derivation (Straight Travel Δθ = 0)", [
        "1. Per-edge normalised cost: J(q) = W_t · (d / (q · T_ref)) + W_E · ((a0 + a2·q²)·d / E_ref).",
        "2. Differentiate wrt q: dJ/dq = -(W_t · d)/(T_ref · q²) + (2 · a2 · W_E · d · q)/E_ref.",
        "3. Set dJ/dq = 0 and solve for q*:   q* = [ (W_t · E_ref) / (2 · a2 · W_E · T_ref) ]^(1/3).",
        "4. Second derivative d²J/dq² > 0 for q > 0, confirming strict convexity and a unique global minimum.",
        "Assumptions: W_t > 0, W_E > 0, a2 > 0, continuous q, and turn/stop terms independent of q."
    ], font_pt=13.5)
    s.notes_slide.notes_text_frame.text = "What is shown: Closed-form derivation of optimal speed q*. What to say: Because time scales as 1/q and drag energy as q^2, J(q) is strictly convex in q with a unique stationary point q*. Examiner Q: What happens if W_E = 0? Answer: q* goes to infinity, so the planner selects the maximum allowed speed in Q."

    # S12: Discrete Speed Selection
    s = cp.style_slide(prs, 12, "Discrete Speed Selection vs Rounding q*",
                       "Why plan_v3() evaluates all permitted speeds in Q = {0.3, 0.5, 0.7} m/s", "IMPLEMENTED & VERIFIED", cp.GREEN)
    cp.add_card(s, 0.55, 1.3, 5.7, 5.4, "Why Rounding q* Fails", [
        "J(q) is asymmetric because 1/q rises steeply at low q.",
        "Example (w_t=1, w_e=1, a2=8): q* = 0.397 m/s.",
        "Nearest discrete level to 0.397 is 0.3 m/s (cost 7.05/m).",
        "Actual cheapest discrete level is 0.5 m/s (cost 7.00/m)!",
        "Therefore, plan_v3() evaluates every q in Q directly (verified vs brute force in test_4)."
    ], font_pt=13)
    s.shapes.add_picture(os.path.join(cp.IMG_DIR, "chart_speed_opt.png"), Inches(6.45), Inches(1.5), width=Inches(6.35))
    s.notes_slide.notes_text_frame.text = "What is shown: Cost curve C(q) showing why rounding q* picks the wrong discrete speed. What to say: At w_e=1, q*=0.397 is closer to 0.3 than 0.5, but 0.5 is strictly cheaper. Thus our software evaluates every speed in Q directly. Examiner Q: Does that slow down A*? Answer: Q has only 3 speeds, so evaluating all 3 is negligible."

    # S13: A* Search
    s = cp.style_slide(prs, 13, "Space-Time A* Search",
                       "plan_v3() in python/algo.py", "IMPLEMENTED & VERIFIED", cp.GREEN)
    cp.add_card(s, 0.55, 1.3, 6.2, 5.4, "Best-First Search on f(s) = g(s) + h(s)", [
        "g(s): exact accumulated J_search from (start, h0, 0) to s = (v, h, t).",
        "h(s): static cost-to-go lower bound h(v, h) from cost_to_go_v3().",
        "Transitions from s: (1) wait 1 step if vfree(v, t+1); (2) move to (w, k, t+dur) for each w in g[v] and q in Q if reservation-free.",
        "Terminates at first popped goal state (goal, h, t) with parkable(goal, t)."
    ], font_pt=13)
    cp.add_box(s, 7.2, 1.5, 2.4, 0.9, "Start (0,0,0)\nf = 0 + h", fill_col=cp.NAVY, font_pt=11)
    cp.add_box(s, 10.2, 1.5, 2.4, 0.9, "Wait (0,0,1)\ng += c_wait", fill_col=cp.CYAN, font_pt=11)
    cp.add_box(s, 7.2, 3.0, 2.4, 0.9, "Move q=0.5\n(1,0,2)", fill_col=cp.BLUE, font_pt=11)
    cp.add_box(s, 10.2, 3.0, 2.4, 0.9, "Move q=0.7\n(1,0,2)", fill_col=cp.BLUE, font_pt=11)
    cp.add_box(s, 8.6, 4.6, 2.7, 0.9, "Goal (goal, h, t)\nif parkable()", fill_col=cp.GREEN, font_pt=11)
    s.notes_slide.notes_text_frame.text = "What is shown: Space-Time A* expansion and f(n)=g(n)+h(n). What to say: A* explores states in order of g+h, checking reservations before adding any transition. Note that waiting is a valid action when an intersection is busy. Examiner Q: Is A* guaranteed optimal for a single robot? Answer: Yes, given fixed reservations of earlier robots and an admissible heuristic."

    # S14: Backward Dijkstra & Cost-to-Go
    s = cp.style_slide(prs, 14, "Backward Dijkstra & Cost-to-Go Heuristic",
                       "cost_to_go_v3() in python/algo.py", "IMPLEMENTED & VERIFIED", cp.GREEN)
    cp.add_card(s, 0.55, 1.3, 12.2, 2.6, "Exact Single-Agent Static Relaxation", [
        "Initialise dist[(goal, h)] = 0.0 for all 4 headings h in {0, 1, 2, 3}; propagate backward on reversed edges.",
        "Edge weight: static_lower_bound_move_cost(hv, k) = min_{q in Q} action_move_cost(hv, k, q, pressure=0).",
        "Because wait_cost >= 0 and congestion multiplier (1 + kappa·pressure^p) >= 1, h(v, h) <= h*(v, h, t) (Admissible)."
    ], font_pt=13.5)
    cp.add_card(s, 0.55, 4.2, 12.2, 2.5, "Consistency & Scope of Guarantee", [
        "Triangle inequality h(v, h) <= c(s->s') + h(v', h') verified with 0 violations across 4 (W_t, W_E) configs.",
        "Guarantee: Optimal single-agent A* under fixed reservations — NOT global fleet optimality or completeness."
    ], font_pt=13.5)
    s.notes_slide.notes_text_frame.text = "What is shown: Backward Dijkstra heuristic and admissibility/consistency guarantees. What to say: We run Dijkstra backward once per goal to get exact static costs for all (v, heading) pairs. We must never confuse this single-agent lower bound with fleet-level optimality. Examiner Q: Why relax congestion to 0 in h? Answer: Because pressure >= 0 makes m >= 1, so pressure=0 is a guaranteed lower bound."

    # S15: Reservation Constraints
    s = cp.style_slide(prs, 15, "Reservation Constraints (python/reservations.py)",
                       "Discrete point-agent conflict prevention", "IMPLEMENTED & VERIFIED", cp.GREEN)
    cp.add_card(s, 0.55, 1.3, 6.2, 5.4, "Six Enforced Discrete Rules", [
        "Vertex occupancy: vfree(v, t) forbids two AGVs at v at step t.",
        "Opposite-swap & edge overlap: efree(u, w, t, dur) locks {u, w} for [t, t+dur+headway).",
        "Multi-slot traversal: dur = ceil(T_cont/dt) steps locked continuously.",
        "Goal parking: park[v]=t_end blocks v for all t >= t_end; parkable requires t > last_visit[v].",
        "Start locks & headway: optional add_start_locks() & headway_steps."
    ], font_pt=12.5)
    # Timeline diagram
    cp.add_box(s, 7.1, 1.5, 5.6, 0.65, "Space-Time Edge Lock Example (dur = 2, headway = 1)", fill_col=cp.NAVY, font_pt=11)
    cp.add_box(s, 7.1, 2.5, 2.6, 0.85, "AGV-1: u -> w\nt = 0..1 (dur=2)", fill_col=cp.BLUE, font_pt=11)
    cp.add_box(s, 9.8, 2.5, 1.3, 0.85, "Headway\nt = 2", fill_col=cp.ORANGE, font_pt=10)
    cp.add_box(s, 7.1, 3.7, 4.0, 0.85, "AGV-2: {u, w} BLOCKED for t = 0..2", fill_col=cp.MUTED, font_pt=11)
    cp.add_box(s, 11.2, 3.7, 1.5, 0.85, "t >= 3 FREE", fill_col=cp.GREEN, font_pt=10)
    cp.add_card(s, 7.1, 4.9, 5.6, 1.8, "Safety Disclaimer", [
        "Discrete point-agent model only: no swept turning area or physical footprint.",
        "Conflict-free wrt discrete constraints — NOT industrial safety-certified."
    ], font_pt=11.5)
    s.notes_slide.notes_text_frame.text = "What is shown: Reservation constraints and timeline. What to say: Every move locks both the source vertex and undirected edge for the full traversal duration plus optional headway. Examiner Q: Can an AGV pass through another AGV's goal after it arrives? Answer: No, goal parking reserves the cell indefinitely from arrival onward."

    # S16: Prioritized Multi-Agent Planning
    s = cp.style_slide(prs, 16, "Prioritized Multi-Agent Planning",
                       "prioritized_v3() in python/algo.py", "IMPLEMENTED & VERIFIED", cp.GREEN)
    cp.add_card(s, 0.55, 1.3, 12.2, 5.4, "Sequential Planning & Priority Order Sensitivity", [
        "AGVs are planned one by one in a given order [i_1, i_2, ..., i_N].",
        "Each AGV treats earlier AGVs' reservations as fixed obstacles and adds its own path to Reservations.",
        "If any AGV fails to find a path within t_max, prioritized_v3 returns (None, None).",
        "Why order matters: An early short-route AGV can park on or block a corridor needed by a later AGV.",
        "Remedy tested: start_reserve_steps=6 (reserving not-yet-planned starts) raised K=1 success from 22/30 & 21/30 to 30/30."
    ], font_pt=13.5)
    s.notes_slide.notes_text_frame.text = "What is shown: Sequential prioritised planning and why priority order matters. What to say: Prioritised planning scales linearly with N, unlike joint-space A*, but is incomplete because early robots can trap later ones. Examiner Q: Why not use CBS? Answer: Prioritised planning with Best-of-K and repair is fast and modular; CBS is a natural future extension."

    # S17: Best-of-K Coordination
    s = cp.style_slide(prs, 17, "Best-of-K & Priority-Order Strategies",
                       "compute_priority_orders() & best_of_k_v3() in python/algo.py", "IMPLEMENTED & VERIFIED", cp.GREEN)
    cp.add_card(s, 0.55, 1.3, 5.7, 5.4, "Deterministic Multi-Order Search", [
        "Strategies: random (K shuffles), shortest_first, longest_first, most_constrained, mixed.",
        "Every feasible fleet plan is scored by the exact unified J_search.",
        "8x8, N=10 (20 seeds): K=1 80% -> K=10 95% (mean gap 12.10% -> 7.50%).",
        "longest_first (18/20, 90%) beat shortest_first (15/20, 75%).",
        "Note: Best-of-K is NOT exhaustive over all N! permutations."
    ], font_pt=12.5)
    s.shapes.add_picture(os.path.join(cp.IMG_DIR, "chart_v3_coord.png"), Inches(6.45), Inches(1.5), width=Inches(6.35))
    s.notes_slide.notes_text_frame.text = "What is shown: Best-of-K and priority strategy results. What to say: Trying just 10 random orders raises success from 80% to 95% and cuts the mean gap from 12.1% to 7.5%. Examiner Q: Does Best-of-K guarantee finding a solution if one exists? Answer: No, it samples K out of N! orders."

    # S18: Lower-Bound Evaluation
    s = cp.style_slide(prs, 18, "Certified Lower-Bound Gap Evaluation",
                       "LB = sum_i h(s_i, h_i0) and Relative Gap = (C_PP - LB) / LB", "IMPLEMENTED & VERIFIED", cp.GREEN)
    cp.add_card(s, 0.55, 1.3, 12.2, 5.4, "Bounding Suboptimality Without Computing C_OPT", [
        "LB = sum_{i=1}^N cost_to_go_v3(start_i, h_i0): sum of independent optimal single-agent costs (CBS root cost).",
        "Because conflicts only add waits or detours, LB <= C_OPT <= C_PP for any feasible fleet plan.",
        "Therefore: (C_PP - C_OPT) / C_OPT <= (C_PP - LB) / LB.",
        "Strict conditions: (1) C_PP and LB must use the exact same objective and units; (2) computed ONLY on solved instances; (3) failed instances are reported separately (never assigned synthetic costs)."
    ], font_pt=13.5)
    s.notes_slide.notes_text_frame.text = "What is shown: Certified lower-bound gap formula and conditions. What to say: Even though computing C_OPT is NP-hard, LB gives a valid upper bound on how far our plan could possibly be from optimal. Examiner Q: Is the gap tight? Answer: It loosens as fleet density forces waits, because LB assumes zero inter-robot conflicts."

    # S19: Local Repair & Dynamic Blockage
    s = cp.style_slide(prs, 19, "Local Repair (repair_v3) & Dynamic Blockage",
                       "replan_blocked_edge() in python/algo.py", "IMPLEMENTED & VERIFIED", cp.GREEN)
    cp.add_card(s, 0.55, 1.3, 6.0, 5.4, "LNS-Style Local Repair (repair_v3)", [
        "Clone Reservations, cleanly remove k=2 random AGVs via res.remove().",
        "Replan removed AGVs in shuffled order around the remaining fleet.",
        "Validate full fleet with validate_fleet_paths() before accepting.",
        "Accept only if J_search strictly improves; failed repair leaves incumbent intact."
    ], font_pt=12.5)
    cp.add_card(s, 6.8, 1.3, 5.95, 5.4, "Dynamic Edge-Blockage Recovery", [
        "replan_blocked_edge(g, agents, paths, blocked_edge, block_step) removes the edge from G.",
        "Preserves executed prefixes up to block_step and unaffected AGV routes.",
        "Replans only affected AGVs from their block_step state.",
        "Verified: 13/14 (92.9%) recovered on 8x8, N=6 in 9.1 ms mean (simulation only)."
    ], font_pt=12.5)
    s.notes_slide.notes_text_frame.text = "What is shown: Local repair and dynamic edge-blockage recovery. What to say: Unlike fake UI-only obstacle demos, replan_blocked_edge mutates the planning graph G and replans affected agents cleanly. Examiner Q: What happened in the 1/14 failed recovery? Answer: No alternative conflict-free path existed within t_max after blocking that critical corridor."

    # S20: Experimental Results
    s = cp.style_slide(prs, 20, "Experimental Results (v3 Unified Objective)",
                       "Verified values from results/v3/*.json & results/verification/", "IMPLEMENTED & VERIFIED", cp.GREEN)
    cp.add_card(s, 0.55, 1.3, 5.8, 5.4, "Key Quantitative Findings [Assumed Params]", [
        "8x8_N8 (n=19): B1_dist +6.15% J_norm (p_holm=1.2e-4), +3.84% energy, +26.4% turns vs B4_full.",
        "10x10_N14 (n=19): B1_dist +6.37% J_norm (p_holm<1e-4); B2_turn +1.84%; B3_fixed_speed +1.36%.",
        "Sensitivity (n=15, Low->High): mean_t_move_s 95.3 s -> 121.1 s (shifts to slower speeds).",
        "Congestion (n=20): kappa > 0 gave p_holm = 1.0 (negative result)."
    ], font_pt=12.5)
    s.shapes.add_picture(os.path.join(cp.IMG_DIR, "chart_v3_ablation.png"), Inches(6.5), Inches(1.5), width=Inches(6.3))
    s.notes_slide.notes_text_frame.text = "What is shown: v3 ablation forest plot and summary numbers. What to say: Distance-first routing incurs >6% higher normalised cost and >26% more turns. All numbers were independently reproduced to 1e-15 in verify_experiments.py. Examiner Q: Why n=19 instead of 20? Answer: One seed failed, and we report paired metrics strictly on mutually solved seeds."

    # S21: Model Assumptions & Limitations
    s = cp.style_slide(prs, 21, "Model Assumptions and Limitations",
                       "Transparent boundaries of the mathematical model", "NOT PHYSICALLY VALIDATED", cp.ORANGE)
    cp.add_card(s, 0.55, 1.3, 12.2, 5.4, "Honest Limitations", [
        "Assumed physical parameters: a0, a2, β, γ, t_stop, ω, P_idle are [ASSUMED] toy values; no industrial AGV calibration.",
        "No physical robot trials: all experiments are discrete-grid simulations.",
        "Point-agent approximation: no physical footprint, swept turning area, or continuous collision geometry.",
        "Incomplete & suboptimal fleet solver: prioritised planning can fail in narrow trees (SafeLog X=0: 33% N=10, 0% N=20,40).",
        "Partial external benchmarks: Moving AI (110 runs) and SafeLog (32 runs) are 240s-guarded partial runs; POGEMA is reference-only."
    ], font_pt=13.5)
    s.notes_slide.notes_text_frame.text = "What is shown: Complete list of model assumptions and limitations. What to say: Being explicit about what is assumed and what is not validated is essential for scientific credibility. Examiner Q: What is the single biggest step to industrial readiness? Answer: Measuring real AGV power curves and adding continuous kinematic/footprint checks."

    # S22: Mathematical Contributions
    s = cp.style_slide(prs, 22, "Mathematical Contributions",
                       "Bounded, defensible research positioning", "IMPLEMENTED & VERIFIED", cp.GREEN)
    cp.add_card(s, 0.55, 1.3, 12.2, 5.4, "What This Work Contributes", [
        "Dimensionally consistent normalised time-energy objective J_norm shared identically by search, repair, and evaluation.",
        "Explicit separation of physical movement time, wait time, and quantisation slack T_quant (and quantisation idle energy).",
        "Exact discrete speed selection avoiding the q* rounding pitfall, verified against brute-force enumeration.",
        "Consistent heading-augmented backward Dijkstra lower bound LB and certified fleet gap reporting.",
        "Note: Turn-aware MAPF, energy models, and reservation tables exist in literature; our contribution is the integrated, audited formulation."
    ], font_pt=13.5)
    s.notes_slide.notes_text_frame.text = "What is shown: Summary of mathematical contributions. What to say: We do not claim to have invented A* or reservation tables; our contribution is the dimensionally clean integration, unified objective, and rigorous audit. Examiner Q: Why was fixing the dimensional mismatch important? Answer: Unnormalised w_t*T + w_e*E changes behaviour if units change from seconds/joules to minutes/kWh."

    # S23: Conclusion
    s = cp.style_slide(prs, 23, "Conclusion",
                       "Integrated mathematical framework for coordinated multi-AGV routing", "IMPLEMENTED & VERIFIED", cp.GREEN)
    cp.add_card(s, 0.55, 1.3, 12.2, 5.4, "Key Takeaways", [
        "Heading-aware Space-Time A* with discrete speed selection significantly reduces J_norm and turns vs distance-first routing under assumed toy parameters.",
        "Best-of-K (K=10) + start-cell locks + repair_v3 substantially improve feasibility and plan quality.",
        "27/27 automated tests and independent v3 experiment reproduction (diff <= 8.88e-16) confirm mathematical & code integrity.",
        "Next: See Presentation 2 for software architecture, AGV execution logic, and low-cost Raspberry Pi 4 deployment."
    ], font_pt=14)
    s.notes_slide.notes_text_frame.text = "What is shown: Final conclusion of PPT 1. What to say: We have shown how warehouse navigation becomes a clean, auditable mathematical optimisation problem. Thank you."

    out = os.path.join(cp.OUT_ROOT, "AGV_Mathematical_Modelling_and_Optimization.pptx")
    prs.save(out)
    print("Saved PPT 1:", out, "slides:", len(prs.slides))


if __name__ == "__main__":
    build_ppt1()
