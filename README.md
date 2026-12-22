# AGV Router Explorer

Static explainer website, benchmark suite, and honest claims documentation for the turn-, speed-, and energy-aware multi-AGV routing project.

- **Explorer Website:** https://harishnarayanaan-prog.github.io/agv-router-explorer/
- **Live 3D Interactive Demo (unchanged):** https://harishnarayanaan-prog.github.io/agv-router-mathmode/

## Running Locally

Because pages fetch JSON files from `results/`, serve the folder over a local static HTTP server (e.g. `python -m http.server 8000`) and open `index.html`. Opening `index.html` directly via `file://` works for the static and math pages, while `results.html`, `business.html`, and `benchmarks.html` require HTTP fetch.

## Data Sources & Licences

- **Moving AI MAPF** (`empty-16-16`, `random-32-32-10`, `room-32-32-4`, `warehouse-10-20-10-2-1`): Open Data Commons Attribution (ODC-By); Stern et al. (2019), SoCS.
- **SafeLog Warehouse Graphs** (Zenodo `4439404`): CC-BY 4.0; Hvězda et al. (2018), ITSC, `doi:10.1109/ITSC.2018.8569712`.
- **POGEMA Benchmark** (metrics definitions only — we do not run POGEMA): Skrynnik et al. (2024), NeurIPS Datasets & Benchmarks.
- **GTernal Robotarium Energy Dataset** (`arXiv:2603.13908`, `https://github.com/y4ssn/robotarium-energy-predictor`): MIT Licence (sanity check only; different robot).

## Limitations

- **Simulation only, with assumed parameters:** All physical parameters (`a0, a2, beta, gamma, t_stop, omega`) are `[ASSUMED]` toy values, not measured on an industrial AGV.
- **Incomplete planner:** Prioritised planning is not guaranteed optimal or complete; we report success counts and certified gap bounds `(C_PP - LB)/LB`.
- **Negative result:** The BPR congestion penalty (`kappa > 0`) showed no one-shot benefit.
- **Python prototype runtimes:** Measured runtimes are Python on one machine and are not comparable to published C++ MAPF solvers.
