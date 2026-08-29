"use client";

import { useEffect, useState } from "react";
import { Logo } from "./Logo";
import { nav, site } from "@/lib/site";

export function Nav() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<string>("");

  // Marca en la barra la sección que se está viendo.
  useEffect(() => {
    const sections = nav
      .map((n) => document.getElementById(n.id))
      .filter((el): el is HTMLElement => el !== null);

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) setActive(visible.target.id);
      },
      { rootMargin: "-45% 0px -45% 0px", threshold: [0, 0.25, 0.5, 1] },
    );

    sections.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  // Con el menú abierto: sin scroll de fondo y Esc lo cierra.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-line/80 bg-ink/85 backdrop-blur">
      <div className="mx-auto flex h-20 max-w-6xl items-center justify-between px-5 sm:px-8">
        <a
          href="#inicio"
          onClick={() => setOpen(false)}
          className="flex items-center gap-3"
        >
          <Logo className="h-10 w-10 text-brand" />
          <span className="hidden font-display text-lg font-semibold uppercase tracking-[0.18em] sm:block">
            {site.brand}
          </span>
          <span className="sr-only sm:hidden">{site.brand}</span>
        </a>

        <nav aria-label="Principal" className="hidden items-center gap-8 md:flex">
          {nav.slice(0, -1).map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              aria-current={active === item.id ? "true" : undefined}
              className={`font-display text-sm uppercase tracking-[0.16em] transition-colors ${
                active === item.id
                  ? "text-brand"
                  : "text-cream/70 hover:text-cream"
              }`}
            >
              {item.label}
            </a>
          ))}
          <a
            href="#contacto"
            className="bg-brand px-5 py-2.5 font-display text-sm uppercase tracking-[0.16em] text-cream transition-colors hover:bg-brand-soft"
          >
            Contacto
          </a>
        </nav>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls="menu-movil"
          aria-label={open ? "Cerrar menú" : "Abrir menú"}
          className="flex h-11 w-11 items-center justify-center border border-line md:hidden"
        >
          <span className="relative block h-4 w-6" aria-hidden="true">
            <span
              className={`absolute left-0 h-0.5 w-6 bg-cream transition-transform ${
                open ? "top-1/2 rotate-45" : "top-0"
              }`}
            />
            <span
              className={`absolute left-0 top-1/2 h-0.5 w-6 -translate-y-1/2 bg-cream transition-opacity ${
                open ? "opacity-0" : "opacity-100"
              }`}
            />
            <span
              className={`absolute left-0 h-0.5 w-6 bg-cream transition-transform ${
                open ? "top-1/2 -rotate-45" : "bottom-0"
              }`}
            />
          </span>
        </button>
      </div>

      <div
        id="menu-movil"
        hidden={!open}
        className="border-t border-line bg-ink md:hidden"
      >
        <nav aria-label="Principal móvil" className="flex flex-col px-5 py-4">
          {nav.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              onClick={() => setOpen(false)}
              className={`border-b border-line/60 py-4 font-display text-xl uppercase tracking-[0.14em] ${
                active === item.id ? "text-brand" : "text-cream"
              }`}
            >
              {item.label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}
