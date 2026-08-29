"use client";

import { AnimatePresence, motion, useScroll, useTransform } from "framer-motion";
import { useEffect, useState } from "react";
import { Logo } from "./Logo";
import { useScrollLock } from "./SmoothScroll";
import { nav, site } from "@/lib/site";

const EASE = [0.22, 1, 0.36, 1] as const;

export function Nav() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<string>("");

  // La barra se opaca al bajar del hero.
  const { scrollY } = useScroll();
  const borderOpacity = useTransform(scrollY, [0, 120], [0, 1]);
  const bgOpacity = useTransform(scrollY, [0, 120], [0, 0.9]);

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

  // Con el menú abierto no se mueve el fondo (ni nativo ni Lenis).
  useScrollLock(open);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <motion.header
      initial={{ y: -80 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.8, ease: EASE, delay: 0.2 }}
      className="fixed inset-x-0 top-0 z-50"
    >
      <motion.div
        aria-hidden="true"
        style={{ opacity: bgOpacity }}
        className="absolute inset-0 bg-ink backdrop-blur"
      />
      <motion.div
        aria-hidden="true"
        style={{ opacity: borderOpacity }}
        className="absolute inset-x-0 bottom-0 h-px bg-line"
      />

      <div className="relative mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:h-20 sm:px-8">
        <motion.a
          href="#inicio"
          onClick={() => setOpen(false)}
          whileHover={{ x: 2 }}
          className="flex items-center gap-3"
        >
          <Logo className="h-9 w-9 text-brand sm:h-10 sm:w-10" />
          <span className="hidden font-display text-base font-semibold uppercase tracking-[0.14em] sm:block lg:text-lg lg:tracking-[0.18em]">
            {site.brand}
          </span>
          <span className="sr-only sm:hidden">{site.brand}</span>
        </motion.a>

        <nav aria-label="Principal" className="hidden items-center gap-8 md:flex">
          {nav.slice(0, -1).map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              aria-current={active === item.id ? "true" : undefined}
              className={`relative py-1 font-display text-sm uppercase tracking-[0.16em] transition-colors ${
                active === item.id
                  ? "text-brand"
                  : "text-cream/70 hover:text-cream"
              }`}
            >
              {item.label}
              {active === item.id && (
                <motion.span
                  layoutId="nav-activo"
                  className="absolute inset-x-0 -bottom-0.5 h-px bg-brand"
                  transition={{ duration: 0.4, ease: EASE }}
                />
              )}
            </a>
          ))}
          <motion.a
            href="#contacto"
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.96 }}
            transition={{ type: "spring", stiffness: 400, damping: 25 }}
            className="bg-brand px-5 py-2.5 font-display text-sm uppercase tracking-[0.16em] text-cream transition-colors hover:bg-brand-soft"
          >
            Contacto
          </motion.a>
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
            <motion.span
              animate={open ? { top: "50%", rotate: 45 } : { top: 0, rotate: 0 }}
              transition={{ duration: 0.3, ease: EASE }}
              className="absolute left-0 h-0.5 w-6 bg-cream"
            />
            <motion.span
              animate={{ opacity: open ? 0 : 1 }}
              transition={{ duration: 0.2 }}
              className="absolute left-0 top-1/2 h-0.5 w-6 -translate-y-1/2 bg-cream"
            />
            <motion.span
              animate={
                open ? { bottom: "50%", rotate: -45 } : { bottom: 0, rotate: 0 }
              }
              transition={{ duration: 0.3, ease: EASE }}
              className="absolute left-0 h-0.5 w-6 bg-cream"
            />
          </span>
        </button>
      </div>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            id="menu-movil"
            key="menu"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.4, ease: EASE }}
            className="relative max-h-[calc(100svh-4rem)] overflow-y-auto border-t border-line bg-ink md:hidden"
          >
            <nav
              aria-label="Principal móvil"
              className="flex flex-col px-5 pt-2 pb-6"
            >
              {nav.map((item, i) => (
                <motion.a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={() => setOpen(false)}
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.08 + i * 0.06, duration: 0.4, ease: EASE }}
                  className={`border-b border-line/60 py-4 font-display text-lg uppercase tracking-[0.14em] sm:text-xl ${
                    active === item.id ? "text-brand" : "text-cream"
                  }`}
                >
                  {item.label}
                </motion.a>
              ))}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
