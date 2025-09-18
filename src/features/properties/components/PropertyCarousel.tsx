"use client";
import { useState, useMemo } from "react";
import ImageWithFallback from "@/components/ImageWithFallback";

export default function PropertyCarousel({
  images,
  badge,
  alt = "Foto de la propiedad",
}: {
  images: string[];
  badge?: React.ReactNode;  // ej: precio
  alt?: string;
}) {
  const [idx, setIdx] = useState(0);
  const slides = useMemo(
    () => (images || []).filter(Boolean),
    [images]
  );
  const n = slides.length;

  const prev = () => setIdx((i) => (i - 1 + n) % n);
  const next = () => setIdx((i) => (i + 1) % n);
  if (n === 0) {
    return (
      <div className="relative aspect-[4/3] bg-gray-100">
        <ImageWithFallback
          src={undefined}
          alt={alt}
          className="h-full w-full object-cover"
        />
      </div>
    );
  }

  return (
    <div className="relative aspect-[4/3] overflow-hidden">
      {/* Slides */}
      <div
        className="flex h-full w-full transition-transform duration-300"
        style={{ transform: `translateX(-${idx * 100}%)`, width: `${n * 100}%` }}
      >
        {slides.map((src, i) => (
          <div key={i} className="h-full w-full shrink-0 grow-0 basis-full">
            <ImageWithFallback
              src={src}
              alt={`${alt} ${i + 1}`}
              className="h-full w-full object-cover"
            />
          </div>
        ))}
      </div>

      {/* Badge (precio, etc) */}
      {badge && (
        <div className="pointer-events-none absolute left-3 top-3">
          <span className="rounded-full bg-black/70 px-3 py-1 text-xs text-white">
            {badge}
          </span>
        </div>
      )}

      {/* Controles */}
      {n > 1 && (
        <>
          <button
            type="button"
            onClick={prev}
            className="absolute left-2 top-1/2 -translate-y-1/2 rounded-full bg-black/40 p-2 text-white hover:bg-black/60"
            aria-label="Anterior"
          >
            ‹
          </button>
          <button
            type="button"
            onClick={next}
            className="absolute right-2 top-1/2 -translate-y-1/2 rounded-full bg-black/40 p-2 text-white hover:bg-black/60"
            aria-label="Siguiente"
          >
            ›
          </button>

          {/* Dots */}
          <div className="absolute bottom-2 left-0 right-0 flex justify-center gap-1.5">
            {slides.map((_, i) => (
              <button
                key={i}
                type="button"
                onClick={() => setIdx(i)}
                className={`h-2 w-2 rounded-full transition ${
                  idx === i ? "bg-white" : "bg-white/50 hover:bg-white/80"
                }`}
                aria-label={`Ir a la imagen ${i + 1}`}
              />
            ))}
          </div>
        </>
      )}
    </div>
  );
}
