import Link from "next/link";
import { siteConfig } from "@/config/site";

function GitHubIcon(props: React.ComponentProps<"svg">) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="h-5 w-5" {...props}>
      <path
        fill="currentColor"
        d="M12 .5A11.5 11.5 0 0 0 .5 12.4c0 5.25 3.4 9.7 8.13 11.27.6.1.83-.26.83-.58
        0-.29-.01-1.06-.02-2.08-3.31.73-4.01-1.6-4.01-1.6-.55-1.44-1.35-1.82-1.35-1.82-1.1-.77.09-.76.09-.76
        1.22.09 1.86 1.28 1.86 1.28 1.08 1.9 2.83 1.35 3.52 1.03.11-.79.42-1.35.76-1.66-2.64-.31-5.41-1.36-5.41-6.06
        0-1.34.47-2.43 1.25-3.29-.13-.31-.54-1.57.12-3.26 0 0 1.01-.33 3.3 1.25.96-.27 1.98-.4 3-.4s2.04.14 3 .4
        c2.28-1.58 3.29-1.25 3.29-1.25.66 1.69.25 2.95.12 3.26.78.86 1.25 1.95 1.25 3.29 0 4.72-2.78 5.74-5.43 6.05.43.38.82 1.12.82 2.26
        0 1.63-.02 2.94-.02 3.34 0 .32.22.7.84.58A11.51 11.51 0 0 0 23.5 12.4 11.5 11.5 0 0 0 12 .5Z"
      />
    </svg>
  );
}

export function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="mt-16 text-sm">
      {/* CTA superior */}
      <section className="bg-gradient-to-r from-emerald-600 to-cyan-600 text-white">
        <div className="mx-auto flex max-w-6xl flex-col items-center gap-3 px-4 py-8 text-center sm:flex-row sm:justify-between sm:text-left">
          <div>
            <h3 className="text-lg font-semibold">
              ¿Listo para publicar tu propiedad?
            </h3>
            <p className="text-white/90">
              Te ayudamos a conectar con los compradores ideales.
            </p>
          </div>
          <div className="flex gap-2">
            <Link
              href="/properties"
              className="rounded-full bg-white px-4 py-2 font-medium text-black hover:bg-white/90"
            >
              Publicar ahora
            </Link>
            <Link
              href="/owners"
              className="rounded-full border border-white/70 px-4 py-2 font-medium hover:bg-white/10"
            >
              Ver propietarios
            </Link>
          </div>
        </div>
      </section>

      {/* Footer principal */}
      <section className="border-t border-black/10 bg-white dark:border-white/10 dark:bg-neutral-950">
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-10 px-4 py-12 sm:grid-cols-2 lg:grid-cols-4">
          {/* Marca */}
          <div>
            <div className="mb-3 flex items-center gap-2">
              <span className="text-2xl">🏠</span>
              <span className="text-base font-semibold">{siteConfig.name}</span>
            </div>
            <p className="max-w-xs text-gray-600 dark:text-gray-300">
              Plataforma inmobiliaria moderna para gestionar propietarios y
              propiedades de forma sencilla.
            </p>

            <div className="mt-4 flex items-center gap-3">
              <a
                href={siteConfig.links?.github ?? "#"}
                className="rounded-full p-2 text-gray-600 ring-1 ring-black/10 transition hover:bg-black/5 hover:text-black dark:text-gray-300 dark:ring-white/10 dark:hover:bg-white/10 dark:hover:text-white"
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub"
                title="GitHub"
              >
                <GitHubIcon />
              </a>
              {/* Añade más redes si las tienes en siteConfig */}
            </div>
          </div>

          {/* Navegación */}
          <nav>
            <h4 className="mb-3 font-semibold">Navegación</h4>
            <ul className="space-y-2 text-gray-600 dark:text-gray-300">
              <li>
                <Link className="hover:underline" href="/">
                  Inicio
                </Link>
              </li>
              <li>
                <Link className="hover:underline" href="/owners">
                  Owners
                </Link>
              </li>
              <li>
                <Link className="hover:underline" href="/properties">
                  Properties
                </Link>
              </li>
              <li>
                <Link className="hover:underline" href="/tasks">
                  Tasks
                </Link>
              </li>
            </ul>
          </nav>

          {/* Recursos */}
          <div>
            <h4 className="mb-3 font-semibold">Recursos</h4>
            <ul className="space-y-2 text-gray-600 dark:text-gray-300">
              <li>
                <a
                  className="hover:underline"
                  href={siteConfig.links?.docs ?? "#"}
                  target="_blank"
                  rel="noreferrer"
                >
                  Documentación
                </a>
              </li>
              <li>
                <a
                  className="hover:underline"
                  href={siteConfig.links?.github ?? "#"}
                  target="_blank"
                  rel="noreferrer"
                >
                  Repositorio
                </a>
              </li>
            </ul>
          </div>

          {/* Contacto */}
          <address className="not-italic">
            <h4 className="mb-3 font-semibold">Contacto</h4>
            <ul className="space-y-2 text-gray-600 dark:text-gray-300">
              <li>📍 Cra 10 #20-30, Bogotá</li>
              <li>
                📞{" "}
                <a className="hover:underline" href="tel:+573000000000">
                  +57 300 000 0000
                </a>
              </li>
              <li>
                ✉️{" "}
                <a
                  className="hover:underline"
                  href="mailto:info@inmobiliaria.test"
                >
                  info@inmobiliaria.test
                </a>
              </li>
            </ul>
          </address>
        </div>

        {/* Barra legal */}
        <div className="border-t border-black/10 px-4 py-5 text-xs text-gray-600 dark:border-white/10 dark:text-gray-400">
          <div className="mx-auto flex w-full max-w-6xl flex-col items-center justify-between gap-2 sm:flex-row">
            <p>
              © {year} {siteConfig.name}. Todos los derechos reservados.
            </p>
            <div className="flex items-center gap-4">
              <Link className="hover:underline" href="/privacy">
                Política de privacidad
              </Link>
              <Link className="hover:underline" href="/terms">
                Términos de uso
              </Link>
            </div>
          </div>
        </div>
      </section>
    </footer>
  );
}
