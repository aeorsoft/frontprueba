"use client";
import { useMemo } from "react";
import { Property } from "@/types/models";
import PropertyCarousel from "./PropertyCarousel";

export default function PropertyCard({
  item,
  onEdit,
}: {
  item: Property;
  onEdit: (p: Property) => void;
}) {
  // Construye el arreglo de imágenes: mainImage + images.enabled
  const imgs = useMemo(() => {
    const arr = [
      item.mainImage,
      ...(item.images ?? [])
        .filter((i) => i?.enabled)
        .map((i) => i.file),
    ].filter(Boolean) as string[];
    // quita duplicados preservando orden
    return Array.from(new Set(arr));
  }, [item]);

  return (
    <div className="group overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-black/5 dark:bg-neutral-900 dark:ring-white/10">
      <PropertyCarousel
        images={imgs}
        badge={item.price?.toLocaleString?.() || undefined}
        alt={item.name}
      />
      <div className="p-4">
        <h3 className="font-semibold">{item.name}</h3>
        <p className="text-sm text-gray-600 dark:text-gray-300">{item.address}</p>
        <div className="pt-2">
          <button
            className="rounded-lg border px-3 py-2 text-sm hover:bg-black/5 dark:border-white/10 dark:hover:bg-white/10"
            onClick={() => onEdit(item)}
          >
            Editar
          </button>
        </div>
      </div>
    </div>
  );
}
