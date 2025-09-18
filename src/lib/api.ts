// src/lib/api.ts
// BASE URL desde env. En dev, apunta a tu API (ajústalo si usas otro puerto)
export const API_URL = (
  process.env.NEXT_PUBLIC_API_BASE_URL ?? "https://localhost:7158"
).replace(/\/+$/, ""); // sin / al final

export type Query = Record<string, string | number | boolean | undefined | null>;

export function buildQuery(q: Query = {}) {
  const sp = new URLSearchParams();
  for (const [k, v] of Object.entries(q)) {
    if (v !== undefined && v !== null && v !== "") sp.append(k, String(v));
  }
  const s = sp.toString();
  return s ? `?${s}` : "";
}

export async function request<T>(path: string, init: RequestInit = {}): Promise<T> {
  const url = `${API_URL}${path}`;

  const headers = new Headers(init.headers ?? {});
  const isFormData = typeof FormData !== "undefined" && init.body instanceof FormData;
  if (!isFormData && !headers.has("Content-Type")) headers.set("Content-Type", "application/json");

  let res: Response;
  try {
    res = await fetch(url, {
      credentials: init.credentials ?? "same-origin",
      mode: init.mode ?? "cors",
      ...init,
      headers,
    });
  } catch (err) {
    // Aquí cae el "Failed to fetch"
    throw new Error(`Failed to fetch ${url}. Revisa:
- ¿API encendida y accesible?
- ¿URL/puerto correcto en NEXT_PUBLIC_API_BASE_URL?
- ¿HTTPS con certificado confiable (dotnet dev-certs https --trust)?
- ¿CORS habilitado para http(s)://localhost:3000?
Detalle: ${(err as Error).message}`);
  }

  if (!res.ok) {
    let detail = res.statusText;
    const ct = res.headers.get("content-type") || "";
    try {
      detail = ct.includes("application/json") ? JSON.stringify(await res.json()) : await res.text();
    } catch {}
    throw new Error(`HTTP ${res.status} ${res.statusText} en ${url}: ${detail}`);
  }

  if (res.status === 204) return undefined as unknown as T;
  const ct = res.headers.get("content-type") || "";
  return (ct.includes("application/json") ? await res.json() : ((await res.text()) as unknown)) as T;
}

// Helpers cómodos
export const api = {
  get: <T>(path: string, q?: Query, init?: RequestInit) =>
    request<T>(`${path}${buildQuery(q)}`, { ...init, method: "GET" }),
  post: <T>(path: string, body?: unknown, init?: RequestInit) =>
    request<T>(path, { ...init, method: "POST", body: body instanceof FormData ? body : JSON.stringify(body) }),
  put: <T>(path: string, body?: unknown, init?: RequestInit) =>
    request<T>(path, { ...init, method: "PUT", body: body instanceof FormData ? body : JSON.stringify(body) }),
  del: <T>(path: string, init?: RequestInit) =>
    request<T>(path, { ...init, method: "DELETE" }),
};
