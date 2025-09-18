// src/features/properties/components/TracesFieldArray.tsx
"use client";

export type TraceItem = {
  dateSale: string; // ISO
  name: string;
  value: number;
  tax: number;
};

export default function TracesFieldArray({
  value,
  onChange,
  title = "Historial de transacciones",
}: {
  value: TraceItem[];
  onChange: (next: TraceItem[]) => void;
  title?: string;
}) {
  const add = () =>
    onChange([
      ...value,
      { dateSale: new Date().toISOString(), name: "", value: 0, tax: 0 },
    ]);

  const removeAt = (i: number) => onChange(value.filter((_, idx) => idx !== i));
  const updateAt = (i: number, patch: Partial<TraceItem>) =>
    onChange(value.map((it, idx) => (idx === i ? { ...it, ...patch } : it)));

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-semibold">{title}</h3>
        <button
          type="button"
          className="rounded-lg border px-3 py-2 text-sm hover:bg-black/5 dark:border-white/10 dark:hover:bg-white/10"
          onClick={add}
        >
          Agregar trace
        </button>
      </div>

      {value.length === 0 ? (
        <p className="text-xs text-gray-500">Sin historial agregado.</p>
      ) : (
        <div className="space-y-3">
          {value.map((t, i) => (
            <div
              key={i}
              className="grid grid-cols-1 gap-3 rounded-xl border p-3 md:grid-cols-5 dark:border-white/10"
            >
              <input
                type="date"
                className="rounded-lg border p-2 text-sm dark:border-white/10"
                value={t.dateSale.slice(0, 10)}
                onChange={(e) =>
                  updateAt(i, { dateSale: `${e.target.value}T00:00:00Z` })
                }
              />
              <input
                className="rounded-lg border p-2 text-sm dark:border-white/10"
                placeholder="Nombre (ej. Venta, Arriendo)"
                value={t.name}
                onChange={(e) => updateAt(i, { name: e.target.value })}
              />
              <input
                type="number"
                className="rounded-lg border p-2 text-sm dark:border-white/10"
                placeholder="Valor"
                value={t.value}
                onChange={(e) => updateAt(i, { value: Number(e.target.value) })}
              />
              <input
                type="number"
                step="0.01"
                className="rounded-lg border p-2 text-sm dark:border-white/10"
                placeholder="Impuesto (ej. 0.01)"
                value={t.tax}
                onChange={(e) => updateAt(i, { tax: Number(e.target.value) })}
              />
              <div className="flex items-center">
                <button
                  type="button"
                  className="w-full rounded-lg border px-3 py-2 text-xs hover:bg-black/5 dark:border-white/10 dark:hover:bg-white/10"
                  onClick={() => removeAt(i)}
                >
                  Eliminar
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
