# Independent Verification Environment (`INDEPENDENT_VERIFICATION_ENVIRONMENT.md`)

**Verification Date:** 2026-12-22  
**Repository:** `https://github.com/harishnarayanaan-prog/agv-router-explorer.git`  
**Verified Base Commit:** `2c1b7917de3eb6c097e2a71bf7587bb802ec7cef` (`main` & `origin/main`)  
**Audit Branch:** `independent-audit-v3`  
**Historical Backup Tag:** `backup-v2-2026-12-22` (at `343af28`)  
**Working-Tree Status at Start:** Clean (`nothing to commit`)

## System & Toolchain
- **OS:** `Windows-11-10.0.26300-SP0` (8 logical CPUs)
- **Git:** `2.56.1.windows.2`
- **GitHub CLI (`gh`):** `2.105.0` (authenticated as `harishnarayanaan-prog`)
- **Python:** `3.14.3`
- **Node.js:** `v24.14.1`

## Installed Python Dependencies
- `numpy`: `2.4.3`
- `scipy`: `1.18.1`
- `matplotlib`: `3.11.2`
- `python-pptx`: `1.0.2`
- `Pillow`: `12.1.1`

## Reproducibility Assessment
- **Environment Match:** Runs on the exact same machine, OS, Python 3.14.3, and package versions used for the v3 release (`2c1b791`).
- **Timing Sensitivity:** Wall-clock planning runtimes (`time_s`) depend on local CPU load and are not comparable to C++ solvers; deterministic route costs, success counts, and gaps are platform-independent given fixed `random.Random(seed)`.
