# Deployment Guide (`DEPLOYMENT.md`)

## 1. Frontend (GitHub Pages — Automated via Static Output)
GitHub Pages serves `main` `/` directly (`build_type: legacy`).
Building `frontend/` with `vite build` outputs `simulation/index.html` and `simulation/assets/*` directly into the `simulation/` directory without touching any root research website files.
- Existing site: `https://harishnarayanaan-prog.github.io/agv-router-explorer/`
- Simulator: `https://harishnarayanaan-prog.github.io/agv-router-explorer/simulation/`

## 2. Backend (Public FastAPI Hosting)
GitHub Pages cannot run Python. Deploy `simulation/agv-fleet-digital-twin/backend/Dockerfile` using `deployment/render.yaml` (Render) or `deployment/railway.json` (Railway):
1. Connect `harishnarayanaan-prog/agv-router-explorer` on Render (New -> Blueprint -> select `simulation/agv-fleet-digital-twin/deployment/render.yaml`).
2. Render builds the Docker image (copying `python/` and `backend/`), exposes `/health`, and sets `ALLOWED_ORIGINS=https://harishnarayanaan-prog.github.io`.
3. Note on Render Free Tier: Free web services spin down after 15 minutes of inactivity (~30–50 s cold start on first request).
4. Once Render provides the HTTPS URL (e.g. `https://agv-fleet-digital-twin-api.onrender.com`), either:
   - Click **API Connected / Backend Unavailable** in the simulator top bar and paste the URL (saved in `localStorage`), OR
   - Set `VITE_API_BASE_URL` and re-run `npm run build` + push to `main`.
