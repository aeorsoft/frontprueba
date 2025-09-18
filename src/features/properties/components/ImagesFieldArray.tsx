// src/features/properties/components/ImagesFieldArray.tsx
"use client";
import { useRef, useState } from "react";
import { uploadPropertyImage } from "@/features/properties/api/api";

export type ImageItem = { file: string; enabled: boolean };

export default function ImagesFieldArray({
  value,
  onChange,
  title = "Imágenes",
}: {
  value: ImageItem[];
  onChange: (next: ImageItem[]) => void;
  title?: string;
}) {
  const fileRef = useRef<HTMLInputElement>(null);
  const [uploading, setUploading] = useState(false);

  const addFromUrl = () => onChange([...value, { file: "", enabled: true }]);
  const removeAt = (i: number) => onChange(value.filter((_, idx) => idx !== i));
  const updateAt = (i: number, patch: Partial<ImageItem>) =>
    onChange(value.map((it, idx) => (idx === i ? { ...it, ...patch } : it)));

  async function pickFiles(files: FileList | null) {
    if (!files || files.length === 0) return;
    setUploading(true);
    try {
      const urls: string[] = [];
      for (const f of Array.from(files)) {
        const url = await uploadPropertyImage(f);
        urls.push(url);
      }
      onChange([...value, ...urls.map((u) => ({ file: u, enabled: true }))]);
    } finally {
      setUploading(false);
      if (fileRef.current) fileRef.current.value = "";
    }
  }

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-semibold">{title}</h3>
        <div className="flex gap-2">
          <input
            ref={fileRef}
            type="file"
            multiple
            accept="image/*"
            className="hidden"
            onChange={(e) => pickFiles(e.target.files)}
          />
          <button
            type="button"
            className="rounded-lg border px-3 py-2 text-sm hover:bg-black/5 dark:border-white/10 dark:hover:bg-white/10"
            onClick={() => fileRef.current?.click()}
            disabled={uploading}
          >
            {uploading ? "Subiendo..." : "Agregar (subir)"}
          </button>
          {/* <button 
            type="button"
            className="rounded-lg border px-3 py-2 text-sm hover:bg-black/5 dark:border-white/10 dark:hover:bg-white/10"
            onClick={addFromUrl}
          >
            Agregar por URL
          </button> */}
        </div>
      </div>

      {value.length === 0 ? (
        <p className="text-xs text-gray-500">Sin imágenes agregadas.</p>
      ) : (
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          {value.map((img, i) => (
            <div
              key={i}
              className="flex items-center gap-3 rounded-xl border p-3 dark:border-white/10"
            >
              <img
                src={img.file || "/placeholder.jpg"}
                alt={`img-${i}`}
                className="h-16 w-16 rounded object-cover border dark:border-white/10"
              />
              <div className="flex-1 space-y-2">
                <input  disabled={true}  type="hidden"
                  className="w-full rounded-lg border p-2 text-sm dark:border-white/10"
                  placeholder="URL de la imagen"
                  value={img.file}
                  onChange={(e) => updateAt(i, { file: e.target.value })}
                />
                <label className="flex items-center gap-2 text-xs">
                  <input
                    type="checkbox"
                    checked={img.enabled}
                    onChange={(e) => updateAt(i, { enabled: e.target.checked })}
                  />
                  Habilitada
                </label>
              </div>
              <button
                type="button"
                className="rounded-lg border px-2 py-2 text-xs hover:bg-black/5 dark:border-white/10 dark:hover:bg-white/10"
                onClick={() => removeAt(i)}
              >
                Eliminar
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
