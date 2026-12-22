# Presentation Generation & QA Report (`PRESENTATION_GENERATION_REPORT.md`)

**Date:** 2026-12-22  
**Workspace:** `D:\Projects\AGVRouterExplorer\presentation\research_presentations\`

## 1. Generated Deliverables
1. `AGV_Mathematical_Modelling_and_Optimization.pptx` — **23 slides** (16:9 widescreen, dark navy/white/cyan/orange/green theme).
2. `AGV_Software_Logic_Unique_Solution_and_Low_Cost_Deployment.pptx` — **34 slides** (16:9 widescreen, matching theme, including Slide 5 single-slide complete algorithmic flowchart, Part F AGV execution, Part G Raspberry Pi 4 & ESP32 deployment, Part H verified results).
3. `RASPBERRY_PI_FEASIBILITY.md` — Dependency, ARM64 compatibility, host `tracemalloc` memory (`0.64 MB` / `2.14 MB`), 3-tier architecture, and executable Pi 4 test plan.
4. `SLIDE_SOURCE_TRACEABILITY.md` — Slide-by-slide traceability for all 57 slides (`23 + 34`).
5. `scripts/` — `common_pptx.py`, `build_ppt1_math.py`, `build_ppt2_software.py`, `render_pptx_previews.py`.
6. `previews/mathematical_model/` (23 PNGs) & `previews/software_logic/` (34 PNGs).

## 2. QA & Visual Inspection
- **File & Structure Check:** Both `.pptx` files open cleanly in `python-pptx`; `missing_notes=[]`, `empty_slides=[]` across all 57 slides.
- **Preview Rendering Limitation:** Neither LibreOffice (`soffice`) nor Microsoft PowerPoint COM (`E_ACCESSDENIED`) is available in this environment. Previews were rendered via our Pillow-based PPTX shape/text/picture renderer (`scripts/render_pptx_previews.py`) at `1280×720` (`96 DPI`).
- **Visual Inspection:** Inspected `slide_05.png` (complete flowchart), `slide_20.png` (software-to-AGV execution), `slide_26.png` (Pi 4 feasibility), and PPT 1 `slide_12.png` & `slide_20.png`. Fixed multi-line `\n` paragraph splitting in `common_pptx.py` and diamond text centering so all flowchart labels render cleanly without clipping.
