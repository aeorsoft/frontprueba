"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { siteConfig } from "@/config/site";
import { useTheme } from "@/lib/theme";
import { useFeatureFlag } from "@/lib/feature-flags";
import { cn } from "@/utils/cn";

const baseLinks = [
  { href: "/", label: "Inicio" },
  { href: "/owners", label: "Owners" },
  { href: "/properties", label: "Properties" },
  { href: "/tasks", label: "Tasks", flag: "experimentalTasks" as const },
];

export function MainNav() {
  const pathname = usePathname();
  const { theme, toggleTheme } = useTheme();
  const { enabled: experimentalTasks } = useFeatureFlag("experimentalTasks");
  const [open, setOpen] = useState(false);

  // filtra por feature flag
  const links = baseLinks.filter(
    (l) => (l.flag === "experimentalTasks" ? experimentalTasks : true)
  );

  const isActive = (href: string) =>
    pathname === href || (href !== "/" && pathname.startsWith(href));

  return (
    <header className="sticky top-0 z-50">
      {/* Cinta superior con claim */}
      <div className="hidden md:block bg-gradient-to-r from-emerald-600 to-cyan-600 text-white text-xs">
        <div className="mx-auto max-w-6xl px-4 py-1.5 flex items-center justify-between">
          <p className="opacity-90">
            🏙️ Vive donde sueñas — compra y arrienda con confianza.
          </p>
          <p className="opacity-90">☎︎ +57 300 000 0000</p>
        </div>
      </div>

      {/* Nav principal */}
      <nav className="backdrop-blur supports-[backdrop-filter]:bg-white/70 dark:supports-[backdrop-filter]:bg-neutral-900/70 bg-white/80 dark:bg-neutral-900/80 shadow-sm">
        <div className="mx-auto max-w-6xl px-4">
          <div className="h-14 md:h-16 flex items-center justify-between gap-6">
            {/* Marca */}
            <Link href="/" className="flex items-center gap-3">
              {/* Usa /logo.svg si lo tienes en public; si no, se ve el emoji */}
              <span className="text-2xl">🏠</span>
              <div className="leading-tight">
                <div className="font-bold">{siteConfig.name}</div>
                <div className="text-xs text-neutral-500 dark:text-neutral-400 -mt-1">
                  Inmobiliaria & PropTech
                </div>
              </div>
            </Link>

            {/* Menú desktop */}
            <ul className="hidden md:flex items-center gap-1 text-sm">
              {links.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className={cn(
                      "rounded-md px-3 py-2 transition-colors",
                      isActive(link.href)
                        ? "bg-black text-white dark:bg-white dark:text-black"
                        : "hover:bg-black/10 dark:hover:bg-white/10"
                    )}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>

            {/* Acciones */}
            <div className="hidden md:flex items-center gap-3">
              <Link
                href="/properties"
                className="rounded-full px-4 py-2 text-sm font-medium bg-emerald-600 text-white hover:bg-emerald-700"
              >
                Publica tu propiedad
              </Link>
              <button
                type="button"
                onClick={toggleTheme}
                className="rounded-full px-3 py-2 text-xs font-medium uppercase tracking-wide border border-black/10 dark:border-white/10 hover:bg-black/10 dark:hover:bg-white/10"
                aria-label="Cambiar tema"
              >
                {theme === "dark" ? "Light" : "Dark"} mode
              </button>
            </div>

            {/* Botones móvil */}
            <div className="md:hidden flex items-center gap-2">
              <button
                type="button"
                onClick={toggleTheme}
                className="rounded-md px-2 py-2 text-xs border border-black/10 dark:border-white/10"
                aria-label="Cambiar tema"
              >
                {theme === "dark" ? "☀️" : "🌙"}
              </button>
              <button
                type="button"
                onClick={() => setOpen((v) => !v)}
                className="rounded-md px-2 py-2 border border-black/10 dark:border-white/10"
                aria-label="Abrir menú"
              >
                {open ? "✕" : "☰"}
              </button>
            </div>
          </div>
        </div>

        {/* Menú móvil desplegable */}
        {open && (
          <div className="md:hidden border-t border-black/10 dark:border-white/10">
            <div className="mx-auto max-w-6xl px-4 py-3 flex flex-col gap-2">
              {links.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className={cn(
                    "rounded-md px-3 py-2 text-sm transition-colors",
                    isActive(link.href)
                      ? "bg-black text-white dark:bg-white dark:text-black"
                      : "hover:bg-black/10 dark:hover:bg-white/10"
                  )}
                >
                  {link.label}
                </Link>
              ))}
              <Link
                href="/properties"
                onClick={() => setOpen(false)}
                className="mt-1 rounded-lg px-3 py-2 text-sm font-medium text-white bg-emerald-600 hover:bg-emerald-700 text-center"
              >
                Publica tu propiedad
              </Link>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
