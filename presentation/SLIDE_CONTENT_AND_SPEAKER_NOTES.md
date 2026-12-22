# AGV Routing Research Presentation (v3) — Slide Content & Speaker Notes

## Slide 1: Turn-, Speed-, and Energy-Aware Multi-AGV Fleet Routing
**Subtitle:** Title Slide

**Speaker Notes:**
Introduce the research project (Problem P11): we study multi-AGV routing in discrete warehouse grids where turns, speed choices, and collision-free reservations all matter. Emphasise upfront that physical parameters are assumed toy defaults in simulation, and that our contribution is an integrated, auditable software framework.

---

## Slide 2: The Real Problem: Why Shortest Distance Is Insufficient
**Subtitle:** Turning, speed, energy, and multi-AGV conflicts

**Speaker Notes:**
Explain why Manhattan distance is blind to turns. Walk through the 6-metre grid example: both paths have 6 edges, so distance-only planning sees a tie. Under our assumed toy parameters (v=0.5 m/s, t_stop=0.6 s, omega=1 rad/s), the 5-turn staircase takes 22.85 s and 43.93 J, whereas the 1-turn L-route takes 14.17 s and 32.79 J. Explicitly note this 38% time / 25% energy figure is an illustrative toy calculation, not a measured warehouse result.

---

## Slide 3: Research Gap & Literature Positioning
**Subtitle:** Building honestly on established MAPF and robotics foundations

**Speaker Notes:**
Position our work accurately for a research audience. Turn-aware MAPF, energy-aware mobile robot routing, and reservation tables already exist in the literature. Our contribution is the specific integration, dimensional correction of the time-energy objective, reproducible benchmark evaluation (Moving AI, SafeLog), and honest reporting of negative results and assumed parameters.

---

## Slide 4: Proposed Integrated Framework
**Subtitle:** End-to-end architecture from graph construction to unified evaluation

**Speaker Notes:**
Walk through the 8-stage pipeline. Crucially, in v3, stages 4, 5, 7, and 8 all share the exact same unified objective function in python/evaluation.py, eliminating the planner-vs-evaluator mismatch found during our audit.

---

## Slide 5: Mathematical Model & Dimensional Consistency
**Subtitle:** Normalised time–energy objective and quantisation accounting

**Speaker Notes:**
Explain how we fixed the dimensional inconsistency (adding seconds to joules) by normalising with T_ref=2.0 s and E_ref=5.0 J so W_t + W_E = 1 are dimensionless. Walk through the worked 90-degree turn example: T_cont=4.171 s rounds up to 5 discrete steps (T_quant=0.829 s), and we explicitly account for idle energy during T_quant.

---

## Slide 6: Speed Optimisation Derivation & Discrete Selection
**Subtitle:** Continuous calculus vs exact evaluation of allowed speeds

**Speaker Notes:**
Derive q* step by step on the board/slide. Point out why the asymmetric 1/q term makes rounding q* unreliable: at w_t=1, w_e=1, q*=0.397 is closer to 0.3 than 0.5, yet 0.5 is cheaper (7.00 vs 7.05). Our code evaluates all allowed speeds in Q directly, verified against brute-force enumeration in test_energy_model.py.

---

## Slide 7: Multi-AGV Coordination & Guarantees
**Subtitle:** Reservations, Best-of-K, local repair, and what is (not) guaranteed

**Speaker Notes:**
Distinguish three guarantees clearly: (1) Single-agent A* is optimal given fixed earlier reservations; (2) Prioritised planning is NOT globally optimal or complete; (3) Reservations guarantee conflict-free trajectories only wrt the discrete point-agent model, not continuous swept-area geometry.

---

## Slide 8: Software Architecture & Verification
**Subtitle:** Clean modular design backed by 27 passing tests

**Speaker Notes:**
Show how the audit led us to separate energy, cost, reservations, and evaluation into dedicated modules so that search, repair, and reporting can never drift out of sync.

---

## Slide 9: Experimental Methodology
**Subtitle:** Datasets, baselines, metrics, and statistical rigour

**Speaker Notes:**
Explain our statistical discipline: paired seeds, 95% t-intervals, Holm-Bonferroni correction, separate reporting of success counts vs conditional quality metrics (avoiding survivorship bias), and explicit labelling of time-guarded partial runs.

---

## Slide 10: Experimental Results (v3 Corrected & Benchmarks)
**Subtitle:** Sample counts, 95% CIs, and honest failure reporting

**Speaker Notes:**
Walk through the SafeLog density plot: sparse spanning-tree corridors (X=0) lack passing places, causing prioritised planning to fail frequently (33% at N=10, 0% at N=20,40), whereas adding cross-aisles (X>=5) jumps success to 100%. Never hide failed instances.

---

## Slide 11: Ablation & Important Negative Findings
**Subtitle:** What actually helps—and what did not

**Speaker Notes:**
Highlight both positive and negative results honestly. Turn awareness, speed selection, Best-of-K, start-cell reservation, and local repair all help measurably. By contrast, the congestion pressure term showed no benefit in one-shot planning even after fixing the density formula.

---

## Slide 12: Energy & Operating-Cost Model + Sanity Check
**Subtitle:** Separating physical energy, kWh, and illustrative INR costs

**Speaker Notes:**
Explain why we separate joules, kWh, electricity cost, and operating-time cost: at ₹8/kWh, electricity for a few hundred joules is tiny compared to ₹120/hr robot operating time. Also present the GTernal Robotarium sanity check honestly: base power dominates (95.7%), and it is a different robot.

---

## Slide 13: Limitations & Future Work
**Subtitle:** Clear boundaries on what this simulation establishes

**Speaker Notes:**
Be completely transparent about every limitation. Never claim real-world energy savings, industrial safety certification, or global optimality.

---

## Slide 14: Conclusion & Project Contribution
**Subtitle:** Integrated, auditable multi-AGV routing framework

**Speaker Notes:**
Deliver the exact research positioning statement: we built and evaluated an integrated framework combining heading-augmented search, discrete speed selection, reservations, Best-of-K, and local repair, with full transparency on assumptions and negative results.

---

## Slide 15: References
**Subtitle:** Verified datasets and foundational literature

**Speaker Notes:**
Review all citations: Moving AI (ODC-By), SafeLog (CC-BY 4.0), POGEMA (metrics only), Jaramillo-Morales (power model structure), GTernal (sanity check only, MIT), and Silver (2005) for reservation-based cooperative pathfinding.

---
