"use client";

import Image from "next/image";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { OwnersApi } from "@/features/owners/api/api";
import { CreateOwner, Owner } from "@/types/models";
import OwnerForm from "@/features/owners/components/OwnerForm";
import OwnerCard from "@/features/owners/components/OwnerCard";
import Modal from "@/components/Modal";

export default function OwnersPage() {
  const [items, setItems] = useState<Owner[]>([]);
  const [q, setQ] = useState({ name: "", address: "" });
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState<Owner | null>(null);
  const [loading, setLoading] = useState(false);

  // carga estable para poder usarla como dependencia
  const load = useCallback(async (filters?: { name?: string; address?: string }) => {
    setLoading(true);
    try {
      const data = await OwnersApi.list(filters);
      setItems(data);
    } finally {
      setLoading(false);
    }
  }, []);

  // debounce
  const timerRef = useRef<number | null>(null);
  const triggerSearch = () => {
    if (timerRef.current) window.clearTimeout(timerRef.current);
    timerRef.current = window.setTimeout(() => {
      void load({ name: q.name || undefined, address: q.address || undefined });
    }, 400);
  };
  useEffect(() => () => { if (timerRef.current) window.clearTimeout(timerRef.current); }, []);

  useEffect(() => { void load(); }, [load]);

  const hasFilters = useMemo(
    () => Boolean(q.name.trim() || q.address.trim()),
    [q]
  );

  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-gray-50">
      <section className="relative isolate">
        <div className="relative h-[260px] w-full md:h-[340px]">
          <Image src="/hero.png" alt="Apartamentos" fill sizes="100vw" priority className="object-cover" />
        </div>
      </section>

      <section className="mx-auto mt-6 max-w-6xl px-6 md:mt-8">
        <div className="relative z-10 rounded-2xl bg-white p-5 shadow-lg ring-1 ring-black/5 dark:bg-neutral-900 dark:ring-white/10 md:p-6">
          <div className="mb-4 flex flex-col items-start justify-between gap-3 md:flex-row md:items-center">
            <div>
              <h1 className="text-2xl font-semibold">Owners</h1>
              <p className="text-sm text-gray-500 dark:text-gray-400">
                {loading ? "Cargando…" : `${items.length} resultado${items.length === 1 ? "" : "s"}`}
                {hasFilters && " • filtros activos"}
              </p>
            </div>
            <div className="flex gap-2">
              {hasFilters && (
                <button
                  className="rounded-xl border border-black/10 px-4 py-2 text-sm hover:bg-black/5 dark:border-white/10 dark:hover:bg-white/10"
                  onClick={() => { setQ({ name: "", address: "" }); void load(); }}
                >
                  Limpiar
                </button>
              )}
              <button
                className="rounded-xl bg-emerald-600 px-4 py-2 text-sm text-white hover:bg-emerald-700"
                onClick={() => { setEditing(null); setOpen(true); }}
              >
                Nuevo
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-3 md:grid-cols-[1fr,1fr,auto]">
            <input
              className="rounded-xl border border-black/10 bg-white px-4 py-3 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-emerald-500 dark:border-white/10 dark:bg-neutral-900"
              placeholder="Nombre (ej. Alex)"
              value={q.name}
              onChange={(e) => { setQ({ ...q, name: e.target.value }); triggerSearch(); }}
              onKeyDown={(e) => e.key === "Enter" && load({ name: q.name || undefined, address: q.address || undefined })}
            />
            <input
              className="rounded-xl border border-black/10 bg-white px-4 py-3 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-emerald-500 dark:border-white/10 dark:bg-neutral-900"
              placeholder="Dirección"
              value={q.address}
              onChange={(e) => { setQ({ ...q, address: e.target.value }); triggerSearch(); }}
              onKeyDown={(e) => e.key === "Enter" && load({ name: q.name || undefined, address: q.address || undefined })}
            />
            <button
              className="rounded-xl border border-black/10 px-5 py-3 hover:bg-black/5 dark:border-white/10 dark:hover:bg-white/10"
              onClick={() => load({ name: q.name || undefined, address: q.address || undefined })}
              disabled={loading}
            >
              {loading ? "Buscando…" : "Buscar"}
            </button>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-10">
        {loading ? (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="animate-pulse overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-black/5 dark:bg-neutral-900 dark:ring-white/10">
                <div className="h-40 w-full bg-gray-200 dark:bg-neutral-800" />
                <div className="space-y-3 p-4">
                  <div className="h-4 w-2/3 rounded bg-gray-200 dark:bg-neutral-800" />
                  <div className="h-3 w-1/2 rounded bg-gray-200 dark:bg-neutral-800" />
                  <div className="h-3 w-1/3 rounded bg-gray-200 dark:bg-neutral-800" />
                </div>
              </div>
            ))}
          </div>
        ) : items.length === 0 ? (
          <div className="rounded-2xl bg-white p-10 text-center shadow-sm ring-1 ring-black/5 dark:bg-neutral-900 dark:ring-white/10">
            <div className="mx-auto mb-3 flex h-14 w-14 items-center justify-center rounded-full bg-emerald-100 text-emerald-600 dark:bg-emerald-900/30 dark:text-emerald-300 text-2xl">🏠</div>
            <h3 className="text-lg font-semibold">No hay propietarios</h3>
            <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">Crea el primero o ajusta los filtros de búsqueda.</p>
            <div className="mt-4">
              <button className="rounded-xl bg-emerald-600 px-4 py-2 text-sm text-white hover:bg-emerald-700" onClick={() => setOpen(true)}>
                Nuevo propietario
              </button>
            </div>
          </div>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {items.map((o) => (
              <OwnerCard key={o.id} owner={o} onEdit={(owner) => { setEditing(owner); setOpen(true); }} />
            ))}
          </div>
        )}
      </section>

      <Modal open={open} onClose={() => setOpen(false)} title={editing ? "Editar propietario" : "Nuevo propietario"}>
        <OwnerForm
          initial={editing ?? {}}
          onCancel={() => setOpen(false)}
          onSubmit={async (data: CreateOwner) => {
            if (editing) await OwnersApi.update(editing.id, data);
            else await OwnersApi.create(data);
            setOpen(false);
            await load({ name: q.name || undefined, address: q.address || undefined });
          }}
        />
      </Modal>
    </div>
  );
}
