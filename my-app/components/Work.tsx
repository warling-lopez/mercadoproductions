"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useMemo, useRef, useState } from "react";
import { riseUp, stagger } from "./Reveal";
import { useScrollLock } from "./SmoothScroll";
import { site, works, type Work } from "@/lib/site";
import { SectionTitle } from "./SectionTitle";

const TODO = "Todo";
const EASE = [0.22, 1, 0.36, 1] as const;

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

  // Modal: congela el scroll, cierra con Esc y devuelve el foco al cerrar.
  useScrollLock(openWork !== null);

  useEffect(() => {
    if (!openWork) return;
    lastFocused.current = document.activeElement as HTMLElement | null;
    closeRef.current?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpenWork(null);
    };
    window.addEventListener("keydown", onKey);

    return () => {
      window.removeEventListener("keydown", onKey);
      lastFocused.current?.focus();
    };
  }, [openWork]);

  return (
    <section id="trabajos" className="border-t border-line py-20 sm:py-28 lg:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionTitle eyebrow="01 — Portafolio" title="Trabajos" />

        {works.length > 0 && (
          <motion.div
            role="group"
            aria-label="Filtrar trabajos por categoría"
            variants={stagger}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.5 }}
            className="mt-10 flex flex-wrap gap-2"
          >
            {categories.map((c) => (
              <motion.button
                key={c}
                variants={riseUp}
                type="button"
                onClick={() => setFilter(c)}
                aria-pressed={filter === c}
                whileTap={{ scale: 0.95 }}
                className={`relative px-4 py-2.5 font-display text-[0.7rem] uppercase tracking-[0.14em] transition-colors sm:px-5 sm:text-xs sm:tracking-[0.18em] ${
                  filter === c
                    ? "text-cream"
                    : "border border-line text-cream/65 hover:border-cream/50 hover:text-cream"
                }`}
              >
                {filter === c && (
                  <motion.span
                    layoutId="filtro-activo"
                    className="absolute inset-0 bg-brand"
                    transition={{ duration: 0.35, ease: EASE }}
                  />
                )}
                <span className="relative">{c}</span>
              </motion.button>
            ))}
          </motion.div>
        )}

        {works.length === 0 ? (
          <EmptyState />
        ) : (
          <motion.ul
            layout
            className="mt-10 grid gap-5 xs:grid-cols-2 lg:grid-cols-3"
          >
            <AnimatePresence mode="popLayout">
              {visible.map((w) => (
                <motion.li
                  key={w.id}
                  layout
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.94 }}
                  transition={{ duration: 0.45, ease: EASE }}
                >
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
                        className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                      <span className="absolute inset-0 flex items-center justify-center bg-ink/45 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                        <PlayIcon className="h-12 w-12 text-cream transition-transform duration-300 group-hover:scale-110" />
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
                </motion.li>
              ))}
            </AnimatePresence>
          </motion.ul>
        )}
      </div>

      <AnimatePresence>
        {openWork && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={openWork.title}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={(e) => {
              if (e.target === e.currentTarget) setOpenWork(null);
            }}
            className="fixed inset-0 z-[60] flex items-center justify-center overflow-y-auto bg-ink/95 p-3 sm:p-8"
          >
            <motion.div
              initial={{ opacity: 0, y: 28, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20, scale: 0.97 }}
              transition={{ duration: 0.4, ease: EASE }}
              className="my-auto w-full max-w-4xl"
            >
              <div className="flex items-center justify-between gap-3 pb-3">
                <p className="font-display text-base uppercase tracking-wide text-cream sm:text-lg">
                  {openWork.title}
                </p>
                <motion.button
                  ref={closeRef}
                  type="button"
                  onClick={() => setOpenWork(null)}
                  aria-label="Cerrar"
                  whileHover={{ rotate: 90 }}
                  transition={{ duration: 0.3, ease: EASE }}
                  className="flex h-10 w-10 items-center justify-center border border-line text-cream hover:bg-brand"
                >
                  <span aria-hidden="true">✕</span>
                </motion.button>
              </div>
              <video
                key={openWork.id}
                src={openWork.video}
                poster={openWork.poster}
                controls
                autoPlay
                playsInline
                className="aspect-video max-h-[calc(100svh-8rem)] w-full bg-black object-contain"
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

function EmptyState() {
  return (
    <motion.div
      variants={stagger}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.2 }}
      className="mt-10"
    >
      <div className="grid gap-5 xs:grid-cols-2 lg:grid-cols-3" aria-hidden="true">
        {[0, 1, 2].map((i) => (
          <motion.div
            key={i}
            variants={riseUp}
            className="flex aspect-video items-center justify-center border border-dashed border-line bg-surface/60"
          >
            <motion.span
              animate={{ opacity: [0.15, 0.4, 0.15] }}
              transition={{
                duration: 2.4,
                repeat: Infinity,
                delay: i * 0.4,
                ease: "easeInOut",
              }}
            >
              <PlayIcon className="h-10 w-10 text-cream" />
            </motion.span>
          </motion.div>
        ))}
      </div>
      <motion.p
        variants={riseUp}
        className="mt-8 max-w-xl text-sm text-cream/60 sm:text-base"
      >
        Todavía no hay piezas publicadas en este portafolio. En cuanto{" "}
        {site.person.split(" ")[0]} comparta su material, aparecerá aquí.
      </motion.p>
      <motion.a
        variants={riseUp}
        href={site.instagram}
        target="_blank"
        rel="noopener noreferrer"
        whileHover={{ x: 4 }}
        className="mt-6 inline-flex items-center gap-2 font-display text-xs uppercase tracking-[0.14em] text-brand hover:text-cream sm:text-sm sm:tracking-[0.18em]"
      >
        Ver {site.handle} en Instagram
        <span aria-hidden="true">↗</span>
      </motion.a>
    </motion.div>
  );
}

function PlayIcon({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M8 5.5v13l11-6.5z" />
    </svg>
  );
}
