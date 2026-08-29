"use client";

import Lenis from "lenis";
// Lenis pone height:auto en html/body y gestiona el bloqueo con .lenis-stopped
import "lenis/dist/lenis.css";
import {
  createContext,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";

const LenisContext = createContext<Lenis | null>(null);

/** Instancia de Lenis compartida (null si el usuario pidió menos movimiento). */
export function useLenis() {
  return useContext(LenisContext);
}

/** Altura de la barra fija: h-16 en móvil, h-20 desde sm. */
function navOffset() {
  return window.matchMedia("(min-width: 40rem)").matches ? -80 : -64;
}

export function SmoothScroll({ children }: { children: ReactNode }) {
  const [lenis, setLenis] = useState<Lenis | null>(null);
  const rafId = useRef<number | undefined>(undefined);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reduced.matches) return;

    const instance = new Lenis({
      duration: 1.1,
      easing: (t) => 1 - Math.pow(1 - t, 3),
      smoothWheel: true,
      // en táctil se deja el scroll nativo: se siente mejor y no pelea con el navegador
      syncTouch: false,
    });

    const raf = (time: number) => {
      instance.raf(time);
      rafId.current = requestAnimationFrame(raf);
    };
    rafId.current = requestAnimationFrame(raf);
    setLenis(instance);

    return () => {
      if (rafId.current !== undefined) cancelAnimationFrame(rafId.current);
      instance.destroy();
      setLenis(null);
    };
  }, []);

  // Los enlaces #ancla pasan por Lenis, con el desfase de la barra fija.
  useEffect(() => {
    if (!lenis) return;

    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey) return;
      const anchor = (e.target as HTMLElement).closest<HTMLAnchorElement>(
        'a[href^="#"]',
      );
      if (!anchor) return;

      const id = anchor.getAttribute("href")?.slice(1);
      const target = id ? document.getElementById(id) : null;
      if (!target) return;

      e.preventDefault();
      lenis.scrollTo(target, { offset: navOffset() });
      // el hash sigue actualizándose para que la URL se pueda compartir
      history.pushState(null, "", `#${id}`);
    };

    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, [lenis]);

  return (
    <LenisContext.Provider value={lenis}>{children}</LenisContext.Provider>
  );
}

/**
 * Congela el scroll mientras hay un overlay abierto (menú móvil, modal).
 * Detiene Lenis y bloquea el body para que tampoco se mueva el scroll nativo.
 */
export function useScrollLock(locked: boolean) {
  const lenis = useLenis();

  useEffect(() => {
    if (!locked) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    lenis?.stop();
    return () => {
      document.body.style.overflow = previous;
      lenis?.start();
    };
  }, [locked, lenis]);
}
