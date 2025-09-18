// src/features/properties/components/PropertyForm.tsx
"use client";
import { useEffect, useState } from "react";
import { CreateProperty, Owner, Property } from "@/types/models";
import { OwnersApi } from "@/features/owners/api/api";
import ImagesFieldArray, { ImageItem } from "./ImagesFieldArray";
import TracesFieldArray, { TraceItem } from "./TracesFieldArray";

export default function PropertyForm({
  initial = {},
  onSubmit,
  onCancel,
}: {
  initial?: Partial<Property>;
  onSubmit: (data: CreateProperty) => Promise<void>;
  onCancel?: () => void;
}) {
  const [owners, setOwners] = useState<Owner[]>([]);
  useEffect(() => { OwnersApi.list().then(setOwners).catch(console.error); }, []);

  const [form, setForm] = useState<CreateProperty>({
    name: initial.name ?? "",
    address: initial.address ?? "",
    price: Number(initial.price ?? 0),
    codeInternal: initial.codeInternal ?? "",
    year: initial.year ?? undefined,
    ownerId: initial.ownerId ?? "",
    mainImage: initial.mainImage ?? "",
    images: (initial.images as ImageItem[]) ?? [],
    traces: (initial.traces as TraceItem[]) ?? [],
  });

  const change = (k: keyof CreateProperty, v: any) =>
    setForm((f) => ({ ...f, [k]: v }));

  const [saving, setSaving] = useState(false);

  return (
    <form
      className="space-y-5"
      onSubmit={async (e) => {
        e.preventDefault();
        setSaving(true);
        try {
          await onSubmit(form);
        } finally {
          setSaving(false);
        }
      }}
    >
      {/* Datos básicos */}
      <div className="grid gap-3 md:grid-cols-2">
        <input
          className="w-full rounded-xl border p-3 dark:border-white/10"
          placeholder="Nombre"
          value={form.name}
          onChange={(e) => change("name", e.target.value)}
        />
        <input
          className="w-full rounded-xl border p-3 dark:border-white/10"
          placeholder="Dirección"
          value={form.address}
          onChange={(e) => change("address", e.target.value)}
        />
      </div>

      <div className="grid gap-3 md:grid-cols-3">
        <input
          type="number"
          className="w-full rounded-xl border p-3 dark:border-white/10"
          placeholder="Precio"
          value={form.price}
          onChange={(e) => change("price", Number(e.target.value))}
        />
        <input
          className="w-full rounded-xl border p-3 dark:border-white/10"
          placeholder="Código interno"
          value={form.codeInternal ?? ""}
          onChange={(e) => change("codeInternal", e.target.value)}
        />
        <input
          type="number"
          className="w-full rounded-xl border p-3 dark:border-white/10"
          placeholder="Año"
          value={form.year ?? ""}
          onChange={(e) =>
            change("year", e.target.value ? Number(e.target.value) : undefined)
          }
        />
      </div>

      <div className="grid gap-3 md:grid-cols-2">
        <select
          className="w-full rounded-xl border p-3 dark:border-white/10"
          value={form.ownerId}
          onChange={(e) => change("ownerId", e.target.value)}
        >
          <option value="">-- Propietario --</option>
          {owners.map((o) => (
            <option key={o.id} value={o.id}>
              {o.name}
            </option>
          ))}
        </select>

        {/* mainImage (opcional) */}
        {/* <div  className="flex items-center gap-3">
          <img  
            src={form.mainImage || "/placeholder.jpg"}
            alt="main"
            className="h-14 w-14 rounded object-cover border dark:border-white/10"
          />
          <input  disabled={true}  type="hidden"
            className="w-full rounded-xl border p-3 dark:border-white/10"
            placeholder="URL imagen principal"
            value={form.mainImage ?? ""}
            onChange={(e) => change("mainImage", e.target.value)}
          />
        </div> */}
      </div>

      {/* Arrays */}
      <ImagesFieldArray
        value={(form.images as ImageItem[]) ?? []}
        onChange={(arr) => change("images", arr)}
      />

      <TracesFieldArray
        value={(form.traces as TraceItem[]) ?? []}
        onChange={(arr) => change("traces", arr)}
      />

      <div className="flex gap-2 pt-2">
        <button
          className="rounded-xl bg-black px-4 py-2 text-white disabled:opacity-60 dark:bg-white dark:text-black"
          disabled={saving}
        >
          {saving ? "Guardando..." : "Guardar"}
        </button>
        {onCancel && (
          <button
            type="button"
            className="rounded-xl border px-4 py-2 dark:border-white/10"
            onClick={onCancel}
          >
            Cancelar
          </button>
        )}
      </div>
    </form>
  );
}
