"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { Logo } from "./Logo";
import { riseUp, drawLine, stagger } from "./Reveal";
import { site } from "@/lib/site";

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  // Parallax suave: el contenido se rezaga y se desvanece al salir.
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "22%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.75], [1, 0]);

  return (
    <section
      ref={ref}
      id="inicio"
      className="grain relative flex min-h-[100svh] items-end overflow-hidden pt-24 pb-14 sm:pt-28 sm:pb-16"
    >
      {/* Halo de marca: color plano difuminado en el fondo, no en el texto. */}
      <motion.div
        aria-hidden="true"
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.6, ease: [0.22, 1, 0.36, 1] }}
        className="pointer-events-none absolute -left-1/3 top-1/4 aspect-square w-[130vw] rounded-full bg-brand/20 blur-[90px] sm:-left-40 sm:w-[38rem] sm:blur-[140px]"
      />

      <motion.div
        style={{ y, opacity }}
        variants={stagger}
        initial="hidden"
        animate="show"
        className="relative mx-auto w-full max-w-6xl px-5 sm:px-8"
      >
        <motion.div variants={riseUp}>
          <Logo className="mb-8 h-14 w-14 text-brand sm:mb-10 sm:h-20 sm:w-20" />
        </motion.div>

        <motion.p
          variants={riseUp}
          className="font-display text-[0.65rem] uppercase tracking-[0.22em] text-brand sm:text-sm sm:tracking-[0.4em]"
        >
          {site.headline.join(" · ")}
        </motion.p>

        <h1 className="mt-4 font-display text-[clamp(2.75rem,13vw,8.5rem)] font-bold uppercase leading-[0.92] tracking-tight text-cream sm:mt-5">
          {["Mercado", "Productions"].map((word) => (
            <span key={word} className="block overflow-hidden pb-[0.06em]">
              <motion.span
                variants={{
                  hidden: { y: "110%" },
                  show: {
                    y: "0%",
                    transition: { duration: 0.9, ease: [0.22, 1, 0.36, 1] },
                  },
                }}
                className="block"
              >
                {word}
              </motion.span>
            </span>
          ))}
        </h1>

        <motion.div
          variants={drawLine}
          className="mt-7 h-px w-full max-w-md origin-left bg-brand sm:mt-8"
        />

        <motion.p
          variants={riseUp}
          className="mt-7 max-w-xl text-base leading-relaxed text-cream/75 sm:mt-8 sm:text-xl"
        >
          {site.tagline}
        </motion.p>
        <motion.p
          variants={riseUp}
          className="mt-3 font-display text-xs uppercase tracking-[0.18em] text-cream/55 sm:text-sm sm:tracking-[0.24em]"
        >
          {site.person} — {site.occupation}
        </motion.p>

        <motion.div
          variants={riseUp}
          className="mt-10 flex flex-col gap-3 sm:mt-12 sm:flex-row sm:items-center"
        >
          <motion.a
            href="#trabajos"
            whileHover={{ y: -3 }}
            whileTap={{ scale: 0.97 }}
            transition={{ type: "spring", stiffness: 400, damping: 25 }}
            className="inline-flex w-full items-center justify-center bg-brand px-8 py-4 font-display text-sm uppercase tracking-[0.2em] text-cream transition-colors hover:bg-brand-soft sm:w-auto"
          >
            Ver trabajos
          </motion.a>
          <motion.a
            href="#contacto"
            whileHover={{ y: -3 }}
            whileTap={{ scale: 0.97 }}
            transition={{ type: "spring", stiffness: 400, damping: 25 }}
            className="inline-flex w-full items-center justify-center border border-cream/35 px-8 py-4 font-display text-sm uppercase tracking-[0.2em] text-cream transition-colors hover:border-cream hover:bg-cream hover:text-ink sm:w-auto"
          >
            Escríbeme
          </motion.a>
        </motion.div>
      </motion.div>
    </section>
  );
}
