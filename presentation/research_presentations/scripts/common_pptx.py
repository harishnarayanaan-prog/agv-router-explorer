"""Shared theme, chart generation, and slide helpers for PPT 1 and PPT 2."""
import json
import os
import matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt
from pptx import Presentation
from pptx.dml.color import RGBColor
from pptx.enum.shapes import MSO_SHAPE
from pptx.enum.text import PP_ALIGN
from pptx.util import Inches, Pt

REPO_ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), "..", "..", ".."))
RES_V3 = os.path.join(REPO_ROOT, "results", "v3")
RES = os.path.join(REPO_ROOT, "results")
OUT_ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), ".."))
IMG_DIR = os.path.join(OUT_ROOT, "img")
os.makedirs(IMG_DIR, exist_ok=True)

NAVY = RGBColor(0x0D, 0x1B, 0x2A)
BLUE = RGBColor(0x0F, 0x62, 0xFE)
CYAN = RGBColor(0x00, 0x7D, 0x79)
TEAL_LIGHT = RGBColor(0x2D, 0xD4, 0xBF)
ORANGE = RGBColor(0xD9, 0x5F, 0x02)
GREEN = RGBColor(0x19, 0x80, 0x38)
WHITE = RGBColor(0xFF, 0xFF, 0xFF)
BG_LIGHT = RGBColor(0xF7, 0xF9, 0xFC)
CARD_BG = RGBColor(0xFF, 0xFF, 0xFF)
BORDER_COL = RGBColor(0xCB, 0xD5, 0xE1)
TEXT_DARK = RGBColor(0x14, 0x20, 0x33)
MUTED = RGBColor(0x4B, 0x5B, 0x73)


def generate_charts():
    """Generate all data-driven figures from actual v3/v2 JSONs."""
    # 1. Staircase vs L-route (Illustrative toy params)
    fig, ax = plt.subplots(figsize=(5.8, 3.2), dpi=200)
    ax.plot([0, 1, 1, 2, 2, 3, 3], [0, 0, 1, 1, 2, 2, 3], "-o", color="#D95F02", lw=2.5,
            label="Staircase: 6 m, 5 turns (22.85 s, 43.93 J)")
    ax.plot([0, 3, 3], [0, 0, 3], "-s", color="#007D79", lw=2.5,
            label="L-route: 6 m, 1 turn (14.17 s, 32.79 J)")
    ax.set_title("Illustrative 6 m Route Comparison [ASSUMED Toy Params]", fontsize=9.5, fontweight="bold")
    ax.set_xlabel("x (m)")
    ax.set_ylabel("y (m)")
    ax.set_xlim(-0.3, 3.4)
    ax.set_ylim(-0.4, 3.5)
    ax.grid(True, alpha=0.3)
    ax.legend(loc="upper left", fontsize=7.8)
    fig.tight_layout()
    fig.savefig(os.path.join(IMG_DIR, "chart_staircase_vs_l.png"))
    plt.close(fig)

    # 2. Speed curve + discrete selection
    fig, ax = plt.subplots(figsize=(5.8, 3.2), dpi=200)
    vs = [0.2 + 0.01 * i for i in range(66)]
    cs = [1.0 / v + 1.0 * (3.0 + 8.0 * v * v) for v in vs]
    ax.plot(vs, cs, color="#0F62FE", lw=2.2, label="C(q) = 1/q + (3 + 8q^2) [w_t=1, w_e=1]")
    for v_lvl, col, lbl in [(0.3, "#D95F02", "q=0.3 (nearest to q*)"), (0.5, "#007D79", "q=0.5 (exact best)"), (0.7, "#4B5B73", "q=0.7")]:
        c_lvl = 1.0 / v_lvl + 1.0 * (3.0 + 8.0 * v_lvl * v_lvl)
        ax.scatter([v_lvl], [c_lvl], color=col, s=60, zorder=5, label=f"{lbl}: {c_lvl:.2f}")
    ax.axvline(0.39685, color="#D95F02", ls="--", lw=1.2, label="q* = 0.397 m/s")
    ax.set_title("Continuous q* vs Exact Discrete Speed Selection", fontsize=9.5, fontweight="bold")
    ax.set_xlabel("Speed q (m/s)")
    ax.set_ylabel("Per-metre weighted cost")
    ax.grid(True, alpha=0.3)
    ax.legend(fontsize=7.3)
    fig.tight_layout()
    fig.savefig(os.path.join(IMG_DIR, "chart_speed_opt.png"))
    plt.close(fig)

    # 3. v3 Ablation forest plot
    abj = json.load(open(os.path.join(RES_V3, "exp_abj_unified.json")))
    fig, ax = plt.subplots(figsize=(6.2, 3.2), dpi=200)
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
    ax.set_yticklabels(labels, fontsize=7.8)
    ax.set_xlabel("ΔJ_norm (%) vs B4_full (+ = baseline worse, 95% CI)")
    ax.set_title("v3 Unified Objective Ablation [Sim., Assumed Params]", fontsize=9.5, fontweight="bold")
    ax.grid(True, axis="x", alpha=0.3)
    fig.tight_layout()
    fig.savefig(os.path.join(IMG_DIR, "chart_v3_ablation.png"))
    plt.close(fig)

    # 4. Coordination strategies
    ef = json.load(open(os.path.join(RES_V3, "exp_ef_coordination.json")))
    fig, ax1 = plt.subplots(figsize=(6.2, 3.2), dpi=200)
    rows = ef["summary"]
    names = [r["strategy"].replace("_random", "") for r in rows]
    succ = [r["success_rate_pct"] for r in rows]
    gaps = [r["mean_gap_pct"] for r in rows]
    x = list(range(len(names)))
    ax1.bar(x, succ, color="#007D79", alpha=0.85, label="Success Rate (%)")
    ax1.set_ylabel("Success Rate (%)", color="#007D79")
    ax1.set_ylim(0, 112)
    ax1.set_xticks(x)
    ax1.set_xticklabels(names, rotation=28, ha="right", fontsize=7.2)
    ax2 = ax1.twinx()
    ax2.plot(x, gaps, "-o", color="#D95F02", lw=2, label="Mean Gap (%)")
    ax2.set_ylabel("Mean Certified Gap (%)", color="#D95F02")
    ax1.set_title("Best-of-K, Priority Orders & Repair (8x8, N=10, 20 seeds)", fontsize=9.3, fontweight="bold")
    fig.tight_layout()
    fig.savefig(os.path.join(IMG_DIR, "chart_v3_coord.png"))
    plt.close(fig)

    # 5. Congestion negative result
    cong = json.load(open(os.path.join(RES_V3, "exp_d_congestion.json")))
    fig, ax = plt.subplots(figsize=(5.8, 3.0), dpi=200)
    ks = [c["kappa"] for c in cong["comparisons"]]
    rels = [c["rel_pct"] for c in cong["comparisons"]]
    ax.bar([str(k) for k in ks], rels, color="#4B5B73", alpha=0.8)
    ax.axhline(0, color="#007D79", ls="--", lw=1.2)
    ax.set_xlabel("Congestion multiplier κ (vs κ=0.0, n=20 seeds)")
    ax.set_ylabel("ΔJ_norm (%)")
    ax.set_title("Congestion Negative Result: All p_holm = 1.0", fontsize=9.5, fontweight="bold")
    ax.grid(True, axis="y", alpha=0.3)
    fig.tight_layout()
    fig.savefig(os.path.join(IMG_DIR, "chart_v3_congestion.png"))
    plt.close(fig)

    # 6. Scaling chart
    ghi = json.load(open(os.path.join(RES_V3, "exp_ghi_topology_blockage.json")))
    fig, ax = plt.subplots(figsize=(5.8, 3.0), dpi=200)
    sc = ghi["exp_g_scaling"]
    ax.plot([r["N"] for r in sc], [r["mean_time_s"] for r in sc], "-o", color="#0F62FE", lw=2.2)
    ax.set_xlabel("Fleet Size N (12x12 grid, K=10, 15 seeds/N)")
    ax.set_ylabel("Mean Python Planning Time (s)")
    ax.set_title("Host Planning Runtime Scaling (x86 Python, Not Pi 4)", fontsize=9.5, fontweight="bold")
    ax.grid(True, alpha=0.3)
    fig.tight_layout()
    fig.savefig(os.path.join(IMG_DIR, "chart_v3_scaling.png"))
    plt.close(fig)


def new_pres():
    prs = Presentation()
    prs.slide_width = Inches(13.333)
    prs.slide_height = Inches(7.5)
    return prs


def style_slide(prs, num, title, subtitle="", tag_text="IMPLEMENTED & VERIFIED", tag_col=CYAN):
    s = prs.slides.add_slide(prs.slide_layouts[6])
    s.background.fill.solid()
    s.background.fill.fore_color.rgb = BG_LIGHT

    bar = s.shapes.add_shape(MSO_SHAPE.RECTANGLE, Inches(0), Inches(0), Inches(13.333), Inches(1.05))
    bar.fill.solid()
    bar.fill.fore_color.rgb = NAVY
    bar.line.fill.background()

    tb = s.shapes.add_textbox(Inches(0.5), Inches(0.12), Inches(10.0), Inches(0.82))
    tf = tb.text_frame
    tf.word_wrap = True
    p = tf.paragraphs[0]
    p.text = title
    p.font.size = Pt(21)
    p.font.bold = True
    p.font.color.rgb = WHITE
    if subtitle:
        p2 = tf.add_paragraph()
        p2.text = subtitle
        p2.font.size = Pt(11.5)
        p2.font.color.rgb = TEAL_LIGHT

    if tag_text:
        badge = s.shapes.add_shape(MSO_SHAPE.ROUNDED_RECTANGLE, Inches(10.55), Inches(0.26), Inches(2.45), Inches(0.45))
        badge.fill.solid()
        badge.fill.fore_color.rgb = tag_col
        badge.line.fill.background()
        btf = badge.text_frame
        btf.word_wrap = True
        bp = btf.paragraphs[0]
        bp.text = tag_text
        bp.alignment = PP_ALIGN.CENTER
        bp.font.size = Pt(9.5)
        bp.font.bold = True
        bp.font.color.rgb = WHITE

    # Footer
    ft = s.shapes.add_textbox(Inches(0.5), Inches(7.1), Inches(11.5), Inches(0.3))
    fp = ft.text_frame.paragraphs[0]
    fp.text = "AGV Router Explorer · github.com/harishnarayanaan-prog/agv-router-explorer · Simulation only unless stated"
    fp.font.size = Pt(9)
    fp.font.color.rgb = MUTED

    sn = s.shapes.add_textbox(Inches(12.2), Inches(7.1), Inches(0.65), Inches(0.3))
    sp = sn.text_frame.paragraphs[0]
    sp.text = str(num)
    sp.alignment = PP_ALIGN.RIGHT
    sp.font.size = Pt(9.5)
    sp.font.bold = True
    sp.font.color.rgb = MUTED
    return s


def add_title_slide(prs, title, subtitle, footer_lines, notes):
    s = prs.slides.add_slide(prs.slide_layouts[6])
    s.background.fill.solid()
    s.background.fill.fore_color.rgb = NAVY

    acc = s.shapes.add_shape(MSO_SHAPE.RECTANGLE, Inches(0), Inches(0), Inches(0.28), Inches(7.5))
    acc.fill.solid()
    acc.fill.fore_color.rgb = TEAL_LIGHT
    acc.line.fill.background()

    tb = s.shapes.add_textbox(Inches(0.85), Inches(1.4), Inches(11.6), Inches(4.8))
    tf = tb.text_frame
    tf.word_wrap = True
    p0 = tf.paragraphs[0]
    p0.text = "AGV ROUTER EXPLORER · RESEARCH PRESENTATION"
    p0.font.size = Pt(13)
    p0.font.bold = True
    p0.font.color.rgb = TEAL_LIGHT

    p1 = tf.add_paragraph()
    p1.text = title
    p1.font.size = Pt(32)
    p1.font.bold = True
    p1.font.color.rgb = WHITE
    p1.space_before = Pt(14)

    p2 = tf.add_paragraph()
    p2.text = subtitle
    p2.font.size = Pt(16.5)
    p2.font.color.rgb = RGBColor(0xCB, 0xD5, 0xE1)
    p2.space_before = Pt(12)

    p3 = tf.add_paragraph()
    p3.text = footer_lines
    p3.font.size = Pt(12.5)
    p3.font.color.rgb = WHITE
    p3.space_before = Pt(28)

    s.notes_slide.notes_text_frame.text = notes
    return s


def add_card(s, left, top, width, height, heading, bullets, fill_col=CARD_BG, border_col=BORDER_COL, head_col=NAVY, font_pt=13):
    box = s.shapes.add_shape(MSO_SHAPE.ROUNDED_RECTANGLE, Inches(left), Inches(top), Inches(width), Inches(height))
    box.fill.solid()
    box.fill.fore_color.rgb = fill_col
    box.line.color.rgb = border_col
    box.line.width = Pt(1.0)

    tb = s.shapes.add_textbox(Inches(left + 0.16), Inches(top + 0.12), Inches(width - 0.32), Inches(height - 0.22))
    tf = tb.text_frame
    tf.word_wrap = True
    p0 = tf.paragraphs[0]
    p0.text = heading
    p0.font.size = Pt(font_pt + 2)
    p0.font.bold = True
    p0.font.color.rgb = head_col
    p0.space_after = Pt(6)
    for b in bullets:
        p = tf.add_paragraph()
        p.text = "• " + b
        p.font.size = Pt(font_pt)
        p.font.color.rgb = TEXT_DARK
        p.space_after = Pt(5)
    return box


def add_box(s, left, top, width, height, text, fill_col=BLUE, text_col=WHITE, font_pt=11, shape=MSO_SHAPE.ROUNDED_RECTANGLE, dashed=False):
    sh = s.shapes.add_shape(shape, Inches(left), Inches(top), Inches(width), Inches(height))
    sh.fill.solid()
    sh.fill.fore_color.rgb = fill_col
    if dashed:
        sh.line.color.rgb = ORANGE
        sh.line.width = Pt(1.8)
    else:
        sh.line.fill.background()
    tf = sh.text_frame
    tf.word_wrap = True
    lines = text.split("\n")
    for idx, line in enumerate(lines):
        p = tf.paragraphs[0] if idx == 0 else tf.add_paragraph()
        p.text = line
        p.alignment = PP_ALIGN.CENTER
        p.font.size = Pt(font_pt)
        p.font.bold = True
        p.font.color.rgb = text_col
    return sh
