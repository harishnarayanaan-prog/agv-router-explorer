# Deployment & Source Verification (`DEPLOYMENT_SOURCE_VERIFICATION.md`)

**Date:** 2026-12-22  
**Deployed Commit Checked:** `2c1b7917de3eb6c097e2a71bf7587bb802ec7cef`  
**Live URL:** `https://harishnarayanaan-prog.github.io/agv-router-explorer/`

## SHA-256 Content Fingerprint Check (with `Cache-Control: no-cache`)

| File | HTTP | Local SHA-256 (12 hex) | Remote SHA-256 (12 hex) | Match? |
|---|---|---|---|---|
| `index.html` | 200 | `b46f98c0cb1f` | `b46f98c0cb1f` | **PASS** |
| `problem.html` | 200 | `19585c29de86` | `19585c29de86` | **PASS** |
| `math.html` | 200 | `0e25d17d4016` | `0e25d17d4016` | **PASS** |
| `results.html` | 200 | `61439e515d9d` | `61439e515d9d` | **PASS** |
| `business.html` | 200 | `3eac4baf2850` | `3eac4baf2850` | **PASS** |
| `benchmarks.html` | 200 | `6e721ede06ad` | `6e721ede06ad` | **PASS** |
| `honesty.html` | 200 | `81217507589d` | `81217507589d` | **PASS** |
| `app.js` | 200 | `9c3c6d89596c` | `9c3c6d89596c` | **PASS** |
| `style.css` | 200 | `5164df3b3cd1` | `5164df3b3cd1` | **PASS** |

**Diagnosis:** All 9 served files match commit `2c1b791` byte-for-byte (normalised for LF/CRLF). Any earlier visual observation of v1/v2 text in an open tab was browser cache prior to hard refresh. Note: `business.html` was subsequently patched on branch `independent-audit-v3` to fix Finding OC-1 (`sum_completion_s` vs `t_move_cont_s`) and will be re-verified after push.
