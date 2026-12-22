# Research & Model Limitations (`RESEARCH_MODEL_LIMITATIONS.md`)

1. **Assumed Physical Parameters:** `a0, a2, beta, gamma, t_stop, omega, P_idle` are `[ASSUMED]` toy simulation defaults, not calibrated on an industrial AGV.
2. **Discrete Point-Agent Model:** Reservations enforce vertex, opposite-swap, edge-overlap, headway, and goal-parking constraints in discrete grid steps—no physical robot footprint, swept turning area, or continuous collision geometry.
3. **Prioritised Planning & Best-of-K:** Incomplete and not globally optimal. Certified gap `(C_PP - LB)/LB` is reported only on feasible solutions.
4. **No Physical Pi 4 / AGV Hardware Trials:** Embedded 3-tier architecture (Pi 4 + ESP32) is proposed; physical Pi 4 benchmarks have not been run.
5. **Ephemeral In-Memory Sessions:** Backend sessions reset on server restart.
