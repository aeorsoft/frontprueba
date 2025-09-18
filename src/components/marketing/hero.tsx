import Image from "next/image";
import Link from "next/link";
import { siteConfig } from "@/config/site";

type Props = {
  /** Imagen del hero (archivo en /public). Ej: "/hero.jpg" */
  imageSrc?: string;
  /** Muestra el bloque de textos/CTAs encima de la imagen */
  withText?: boolean;
  /** Alt de la imagen para accesibilidad */
  alt?: string;
  /** Altura del hero (tailwind class) */
  heightClass?: string;
};

export  function Hero({
  imageSrc = "/hero.png",          // cámbialo a /hero.png si ese usas
  withText = true,
  alt = "Edificios modernos",
  heightClass = "h-[420px] md:h-[480px]",
}: Props) {
  return (
    <section className="relative isolate">
      <div className={`relative w-full ${heightClass}`}>
        {/* Imagen optimizada (server-friendly, sin onError) */}
        <Image
          src={imageSrc}
          alt={alt}
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />

        {/* Overlay (gradiente sutil) */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-black/10" />

        {/* Texto/CTAs opcionales */}
        {withText && (
          <div className="absolute inset-0">
            <div className="mx-auto flex h-full max-w-6xl items-center px-6">
              <div className="max-w-2xl text-white">
                <p className="mb-2 text-xs font-semibold uppercase tracking-[0.25em] text-white/80">
                  {siteConfig.name}
                </p>
                <h1 className="text-3xl font-bold leading-tight sm:text-5xl">
                  Encuentra tu próximo hogar con confianza
                </h1>
                <p className="mt-3 text-white/90">
                  {siteConfig.description ??
                    "Gestionamos propietarios y propiedades con tecnología y una experiencia impecable."}
                </p>
                <div className="mt-6 flex flex-col gap-2 sm:flex-row">
                  <Link
                    href="/properties"
                    className="rounded-xl bg-emerald-600 px-5 py-3 text-sm font-medium text-white shadow hover:bg-emerald-700"
                  >
                    Explorar propiedades
                  </Link>
                  <Link
                    href="/owners"
                    className="rounded-xl border border-white/40 bg-white/10 px-5 py-3 text-sm font-medium text-white backdrop-blur hover:bg-white/20"
                  >
                    Ver propietarios
                  </Link>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
