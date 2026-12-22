"""Generate v3 research figures, PowerPoint presentation, and speaker notes markdown."""
import json
import math
import os
import matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt
from pptx import Presentation
from pptx.dml.color import RGBColor
from pptx.enum.shapes import MSO_SHAPE
from pptx.enum.text import PP_ALIGN
from pptx.util import Inches, Pt

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), ".."))
RES_V3 = os.path.join(ROOT, "results", "v3")
RES = os.path.join(ROOT, "results")
PRES_DIR = os.path.join(ROOT, "presentation")
IMG_DIR = os.path.join(PRES_DIR, "img")
os.makedirs(IMG_DIR, exist_ok=True)

NAVY = RGBColor(0x0D, 0x1B, 0x2A)
TEAL = RGBColor(0x00, 0x7D, 0x79)
TEAL_LIGHT = RGBColor(0x2D, 0xD4, 0xBF)
ORANGE = RGBColor(0xD9, 0x5F, 0x02)
WHITE = RGBColor(0xFF, 0xFF, 0xFF)
BG_LIGHT = RGBColor(0xF7, 0xF9, 0xFC)
TEXT_DARK = RGBColor(0x14, 0x20, 0x33)
MUTED = RGBColor(0x4B, 0x5B, 0x73)


def make_figures():
    # 1. Staircase vs L-route
    fig, ax = plt.subplots(figsize=(6.2, 3.2), dpi=200)
    ax.plot([0, 1, 1, 2, 2, 3, 3], [0, 0, 1, 1, 2, 2, 3], "-o", color="#D95F02", lw=2.5, label="Staircase: 6 m, 5 turns (22.9 s, 43.9 J)")
    ax.plot([0, 3, 3], [0, 0, 3], "-s", color="#007D79", lw=2.5, label="L-route: 6 m, 1 turn (14.2 s, 32.8 J)")
    ax.set_title("Illustrative 6 m Route Comparison [ASSUMED Toy Params]", fontsize=10, fontweight="bold")
    ax.set_xlabel("x (m)")
    ax.set_ylabel("y (m)")
    ax.set_xlim(-0.3, 3.4)
    ax.set_ylim(-0.4, 3.5)
    ax.grid(True, alpha=0.3)
    ax.legend(loc="upper left", fontsize=8)
    fig.tight_layout()
    fig.savefig(os.path.join(IMG_DIR, "fig_staircase_vs_l.png"))
    plt.close(fig)

    # 2. Speed curve + rounding warning
    fig, ax = plt.subplots(figsize=(6.2, 3.2), dpi=200)
    vs = [0.2 + 0.01 * i for i in range(66)]
    # w_t=1.0, w_e=1.0, a0=3.0, a2=8.0 -> v*=0.397, best=0.5
    cs = [1.0 / v + 1.0 * (3.0 + 8.0 * v * v) for v in vs]
    ax.plot(vs, cs, color="#0F62FE", lw=2.2, label="C(v) = 1/v + (3 + 8v^2) [w_t=1, w_e=1]")
    for v_lvl, col, lbl in [(0.3, "#D95F02", "v=0.3 (nearest to v*)"), (0.5, "#007D79", "v=0.5 (exact best)"), (0.7, "#4B5B73", "v=0.7")]:
        c_lvl = 1.0 / v_lvl + 1.0 * (3.0 + 8.0 * v_lvl * v_lvl)
        ax.scatter([v_lvl], [c_lvl], color=col, s=60, zorder=5, label=f"{lbl}: {c_lvl:.2f}")
    ax.axvline(0.39685, color="#D95F02", ls="--", lw=1.2, label="v* = 0.397 m/s")
    ax.set_title("Why Rounding v* Can Pick the Wrong Discrete Speed", fontsize=10, fontweight="bold")
    ax.set_xlabel("Speed v (m/s)")
    ax.set_ylabel("Cost per metre")
    ax.grid(True, alpha=0.3)
    ax.legend(fontsize=7.5)
    fig.tight_layout()
    fig.savefig(os.path.join(IMG_DIR, "fig_speed_curve.png"))
    plt.close(fig)

    # 3. v3 Ablation forest plot
    abj = json.load(open(os.path.join(RES_V3, "exp_abj_unified.json")))
    fig, ax = plt.subplots(figsize=(6.5, 3.3), dpi=200)
    labels, means, lows, highs = [], [], [], []
    for scen in ["8x8_N8", "10x10_N14"]:
        for c in abj["summaries"][scen]:
            labels.append(f"{scen}: {c['var']} (n={c['J_norm']['n']})")
            m = c["J_norm"]["rel_pct"]
            ref_m = c["J_norm"]["ref_mean"]
            lo = c["J_norm"]["ci_low"] / ref_m * 100.0
            hi = c["J_norm"]["ci_high"] / ref_m * 100.0
            means.append(m)
            lows.append(m - lo)
            highs.append(hi - m)
    y = list(range(len(labels)))[::-1]
    ax.errorbar(means, y, xerr=[lows, highs], fmt="o", color="#D95F02", ecolor="#0D1B2A", capsize=4)
    ax.axvline(0, color="#007D79", ls="--", lw=1.2)
    ax.set_yticks(y)
    ax.set_yticklabels(labels, fontsize=8)
    ax.set_xlabel("ΔJ_norm (%) vs B4_full (+ = baseline worse, 95% CI)")
    ax.set_title("v3 Unified Objective Ablation (Sim., Toy Params)", fontsize=10, fontweight="bold")
    ax.grid(True, axis="x", alpha=0.3)
    fig.tight_layout()
    fig.savefig(os.path.join(IMG_DIR, "fig_v3_ablation.png"))
    plt.close(fig)

    # 4. v3 Coordination strategies
    ef = json.load(open(os.path.join(RES_V3, "exp_ef_coordination.json")))
    fig, ax1 = plt.subplots(figsize=(6.5, 3.3), dpi=200)
    rows = ef["summary"]
    names = [r["strategy"].replace("_random", "") for r in rows]
    succ = [r["success_rate_pct"] for r in rows]
    gaps = [r["mean_gap_pct"] for r in rows]
    x = range(len(names))
    ax1.bar(x, succ, color="#007D79", alpha=0.85, label="Success Rate (%)")
    ax1.set_ylabel("Success Rate (%)", color="#007D79")
    ax1.set_ylim(0, 110)
    ax1.set_xticks(list(x))
    ax1.set_xticklabels(names, rotation=30, ha="right", fontsize=7.5)
    ax2 = ax1.twinx()
    ax2.plot(list(x), gaps, "-o", color="#D95F02", lw=2, label="Mean Gap (%)")
    ax2.set_ylabel("Mean Certified Gap (%)", color="#D95F02")
    ax1.set_title("Best-of-K, Priority Heuristics & Local Repair (8x8, N=10, 20 seeds)", fontsize=9.5, fontweight="bold")
    fig.tight_layout()
    fig.savefig(os.path.join(IMG_DIR, "fig_v3_coord.png"))
    plt.close(fig)

    # 5. SafeLog density
    sl = json.load(open(os.path.join(RES, "bench_safelog.json")))
    fig, ax = plt.subplots(figsize=(6.2, 3.1), dpi=200)
    for n_val, col in [(10, "#007D79"), (20, "#0F62FE"), (40, "#D95F02")]:
        sub = sorted([r for r in sl["summary"] if r["N"] == n_val and r["K"] == 10], key=lambda r: r["X"])
        ax.plot([r["X"] for r in sub], [r["success_rate_pct"] for r in sub], "-o", color=col, lw=2.2, label=f"N={n_val} (K=10)")
    ax.set_xlabel("SafeLog Graph Density Parameter X (0 = spanning tree, 20 = dense)")
    ax.set_ylabel("Success Rate (%)")
    ax.set_ylim(-5, 110)
    ax.set_title("SafeLog Graphs: Sparse Corridors (X=0) Fail Frequently", fontsize=10, fontweight="bold")
    ax.grid(True, alpha=0.3)
    ax.legend(fontsize=8)
    fig.tight_layout()
    fig.savefig(os.path.join(IMG_DIR, "fig_safelog_density.png"))
    plt.close(fig)


def add_header(slide, title_text, subtitle_text=""):
    bar = slide.shapes.add_shape(MSO_SHAPE.RECTANGLE, Inches(0), Inches(0), Inches(13.333), Inches(1.1))
    bar.fill.solid()
    bar.fill.fore_color.rgb = NAVY
    bar.line.fill.background()

    tb = slide.shapes.add_textbox(Inches(0.55), Inches(0.15), Inches(12.2), Inches(0.6))
    tf = tb.text_frame
    tf.word_wrap = True
    p = tf.paragraphs[0]
    p.text = title_text
    p.font.size = Pt(24)
    p.font.bold = True
    p.font.color.rgb = WHITE

    if subtitle_text:
        p2 = tf.add_paragraph()
        p2.text = subtitle_text
        p2.font.size = Pt(12)
        p2.font.color.rgb = TEAL_LIGHT


def add_footer(slide, slide_num, text="AGV Router Explorer (v3) · Simulation only, assumed physical parameters"):
    tb = slide.shapes.add_textbox(Inches(0.55), Inches(7.08), Inches(11.5), Inches(0.32))
    p = tb.text_frame.paragraphs[0]
    p.text = text
    p.font.size = Pt(9.5)
    p.font.color.rgb = MUTED

    tb2 = slide.shapes.add_textbox(Inches(12.1), Inches(7.08), Inches(0.75), Inches(0.32))
    p2 = tb2.text_frame.paragraphs[0]
    p2.text = str(slide_num)
    p2.alignment = PP_ALIGN.RIGHT
    p2.font.size = Pt(9.5)
    p2.font.bold = True
    p2.font.color.rgb = MUTED


def add_bullets(slide, left, top, width, height, bullets, font_size=15):
    tb = slide.shapes.add_textbox(Inches(left), Inches(top), Inches(width), Inches(height))
    tf = tb.text_frame
    tf.word_wrap = True
    for i, b in enumerate(bullets):
        p = tf.paragraphs[0] if i == 0 else tf.add_paragraph()
        p.text = "• " + b
        p.font.size = Pt(font_size)
        p.font.color.rgb = TEXT_DARK
        p.space_after = Pt(8)
    return tb


def set_notes(slide, notes_text):
    slide.notes_slide.notes_text_frame.text = notes_text


def build_presentation():
    make_figures()
    abj = json.load(open(os.path.join(RES_V3, "exp_abj_unified.json")))
    ef = json.load(open(os.path.join(RES_V3, "exp_ef_coordination.json")))
    ghi = json.load(open(os.path.join(RES_V3, "exp_ghi_topology_blockage.json")))
    gt = json.load(open(os.path.join(RES, "energy_sanity.json")))

    prs = Presentation()
    prs.slide_width = Inches(13.333)
    prs.slide_height = Inches(7.5)
    blank = prs.slide_layouts[6]

    slides_md = ["# AGV Routing Research Presentation (v3) — Slide Content & Speaker Notes\n"]

    def add_slide(num, title, subtitle, build_fn, notes):
        s = prs.slides.add_slide(blank)
        bg = s.background
        fill = bg.fill
        fill.solid()
        fill.fore_color.rgb = BG_LIGHT
        if num > 1:
            add_header(s, title, subtitle)
            add_footer(s, num)
        build_fn(s)
        set_notes(s, notes)
        slides_md.append(f"## Slide {num}: {title}\n**Subtitle:** {subtitle}\n\n**Speaker Notes:**\n{notes}\n\n---\n")

    # Slide 1
    def s1(s):
        s.background.fill.fore_color.rgb = NAVY
        tb = s.shapes.add_textbox(Inches(0.9), Inches(1.5), Inches(11.5), Inches(4.5))
        tf = tb.text_frame
        tf.word_wrap = True
        p = tf.paragraphs[0]
        p.text = "RAMANUJAN MATHMODE'2026  ·  PROBLEM P11"
        p.font.size = Pt(14)
        p.font.bold = True
        p.font.color.rgb = TEAL_LIGHT

        p2 = tf.add_paragraph()
        p2.text = "Turn-, Speed-, and Energy-Aware Multi-AGV Fleet Routing"
        p2.font.size = Pt(36)
        p2.font.bold = True
        p2.font.color.rgb = WHITE
        p2.space_before = Pt(14)

        p3 = tf.add_paragraph()
        p3.text = "Heading-Augmented Space-Time A*, Reservation Coordination, Best-of-K, and Honest Model Evaluation"
        p3.font.size = Pt(18)
        p3.font.color.rgb = RGBColor(0xCB, 0xD5, 0xE1)
        p3.space_before = Pt(12)

        p4 = tf.add_paragraph()
        p4.text = "Team: HARISH NARAYANAAN V · SHANMUGAVADIVU M · SWETHASRI\nExplorer: harishnarayanaan-prog.github.io/agv-router-explorer/\n3D Demo: harishnarayanaan-prog.github.io/agv-router-mathmode/"
        p4.font.size = Pt(13)
        p4.font.color.rgb = WHITE
        p4.space_before = Pt(28)

    add_slide(1, "Turn-, Speed-, and Energy-Aware Multi-AGV Fleet Routing", "Title Slide", s1,
        "Introduce the research project (Problem P11): we study multi-AGV routing in discrete warehouse grids where turns, speed choices, and collision-free reservations all matter. Emphasise upfront that physical parameters are assumed toy defaults in simulation, and that our contribution is an integrated, auditable software framework.")

    # Slide 2
    def s2(s):
        add_bullets(s, 0.6, 1.4, 5.5, 5.2, [
            "Distance-only planners treat all shortest paths as equal.",
            "Every 90° turn forces deceleration, rotation, and restart—costing time and energy.",
            "Speed creates a trade-off: faster travel reduces time but increases quadratic drag (a2·q²).",
            "Multiple AGVs sharing narrow aisles must avoid vertex, swap, and follow conflicts.",
            "Illustrative 6 m example (assumed params): 5-turn staircase takes 22.9 s & 43.9 J vs 1-turn L-route 14.2 s & 32.8 J."
        ])
        s.shapes.add_picture(os.path.join(IMG_DIR, "fig_staircase_vs_l.png"), Inches(6.3), Inches(1.5), width=Inches(6.5))

    add_slide(2, "The Real Problem: Why Shortest Distance Is Insufficient", "Turning, speed, energy, and multi-AGV conflicts", s2,
        "Explain why Manhattan distance is blind to turns. Walk through the 6-metre grid example: both paths have 6 edges, so distance-only planning sees a tie. Under our assumed toy parameters (v=0.5 m/s, t_stop=0.6 s, omega=1 rad/s), the 5-turn staircase takes 22.85 s and 43.93 J, whereas the 1-turn L-route takes 14.17 s and 32.79 J. Explicitly note this 38% time / 25% energy figure is an illustrative toy calculation, not a measured warehouse result.")

    # Slide 3
    def s3(s):
        add_bullets(s, 0.6, 1.4, 12.0, 5.3, [
            "Turning-aware MAPF exists in literature (e.g., heading-augmented state spaces & kinematic constraints).",
            "Energy-aware AGV routing exists (straight + rotational power models, e.g. Jaramillo-Morales et al., 2020).",
            "Reservation-based prioritised planning (Silver, 2005) and CBS root lower bounds are well-established.",
            "Bounded gap addressed here: an integrated, dimensionally consistent open-source framework combining heading-augmented Space-Time A*, discrete speed selection, Best-of-K + local repair, dynamic edge-blockage replanning, and transparent assumption reporting.",
            "We do NOT claim worldwide novelty ('first') or industrial AGV calibration."
        ], font_size=16)

    add_slide(3, "Research Gap & Literature Positioning", "Building honestly on established MAPF and robotics foundations", s3,
        "Position our work accurately for a research audience. Turn-aware MAPF, energy-aware mobile robot routing, and reservation tables already exist in the literature. Our contribution is the specific integration, dimensional correction of the time-energy objective, reproducible benchmark evaluation (Moving AI, SafeLog), and honest reporting of negative results and assumed parameters.")

    # Slide 4
    def s4(s):
        steps = [
            ("1. Warehouse Graph", "4-connected G=(V,E)"),
            ("2. Heading State", "(v, heading, step)"),
            ("3. Kinematics & Energy", "T_cont, T_disc, E_move"),
            ("4. Normalised Cost", "J_norm = Wt(T/Tref)+WE(E/Eref)"),
            ("5. Space-Time A*", "Exact LB heuristic h(v,h)"),
            ("6. Reservations", "Vertex, edge, headway, park"),
            ("7. Best-of-K & Repair", "Priority orders + LNS"),
            ("8. Unified Eval", "Metrics, gap, INR proxy"),
        ]
        for idx, (t1, t2) in enumerate(steps):
            row, col = divmod(idx, 4)
            x = 0.6 + col * 3.1
            y = 1.6 + row * 2.2
            box = s.shapes.add_shape(MSO_SHAPE.ROUNDED_RECTANGLE, Inches(x), Inches(y), Inches(2.8), Inches(1.5))
            box.fill.solid()
            box.fill.fore_color.rgb = TEAL if idx % 2 == 0 else NAVY
            box.line.fill.background()
            tf = box.text_frame
            tf.word_wrap = True
            p = tf.paragraphs[0]
            p.text = t1
            p.font.size = Pt(15)
            p.font.bold = True
            p.font.color.rgb = WHITE
            p2 = tf.add_paragraph()
            p2.text = t2
            p2.font.size = Pt(12)
            p2.font.color.rgb = BG_LIGHT
            p2.space_before = Pt(6)

    add_slide(4, "Proposed Integrated Framework", "End-to-end architecture from graph construction to unified evaluation", s4,
        "Walk through the 8-stage pipeline. Crucially, in v3, stages 4, 5, 7, and 8 all share the exact same unified objective function in python/evaluation.py, eliminating the planner-vs-evaluator mismatch found during our audit.")

    # Slide 5
    def s5(s):
        add_bullets(s, 0.6, 1.35, 6.2, 5.4, [
            "Graph G = (V, E), edge length d = 1.0 m [ASSUMED], headings {0:E, 1:N, 2:W, 3:S}.",
            "State s = (v, θ, t); turn angle Δθ ∈ {0, π/2, π}.",
            "T_cont = d/q + Δθ/ω + t_stop·1[Δθ>0]  (s);  dur = ceil(T_cont/Δt),  T_quant = dur·Δt - T_cont.",
            "E_move = (a0 + a2·q²)·d + β·Δθ + γ·1[Δθ>0] + P_idle·T_quant  (J).",
            "Dimensionless Normalised Objective: J_norm = W_t·(T/T_ref) + W_E·(E/E_ref),  W_t + W_E = 1.",
            "Worked 90° turn (q=0.5 m/s): T_cont = 2 + 1.571 + 0.6 = 4.171 s -> dur=5 steps (T_quant=0.829 s); E = 5 + 1.885 + 0.9 + 0.249 = 8.034 J."
        ], font_size=14)
        add_bullets(s, 7.1, 1.35, 5.6, 5.4, [
            "Symbols & Units [all defaults ASSUMED]:",
            "q ∈ {0.3, 0.5, 0.7} m/s (forward speed)",
            "ω = 1.0 rad/s, t_stop = 0.6 s, Δt = 1.0 s",
            "a0 = 3.0 J/m, a2 = 8.0 J·s²/m³",
            "β = 1.2 J/rad, γ = 0.9 J, P_idle = 0.3 W",
            "T_ref = 2.0 s, E_ref = 5.0 J, W_t = W_E = 0.5"
        ], font_size=14)

    add_slide(5, "Mathematical Model & Dimensional Consistency", "Normalised time–energy objective and quantisation accounting", s5,
        "Explain how we fixed the dimensional inconsistency (adding seconds to joules) by normalising with T_ref=2.0 s and E_ref=5.0 J so W_t + W_E = 1 are dimensionless. Walk through the worked 90-degree turn example: T_cont=4.171 s rounds up to 5 discrete steps (T_quant=0.829 s), and we explicitly account for idle energy during T_quant.")

    # Slide 6
    def s6(s):
        add_bullets(s, 0.6, 1.4, 5.6, 5.3, [
            "For straight travel (Δθ = 0), effective weights w_t = W_t/T_ref, w_e = W_E/E_ref:",
            "C(q) = w_t/q + w_e·(a0 + a2·q²).",
            "Set dC/dq = -w_t/q² + 2·a2·w_e·q = 0  =>  q* = (w_t / (2·a2·w_e))^(1/3).",
            "Assumptions: positive weights & a2, continuous q, no accel/braking limits.",
            "Discrete selection: rounding q* can pick the wrong level! Example (w_t=1, w_e=1): q*=0.397 m/s (nearest 0.3), but C(0.5)=7.00 < C(0.3)=7.05.",
            "Therefore, we evaluate every permitted speed in Q directly."
        ], font_size=14)
        s.shapes.add_picture(os.path.join(IMG_DIR, "fig_speed_curve.png"), Inches(6.4), Inches(1.5), width=Inches(6.4))

    add_slide(6, "Speed Optimisation Derivation & Discrete Selection", "Continuous calculus vs exact evaluation of allowed speeds", s6,
        "Derive q* step by step on the board/slide. Point out why the asymmetric 1/q term makes rounding q* unreliable: at w_t=1, w_e=1, q*=0.397 is closer to 0.3 than 0.5, yet 0.5 is cheaper (7.00 vs 7.05). Our code evaluates all allowed speeds in Q directly, verified against brute-force enumeration in test_energy_model.py.")

    # Slide 7
    def s7(s):
        add_bullets(s, 0.6, 1.4, 12.0, 5.3, [
            "Space-Time A* plans each AGV sequentially against a reservation table (python/reservations.py).",
            "Constraints enforced: vertex occupancy (v, t), undirected edge/swap lock across [t, t+dur), configurable headway_steps, goal parking park[v]=t, and optional start-cell protection (D=6 steps).",
            "Heuristic: backward Dijkstra h(v, θ) over static lower-bound move costs—admissible & consistent (0 violations in 14,400 checks).",
            "Best-of-K & Local Repair: tries K priority orders (random, shortest/longest/most-constrained first) and LNS repair_v3 using the exact same J_search.",
            "3-AGV example: AGV-1 reserves direct L-route; AGV-2 waits 1 step to clear shared corridor; AGV-3 takes alternate aisle—all verified conflict-free by validate_fleet_paths()."
        ], font_size=15)

    add_slide(7, "Multi-AGV Coordination & Guarantees", "Reservations, Best-of-K, local repair, and what is (not) guaranteed", s7,
        "Distinguish three guarantees clearly: (1) Single-agent A* is optimal given fixed earlier reservations; (2) Prioritised planning is NOT globally optimal or complete; (3) Reservations guarantee conflict-free trajectories only wrt the discrete point-agent model, not continuous swept-area geometry.")

    # Slide 8
    def s8(s):
        add_bullets(s, 0.6, 1.4, 12.0, 5.3, [
            "Modular Python architecture: energy_model.py, cost_model.py, reservations.py, evaluation.py, algo.py, benchmark_runner.py.",
            "27 automated unit & integration tests (test_*.py) — all 27 pass in 0.47 s.",
            "Wait-for cycle detection (detect_wait_for_cycles) and event-triggered edge-blockage replanning (replan_blocked_edge).",
            "7-page responsive static website (HTML/CSS/JS, inline SVG, light/dark mode) + live 3D interactive demo (agv-router-mathmode).",
            "All parameters stored in config_defaults.json and visibly tagged [ASSUMED]."
        ], font_size=15)

    add_slide(8, "Software Architecture & Verification", "Clean modular design backed by 27 passing tests", s8,
        "Show how the audit led us to separate energy, cost, reservations, and evaluation into dedicated modules so that search, repair, and reporting can never drift out of sync.")

    # Slide 9
    def s9(s):
        add_bullets(s, 0.6, 1.4, 12.0, 5.3, [
            "Synthetic grids: 8x8 (N=8, 10), 10x10 (N=14), 12x12 scaling (N=2..20), 14x9 warehouse aisle.",
            "Moving AI MAPF (ODC-By): empty-16-16, random-32-32-10, room-32-32-4, warehouse-10-20-10-2-1; 4-connected reference verified (6=6, 16=16, 26=26, 174=174).",
            "SafeLog Warehouse Graphs (Zenodo 4439404, CC-BY 4.0): X ∈ {0, 5, 10, 15, 20}, N ∈ {10, 20, 40}.",
            "POGEMA: metric definitions only (SoC, CSR) — simulator NOT executed.",
            "Baselines: B1 (distance-first), B2 (turn-aware), B3 (fixed speed 0.5 m/s), B4 (full unified), evaluated by identical physical evaluator; paired stats with 95% t-CI & Holm correction."
        ], font_size=15)

    add_slide(9, "Experimental Methodology", "Datasets, baselines, metrics, and statistical rigour", s9,
        "Explain our statistical discipline: paired seeds, 95% t-intervals, Holm-Bonferroni correction, separate reporting of success counts vs conditional quality metrics (avoiding survivorship bias), and explicit labelling of time-guarded partial runs.")

    # Slide 10
    def s10(s):
        add_bullets(s, 0.6, 1.35, 5.8, 5.4, [
            f"v3 Unified Ablation (8x8_N8, n=19): B1_dist is +6.15% worse J_norm (p_holm=1.2e-4), +3.84% energy, +26.4% turns vs B4_full.",
            "10x10_N14 (n=19): B1_dist is +6.37% worse J_norm (p_holm<1e-4); B2_turn +1.84%; B3_fixed_speed +1.36%.",
            f"Dynamic edge blockage (8x8, N=6): {ghi['exp_i_dynamic_blockage']['recovered']}/{ghi['exp_i_dynamic_blockage']['attempted']} ({ghi['exp_i_dynamic_blockage']['recovery_rate_pct']:.1f}%) recovered in {ghi['exp_i_dynamic_blockage']['mean_replan_time_s']*1000:.1f} ms mean.",
            "Moving AI (Full_K10, partial): 10/10 on empty-16-16 & random-32-32-10 (gap 0.12%–3.81%); 5/5 on warehouse N=5,10 (gap ≤0.03%).",
            "SafeLog (K=10): X=0 tree fails often (33% N=10, 0% N=20,40); X≥5 reaches 100%."
        ], font_size=13.5)
        s.shapes.add_picture(os.path.join(IMG_DIR, "fig_safelog_density.png"), Inches(6.5), Inches(1.5), width=Inches(6.3))

    add_slide(10, "Experimental Results (v3 Corrected & Benchmarks)", "Sample counts, 95% CIs, and honest failure reporting", s10,
        "Walk through the SafeLog density plot: sparse spanning-tree corridors (X=0) lack passing places, causing prioritised planning to fail frequently (33% at N=10, 0% at N=20,40), whereas adding cross-aisles (X>=5) jumps success to 100%. Never hide failed instances.")

    # Slide 11
    def s11(s):
        add_bullets(s, 0.6, 1.35, 5.7, 5.4, [
            "Turn awareness + speed choice both yield statistically significant J_norm & energy reductions.",
            "Best-of-K (8x8, N=10, 20 seeds): K=1 solves 80% (gap 12.1%); K=10 solves 95% (gap 7.5%); repair_v3 further lowers J_norm (73.15 -> 72.99).",
            "Start-cell reservation (D=6, K=1): raised 8x8_N10 & 10x10_N14 from 22/30 & 21/30 to 30/30.",
            "NEGATIVE RESULT — Congestion (κ > 0): even with corrected bounded reservation_pressure in [0,1], κ ∈ {0.25..2.0} gave NO significant benefit (p_holm = 1.0).",
            "Exploratory lifelong test (n=3 seeds): underpowered; no throughput benefit claimed."
        ], font_size=13.5)
        s.shapes.add_picture(os.path.join(IMG_DIR, "fig_v3_ablation.png"), Inches(6.4), Inches(1.4), width=Inches(6.4))

    add_slide(11, "Ablation & Important Negative Findings", "What actually helps—and what did not", s11,
        "Highlight both positive and negative results honestly. Turn awareness, speed selection, Best-of-K, start-cell reservation, and local repair all help measurably. By contrast, the congestion pressure term showed no benefit in one-shot planning even after fixing the density formula.")

    # Slide 12
    def s12(s):
        add_bullets(s, 0.6, 1.35, 5.8, 5.4, [
            "cost_model.py separates: Physical Energy (J) -> Electrical Energy (kWh = J/3.6e6) -> Electricity Cost (INR) -> Battery Wear Proxy (INR) -> Time Cost (INR).",
            "Illustrative tariffs [ASSUMED]: ₹8/kWh electricity, ₹120/robot-hr operating time.",
            "v3 8x8_N8 mean per-run cost: B4_full ₹0.92 vs B1_dist ₹1.02 (+10.9%, dominated by time cost).",
            f"GTernal sanity check (arXiv:2603.13908, MIT): velocity features explain {gt['train_r2']*100:.1f}% train / {gt['test_trial6_r2']*100:.1f}% test R²; base power P0 is {gt['P0_share_of_mean_test']*100:.1f}% of mean power.",
            "GTernal is a miniature robot—NOT a calibration of our AGV parameters."
        ], font_size=14)
        s.shapes.add_picture(os.path.join(IMG_DIR, "fig_v3_coord.png"), Inches(6.5), Inches(1.5), width=Inches(6.3))

    add_slide(12, "Energy & Operating-Cost Model + Sanity Check", "Separating physical energy, kWh, and illustrative INR costs", s12,
        "Explain why we separate joules, kWh, electricity cost, and operating-time cost: at ₹8/kWh, electricity for a few hundred joules is tiny compared to ₹120/hr robot operating time. Also present the GTernal Robotarium sanity check honestly: base power dominates (95.7%), and it is a different robot.")

    # Slide 13
    def s13(s):
        add_bullets(s, 0.6, 1.4, 12.0, 5.3, [
            "Assumed physical parameters: a0, a2, β, γ, t_stop, ω are [ASSUMED] toy values; no industrial AGV telemetry dataset available.",
            "Discrete point-agent model: no physical footprint, swept turning area, or continuous collision geometry (not industrial safety-certified).",
            "Incomplete & suboptimal planner: prioritised planning can deadlock in narrow corridors; Best-of-K & repair do not guarantee global optimality.",
            "Congestion term negative result: reservation pressure did not improve one-shot plans.",
            "Future work: real AGV dynamometer/battery calibration, continuous-time/kinematic CBS, and full 20+ seed lifelong throughput evaluation."
        ], font_size=15)

    add_slide(13, "Limitations & Future Work", "Clear boundaries on what this simulation establishes", s13,
        "Be completely transparent about every limitation. Never claim real-world energy savings, industrial safety certification, or global optimality.")

    # Slide 14
    def s14(s):
        add_bullets(s, 0.6, 1.4, 8.2, 5.2, [
            "Contribution: an integrated, dimensionally consistent software framework for turn-aware, speed-selective, energy-model-based multi-AGV routing.",
            "Combines heading-augmented Space-Time A*, reservation coordination, Best-of-K priority strategies, LNS local repair, and dynamic blockage replanning.",
            "Audited & verified: 27 passing tests, 4-connected Moving AI checks, SafeLog density analysis, and honest reporting of negative results.",
            "Interactive tools: 7-page static Explorer + live 3D web simulator."
        ], font_size=15)
        qr_site = os.path.join(ROOT, "docs", "qr_site.png")
        qr_demo = os.path.join(ROOT, "docs", "qr_demo.png")
        if os.path.exists(qr_site):
            s.shapes.add_picture(qr_site, Inches(9.3), Inches(1.6), width=Inches(2.8))
            tb = s.shapes.add_textbox(Inches(9.3), Inches(4.5), Inches(2.8), Inches(0.4))
            tb.text_frame.paragraphs[0].text = "Explorer Website"
            tb.text_frame.paragraphs[0].alignment = PP_ALIGN.CENTER
            tb.text_frame.paragraphs[0].font.size = Pt(11)
        if os.path.exists(qr_demo):
            s.shapes.add_picture(qr_demo, Inches(9.3), Inches(4.9), width=Inches(1.8))

    add_slide(14, "Conclusion & Project Contribution", "Integrated, auditable multi-AGV routing framework", s14,
        "Deliver the exact research positioning statement: we built and evaluated an integrated framework combining heading-augmented search, discrete speed selection, reservations, Best-of-K, and local repair, with full transparency on assumptions and negative results.")

    # Slide 15
    def s15(s):
        add_bullets(s, 0.6, 1.4, 12.0, 5.4, [
            "Stern et al. (2019). Multi-Agent Pathfinding: Definitions, Variants, and Benchmarks. SoCS. (Moving AI MAPF, ODC-By).",
            "Hvězda, Rybecký, Kulich, & Přeučil (2018). Context-Aware Route Planning for Automated Warehouses. IEEE ITSC, doi:10.1109/ITSC.2018.8569712. (SafeLog Zenodo 4439404, CC-BY 4.0).",
            "Skrynnik et al. (2024). POGEMA: A Benchmark Platform for Cooperative Multi-Agent Pathfinding. NeurIPS Datasets & Benchmarks. (Metric definitions only — not run).",
            "Jaramillo-Morales et al. (2020). Energy estimation for differential drive mobile robots on straight and rotational trajectories. IJARS, doi:10.1177/1729881420909654.",
            "Abdelmeguid & Hasan (2026). Data-Driven Power Prediction for GTernal Mobile Robots. arXiv:2603.13908 (preprint, MIT Licence; sanity check only).",
            "Silver (2005). Cooperative Pathfinding. AIIDE. (Prioritised Space-Time A* & reservation tables)."
        ], font_size=13)

    add_slide(15, "References", "Verified datasets and foundational literature", s15,
        "Review all citations: Moving AI (ODC-By), SafeLog (CC-BY 4.0), POGEMA (metrics only), Jaramillo-Morales (power model structure), GTernal (sanity check only, MIT), and Silver (2005) for reservation-based cooperative pathfinding.")

    out_pptx = os.path.join(PRES_DIR, "AGV_Routing_Research_Presentation_v3.pptx")
    prs.save(out_pptx)
    with open(os.path.join(PRES_DIR, "SLIDE_CONTENT_AND_SPEAKER_NOTES.md"), "w", encoding="utf-8") as f:
        f.write("\n".join(slides_md))
    print("Saved:", out_pptx)


if __name__ == "__main__":
    build_presentation()
