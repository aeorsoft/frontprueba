import { api } from "@/lib/api";
import { CreateProperty, Property } from "@/types/models";

export const PropertiesApi = {
  list: (q?: { name?: string; address?: string; minPrice?: number; maxPrice?: number }) =>
    api.get<Property[]>(`/api/properties${query(q)}`),
  get: (id: string) => api.get<Property>(`/api/properties/${id}`),
  create: (data: CreateProperty) => api.post<Property>(`/api/properties`, data),
  update: (id: string, data: CreateProperty) => api.put<Property>(`/api/properties/${id}`, data),
  delete: (id: string) => api.del<void>(`/api/properties/${id}`),
};

// export async function uploadPropertyImage(file: File): Promise<string> {
//   const fd = new FormData();
//   fd.append("file", file);
//   const res = await fetch(`${API_URL}/api/files/owner-photo`, {
//     method: "POST",
//     body: fd,
//   });
//   if (!res.ok) throw new Error(await res.text().catch(() => res.statusText));
//   const { url } = await res.json();
//   return url as string;
// }

export async function uploadPropertyImage(file: File): Promise<string> {
  const fd = new FormData();
  fd.append("file", file, file.name);
  const { url } = await api.post<{ url: string }>("/api/files/owner-photo", fd);
  return url;
}


function query(obj: any = {}) {
  const s = new URLSearchParams();
  Object.entries(obj).forEach(([k,v]) => v!=null && v!=="" && s.append(k, String(v)));
  return s.toString() ? `?${s}` : "";
}
