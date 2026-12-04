function apiBase() {
  const configured = import.meta.env.VITE_API_URL?.replace(/\/$/, "");
  if (configured) return configured;
  if (import.meta.env.DEV) return "http://localhost:5000";
  throw new Error("VITE_API_URL is not set");
}

export const API_URL = apiBase();
