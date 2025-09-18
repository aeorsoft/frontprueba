// app/properties/page.tsx
"use client";
import { useEffect, useRef, useState } from "react";
import { PropertiesApi } from "@/features/properties/api/api";
import { CreateProperty, Property } from "@/types/models";
import PropertyForm from "@/features/properties/components/PropertyForm";
import PropertyCard from "@/features/properties/components/PropertyCard";
import Modal from "@/components/Modal";

export default function PropertiesPage() {
  const [items, setItems] = useState<Property[]>([]);
  const [q, setQ] = useState({ name: "", address: "", minPrice: "", maxPrice: "" });
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState<Property | null>(null);
  const [loading, setLoading] = useState(false);
  const timer = useRef<number | null>(null);

  const load = async () => {
    setLoading(true);
    try {
      const data = await PropertiesApi.list({
        name: q.name || undefined,
        address: q.address || undefined,
        minPrice: q.minPrice ? Number(q.minPrice) : undefined,
        maxPrice: q.maxPrice ? Number(q.maxPrice) : undefined,
      });
      setItems(data);
    } finally { setLoading(false); }
  };

  useEffect(() => { void load(); }, []);
  const debounce = () => { if (timer.current) clearTimeout(timer.current); timer.current = window.setTimeout(()=>void load(), 400); };

  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-gray-50">
      <section className="relative isolate">
        <img src="/hero.png" alt="Propiedades" className="h-[260px] w-full object-cover md:h-[340px]" />
      </section>

      <section className="mx-auto mt-8 max-w-6xl px-6">
        <div className="rounded-2xl bg-white p-5 shadow-lg ring-1 ring-black/5 dark:bg-neutral-900 dark:ring-white/10 md:p-6">
          <div className="mb-4 flex items-center justify-between">
            <h1 className="text-2xl font-semibold">Properties</h1>
            <button className="rounded-xl bg-emerald-600 px-4 py-2 text-sm text-white hover:bg-emerald-700"
                    onClick={()=>{ setEditing(null); setOpen(true); }}>
              Nuevo
            </button>
          </div>

          <div className="grid grid-cols-1 gap-3 md:grid-cols-[1fr,1fr,auto,auto,auto]">
            <input className="rounded-xl border p-3" placeholder="Nombre" value={q.name}
                   onChange={(e)=>{ setQ({...q, name:e.target.value}); debounce(); }} />
            <input className="rounded-xl border p-3" placeholder="Dirección" value={q.address}
                   onChange={(e)=>{ setQ({...q, address:e.target.value}); debounce(); }} />
            <input className="rounded-xl border p-3" placeholder="Min precio" value={q.minPrice}
                   onChange={(e)=>{ setQ({...q, minPrice:e.target.value}); debounce(); }} />
            <input className="rounded-xl border p-3" placeholder="Max precio" value={q.maxPrice}
                   onChange={(e)=>{ setQ({...q, maxPrice:e.target.value}); debounce(); }} />
            <button className="rounded-xl border px-5 py-3 hover:bg-black/5" onClick={load} disabled={loading}>
              {loading ? "Buscando…" : "Buscar"}
            </button>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-10">
        {loading ? (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: 6 }).map((_, i) => <div key={i} className="h-64 animate-pulse rounded-2xl bg-gray-200 dark:bg-neutral-800" />)}
          </div>
        ) : items.length === 0 ? (
          <div className="rounded-2xl bg-white p-10 text-center shadow-sm ring-1 ring-black/5 dark:bg-neutral-900 dark:ring-white/10">
            <h3 className="text-lg font-semibold">No hay propiedades</h3>
            <p className="mt-1 text-sm text-gray-500">Crea la primera o ajusta los filtros.</p>
          </div>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {items.map((p) => (
              <PropertyCard key={p.id} item={p} onEdit={(pp)=>{ setEditing(pp); setOpen(true); }} />
            ))}
          </div>
        )}
      </section>

      <Modal open={open} onClose={()=>setOpen(false)} title={editing ? "Editar propiedad" : "Nueva propiedad"}>
        <PropertyForm
          initial={editing ?? {}}
          onCancel={()=>setOpen(false)}
          onSubmit={async (data: CreateProperty) => {
            if (editing) await PropertiesApi.update(editing.id, data);
            else         await PropertiesApi.create(data);
            setOpen(false);
            await load();
          }}
        />
      </Modal>
    </div>
  );
}
