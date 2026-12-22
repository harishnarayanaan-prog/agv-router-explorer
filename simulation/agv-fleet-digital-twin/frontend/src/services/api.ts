import { Coord, ScenarioMeta, SimulationResponse } from "../types/simulation";

const ENV_API = (import.meta.env.VITE_API_BASE_URL as string | undefined)?.trim() || "";

export function getInitialApiBase(): string {
  const stored = localStorage.getItem("agv_twin_api_base")?.trim() || "";
  if (stored) return stored.replace(/\/+$/, "");
  return ENV_API.replace(/\/+$/, "");
}

export function setStoredApiBase(url: string): string {
  const clean = url.trim().replace(/\/+$/, "");
  if (clean) {
    localStorage.setItem("agv_twin_api_base", clean);
  } else {
    localStorage.removeItem("agv_twin_api_base");
  }
  return clean;
}

async function reqJson<T>(base: string, path: string, init?: RequestInit): Promise<T> {
  if (!base) {
    throw new Error("No public backend API URL configured.");
  }
  const res = await fetch(`${base}${path}`, {
    ...init,
    headers: { "Content-Type": "application/json", ...(init?.headers || {}) },
  });
  if (!res.ok) {
    const txt = await res.text();
    throw new Error(`HTTP ${res.status}: ${txt}`);
  }
  return res.json() as Promise<T>;
}

export async function checkHealth(base: string): Promise<{ status: string; planner: string }> {
  return reqJson(base, "/health");
}

export async function fetchScenarios(base: string): Promise<{ scenarios: ScenarioMeta[] }> {
  return reqJson(base, "/api/v1/scenarios");
}

export interface PlanRequestPayload {
  scenario_id: string;
  seed?: number;
  k_orders?: number;
  strategy?: string;
  enable_repair?: boolean;
  w_t: number;
  w_e: number;
  trigger_blockage?: boolean;
}

export async function createSimulation(base: string, payload: PlanRequestPayload): Promise<SimulationResponse> {
  return reqJson(base, "/api/v1/simulations", {
    method: "POST",
    body: JSON.stringify(payload),
  });
}

export async function blockEdge(base: string, simId: string, u: Coord, v: Coord, blockStep: number): Promise<SimulationResponse> {
  return reqJson(base, `/api/v1/simulations/${simId}/block-edge`, {
    method: "POST",
    body: JSON.stringify({ u, v, block_step: blockStep }),
  });
}

export async function unblockEdges(base: string, simId: string): Promise<SimulationResponse> {
  return reqJson(base, `/api/v1/simulations/${simId}/unblock-edge`, { method: "POST" });
}

export async function exportSimulation(base: string, simId: string, format: "json" | "csv"): Promise<string> {
  if (!base) throw new Error("No backend URL");
  const res = await fetch(`${base}/api/v1/simulations/${simId}/export?format=${format}`);
  if (!res.ok) throw new Error(`Export failed: ${res.status}`);
  return res.text();
}
