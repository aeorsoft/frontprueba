// app/page.tsx
import Image from "next/image";
import Link from "next/link";
import { Suspense } from "react";
import { Hero } from "@/components/marketing/hero";
import { siteConfig } from "@/config/site";

type Featured = { img: string; title: string; city: string; price: string };

const featured: Featured[] = [
  { img: "/prop-1.png", title: "Apto vista al mar", city: "Cartagena", price: "$ 450.000.000" },
  { img: "/prop-2.png", title: "Loft moderno",      city: "Medellín",  price: "$ 320.000.000" },
  { img: "/prop-3.png", title: "Casa familiar",      city: "Bogotá",    price: "$ 890.000.000" },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-white to-gray-50 dark:from-neutral-950 dark:to-neutral-950">
      {/* HERO (tu componente actual) */}
      <Hero />

      {/* BENEFICIOS */}
      <section className="mx-auto max-w-6xl px-6 py-12">
        <div className="mb-6">
          <h2 className="text-xl font-semibold">¿Por qué {siteConfig.name}?</h2>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {[
            { icon: "🔒", title: "Transacciones seguras", text: "Contratos claros, verificación y asesoría legal." },
            { icon: "⚡", title: "Proceso ágil",          text: "Agenda visitas, recibe ofertas y firma digitalmente." },
            { icon: "📍", title: "Ubicaciones top",        text: "Inmuebles en las mejores zonas de la ciudad." },
          ].map((f) => (
            <div
              key={f.title}
              className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-black/5 dark:bg-neutral-900 dark:ring-white/10"
            >
              <div className="mb-3 text-3xl">{f.icon}</div>
              <h3 className="text-lg font-semibold">{f.title}</h3>
              <p className="mt-1 text-sm text-gray-600 dark:text-gray-300">{f.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* PROPIEDADES DESTACADAS */}
      <section className="mx-auto max-w-6xl px-6 pb-2">
        <div className="mb-6 flex items-center justify-between">
          <h2 className="text-xl font-semibold">Propiedades destacadas</h2>
          <Link href="/properties" className="text-sm font-medium text-emerald-700 hover:underline dark:text-emerald-400">
            Ver todas →
          </Link>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((p) => (
            <article
              key={p.title}
              className="group overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-black/5 dark:bg-neutral-900 dark:ring-white/10"
            >
              <div className="relative aspect-[4/3] bg-gray-100">
                <Image
                  src={p.img}
                  alt={p.title}
                  fill
                  sizes="(max-width:1024px) 100vw, 33vw"
                  className="object-cover transition duration-300 group-hover:scale-105"
                  priority
                />
                <span className="absolute left-3 top-3 rounded-full bg-black/70 px-3 py-1 text-xs text-white">
                  {p.price}
                </span>
              </div>
              <div className="p-4">
                <h3 className="font-semibold">{p.title}</h3>
                <p className="text-sm text-gray-600 dark:text-gray-300">{p.city}</p>
                <div className="mt-3">
                  <Link
                    href="/properties"
                    className="inline-block rounded-lg border border-black/10 px-3 py-2 text-sm hover:bg-black/5 dark:border-white/10 dark:hover:bg-white/10"
                  >
                    Detalles
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* CÓMO FUNCIONA */}
      <section className="mx-auto max-w-6xl px-6 py-12">
        <h2 className="mb-6 text-xl font-semibold">¿Cómo funciona?</h2>
        <div className="grid gap-6 md:grid-cols-3">
          {[
            { n: "1", t: "Explora", d: "Filtra por zona, precio y características. Agenda visitas." },
            { n: "2", t: "Conecta", d: "Habla con propietarios verificados y recibe asesoría." },
            { n: "3", t: "Cierra",  d: "Negocia y firma con procesos seguros y transparentes." },
          ].map((s) => (
            <div
              key={s.t}
              className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-black/5 dark:bg-neutral-900 dark:ring-white/10"
            >
              <div className="mb-2 inline-flex h-8 w-8 items-center justify-center rounded-full bg-emerald-100 text-sm font-semibold text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-300">
                {s.n}
              </div>
              <h3 className="font-semibold">{s.t}</h3>
              <p className="mt-1 text-sm text-gray-600 dark:text-gray-300">{s.d}</p>
            </div>
          ))}
        </div>
      </section>

      {/* TESTIMONIOS */}
      <section className="mx-auto max-w-6xl px-6 pb-12">
        <h2 className="mb-6 text-xl font-semibold">Lo que dicen nuestros clientes</h2>
        <div className="grid gap-6 md:grid-cols-3">
          {[
            { q: "Encontré un apartamento frente al mar en una semana. Excelente acompañamiento.", a: "María P." },
            { q: "Publicar mi propiedad fue sencillo y recibí visitas al día siguiente.", a: "Carlos R." },
            { q: "Proceso claro y seguro. Recomendados si buscas rapidez.", a: "Laura S." },
          ].map((t, i) => (
            <figure
              key={i}
              className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-black/5 dark:bg-neutral-900 dark:ring-white/10"
            >
              <blockquote className="text-sm text-gray-700 dark:text-gray-200">“{t.q}”</blockquote>
              <figcaption className="mt-3 text-xs text-gray-500 dark:text-gray-400">— {t.a}</figcaption>
            </figure>
          ))}
        </div>
      </section>

      {/* CTA FINAL */}
      <section className="bg-gradient-to-r from-emerald-600 to-cyan-600">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-6 py-10 text-center text-white md:flex-row md:text-left">
          <div>
            <h3 className="text-lg font-semibold">¿Listo para publicar tu propiedad?</h3>
            <p className="text-white/90">Te ayudamos a conectar con los compradores ideales.</p>
          </div>
          <div className="flex gap-2">
            <Link href="/properties" className="rounded-full bg-white px-4 py-2 font-medium text-black hover:bg-white/90">
              Publicar ahora
            </Link>
            <Link href="/owners" className="rounded-full border border-white/70 px-4 py-2 font-medium hover:bg-white/10">
              Ver propietarios
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
