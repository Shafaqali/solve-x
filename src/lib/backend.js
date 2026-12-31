// Vite forwards local requests to the separate SolveX backend.
export const DEFAULT_BACKEND_ORIGIN = "http://localhost:5000";

export function resolveApiBase(configuredBase) {
  return String(configuredBase || "").trim().replace(/\/+$/, "") || "/api";
}
