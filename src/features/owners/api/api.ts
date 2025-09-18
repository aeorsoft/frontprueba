import { api,API_URL} from "@/lib/api";
import { CreateOwner, Owner } from "@/types/models";

export const OwnersApi = {
  list: (q?: { name?: string; address?: string }) =>
    api.get<Owner[]>(`/api/owners${query(q)}`),
  get:  (id: string) => api.get<Owner>(`/api/owners/${id}`),
  create: (data: CreateOwner) => api.post<Owner>(`/api/owners`, data),
  update: (id: string, data: CreateOwner) => api.put<Owner>(`/api/owners/${id}`, data),
  delete: (id: string) => api.del<void>(`/api/owners/${id}`),
};

export async function uploadOwnerPhoto(file: File): Promise<string> {
  const fd = new FormData();
  fd.append("file", file);
  const res = await fetch(`${API_URL}/api/files/owner-photo`, { method: "POST", body: fd });
  if (!res.ok) throw new Error(await res.text().catch(() => res.statusText));
  const { url } = await res.json();
  return url as string;
}

function query(obj: any = {}) {
  const s = new URLSearchParams();
  Object.entries(obj).forEach(([k,v]) => v!=null && v!=="" && s.append(k, String(v)));
  return s.toString() ? `?${s}` : "";
}
