"use client";
import { useRef, useState } from "react";
import { CreateOwner, Owner } from "@/types/models";
import { uploadOwnerPhoto } from "../api/api";

type Props = {
  initial?: Partial<Owner>;                    // si viene en edición, trae .photo
  onSubmit: (data: CreateOwner) => Promise<void>;
  onCancel?: () => void;
};

export default function OwnerForm({ initial = {}, onSubmit, onCancel }: Props) {
  const [form, setForm] = useState<CreateOwner>({
    name: initial.name ?? "",
    address: initial.address ?? "",
    photo: initial.photo ?? "",
    birthday:
      initial.birthday ??
      new Date().toISOString().slice(0, 10) + "T00:00:00Z",
  });

  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);

  const change = (k: keyof CreateOwner, v: any) =>
    setForm((f) => ({ ...f, [k]: v }));

  async function handlePick(file?: File) {
    if (!file) return;
    setUploading(true);
    try {
      const url = await uploadOwnerPhoto(file); // ← sube y devuelve URL pública
      change("photo", url);
    } finally {
      setUploading(false);
    }
  }

  return (
    <form
      className="space-y-3"
      onSubmit={async (e) => {
        e.preventDefault();
        setSaving(true);
        await onSubmit(form).finally(() => setSaving(false));
      }}
    >
      <input
        className="border p-2 w-full"
        placeholder="Name"
        value={form.name}
        onChange={(e) => change("name", e.target.value)}
      />
      <input
        className="border p-2 w-full"
        placeholder="Address"
        value={form.address ?? ""}
        onChange={(e) => change("address", e.target.value)}
      />

      {/* Foto: preview + cambiar/quitar */}
      <div className="flex items-center gap-4">
        <div className="relative">
          <img
            src={form.photo || "/placeholder-avatar.png"}
            alt="owner"
            className="h-20 w-20 object-cover rounded border"
          />
          {form.photo && (
            <button
              type="button"
              className="absolute -right-2 -top-2 text-xs bg-white/90 border rounded px-1"
              onClick={() => change("photo", "")}
              title="Quitar foto"
            >
              ×
            </button>
          )}
        </div>

        <input
          ref={fileRef}
          type="file"
          accept="image/*"
          className="hidden"
          onChange={(e) => handlePick(e.target.files?.[0] ?? undefined)}
        />
        <button
          type="button"
          className="px-3 py-2 border rounded"
          onClick={() => fileRef.current?.click()}
          disabled={uploading}
        >
          {uploading ? "Subiendo..." : form.photo ? "Cambiar foto" : "Subir foto"}
        </button>

        {/* también puedes editar la URL manualmente si quieres */}
        <input disabled={true}  type="hidden"
          className="border p-2 flex-1"
          placeholder="Photo URL"
          value={form.photo ?? ""}
          onChange={(e) => change("photo", e.target.value)}
        />
      </div>

      <input
        className="border p-2 w-full"
        type="date"
        value={form.birthday.slice(0, 10)}
        onChange={(e) => change("birthday", `${e.target.value}T00:00:00Z`)}
      />

      <div className="flex gap-2">
        <button className="bg-black text-white px-4 py-2 rounded" disabled={saving}>
          {saving ? "Guardando..." : "Guardar"}
        </button>
        {onCancel && (
          <button type="button" className="px-4 py-2 border rounded" onClick={onCancel}>
            Cancelar
          </button>
        )}
      </div>
    </form>
  );
}
