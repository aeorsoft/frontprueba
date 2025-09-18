"use client";
import { Owner } from "@/types/models";

export default function OwnerCard({
  owner,
  onEdit,
}: { owner: Owner; onEdit: (o: Owner) => void }) {
  const img = owner.photo || "/placeholder-avatar.png";
  return (
    <div className="group rounded-2xl overflow-hidden shadow-sm ring-1 ring-black/5 bg-white hover:shadow-lg transition">
      <div className="aspect-[3/2] overflow-hidden bg-gray-100">
        <img
          src={img}
          alt={owner.name}
          className="w-full h-full object-cover group-hover:scale-105 transition"
          onError={(e) => ((e.currentTarget.src = "/placeholder-avatar.png"))}
        />
      </div>
      <div className="p-4 space-y-2">
        <h3 className="text-lg font-semibold">{owner.name}</h3>
        <p className="text-sm text-gray-600">{owner.address || "Sin dirección"}</p>
        <p className="text-xs text-gray-500">
          Cumpleaños: {owner.birthday?.slice(0, 10)}
        </p>
        <div className="pt-2">
          <button
            className="inline-flex items-center px-3 py-2 text-sm rounded-lg bg-black text-white hover:bg-gray-800"
            onClick={() => onEdit(owner)}
          >
            Editar
          </button>
        </div>
      </div>
    </div>
  );
}
