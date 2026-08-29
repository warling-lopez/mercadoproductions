"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { site, works, type Work } from "@/lib/site";
import { SectionTitle } from "./SectionTitle";

const TODO = "Todo";

export function WorkSection() {
  const [filter, setFilter] = useState<string>(TODO);
  const [openWork, setOpenWork] = useState<Work | null>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const lastFocused = useRef<HTMLElement | null>(null);

  const categories = useMemo(() => {
    const used = site.disciplines.filter((d) =>
      works.some((w) => w.category === d),
    );
    return [TODO, ...used];
  }, []);

  const visible = useMemo(
    () => (filter === TODO ? works : works.filter((w) => w.category === filter)),
    [filter],
  );

  // Modal: bloquea el fondo, cierra con Esc y devuelve el foco al abrir/cerrar.
  useEffect(() => {
    if (!openWork) return;
    lastFocused.current = document.activeElement as HTMLElement | null;
    closeRef.current?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpenWork(null);
    };
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);

    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKey);
      lastFocused.current?.focus();
    };
  }, [openWork]);

  return (
    <section id="trabajos" className="border-t border-line py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionTitle eyebrow="01 — Portafolio" title="Trabajos" />

        {works.length > 0 && (
          <div
            role="group"
            aria-label="Filtrar trabajos por categoría"
            className="mt-10 flex flex-wrap gap-2"
          >
            {categories.map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => setFilter(c)}
                aria-pressed={filter === c}
                className={`px-5 py-2.5 font-display text-xs uppercase tracking-[0.18em] transition-colors ${
                  filter === c
                    ? "bg-brand text-cream"
                    : "border border-line text-cream/65 hover:border-cream/50 hover:text-cream"
                }`}
              >
                {c}
              </button>
            ))}
          </div>
        )}

        {works.length === 0 ? (
          <EmptyState />
        ) : (
          <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {visible.map((w) => (
              <li key={w.id}>
                <button
                  type="button"
                  onClick={() => setOpenWork(w)}
                  className="group block w-full text-left"
                >
                  <span className="relative block aspect-video overflow-hidden bg-surface">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={w.poster}
                      alt=""
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <span className="absolute inset-0 flex items-center justify-center bg-ink/45 opacity-0 transition-opacity group-hover:opacity-100">
                      <PlayIcon className="h-12 w-12 text-cream" />
                    </span>
                  </span>
                  <span className="mt-4 flex items-baseline justify-between gap-4">
                    <span className="font-display text-lg uppercase tracking-wide text-cream">
                      {w.title}
                    </span>
                    <span className="font-display text-xs uppercase tracking-[0.18em] text-brand">
                      {w.category}
                    </span>
                  </span>
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>

      {openWork && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={openWork.title}
          onClick={(e) => {
            if (e.target === e.currentTarget) setOpenWork(null);
          }}
          className="fixed inset-0 z-[60] flex items-center justify-center bg-ink/95 p-4 sm:p-8"
        >
          <div className="w-full max-w-4xl">
            <div className="flex items-center justify-between gap-4 pb-3">
              <p className="font-display text-lg uppercase tracking-wide text-cream">
                {openWork.title}
              </p>
              <button
                ref={closeRef}
                type="button"
                onClick={() => setOpenWork(null)}
                aria-label="Cerrar"
                className="flex h-10 w-10 items-center justify-center border border-line text-cream hover:bg-brand"
              >
                <span aria-hidden="true">✕</span>
              </button>
            </div>
            <video
              key={openWork.id}
              src={openWork.video}
              poster={openWork.poster}
              controls
              autoPlay
              playsInline
              className="aspect-video w-full bg-black"
            />
          </div>
        </div>
      )}
    </section>
  );
}

function EmptyState() {
  return (
    <div className="mt-10">
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3" aria-hidden="true">
        {[0, 1, 2].map((i) => (
          <div
            key={i}
            className="flex aspect-video items-center justify-center border border-dashed border-line bg-surface/60"
          >
            <PlayIcon className="h-10 w-10 text-cream/15" />
          </div>
        ))}
      </div>
      <p className="mt-8 max-w-xl text-cream/60">
        Todavía no hay piezas publicadas en este portafolio. En cuanto{" "}
        {site.person.split(" ")[0]} comparta su material, aparecerá aquí.
      </p>
      <a
        href={site.instagram}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-6 inline-flex items-center gap-2 font-display text-sm uppercase tracking-[0.18em] text-brand hover:text-cream"
      >
        Ver {site.handle} en Instagram
        <span aria-hidden="true">↗</span>
      </a>
    </div>
  );
}

function PlayIcon({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M8 5.5v13l11-6.5z" />
    </svg>
  );
}
