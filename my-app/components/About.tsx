"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { Logo } from "./Logo";
import { riseUp, stagger } from "./Reveal";
import { site } from "@/lib/site";
import { SectionTitle } from "./SectionTitle";

export function About() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  // El logo flota dentro de su marco mientras la sección cruza la pantalla.
  const logoY = useTransform(scrollYProgress, [0, 1], ["-12%", "12%"]);

  return (
    <section id="sobre" className="border-t border-line py-20 sm:py-28 lg:py-32">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 sm:gap-12 sm:px-8 lg:grid-cols-[1fr_1.2fr] lg:gap-20">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, scale: 0.94 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="grain relative mx-auto flex aspect-square w-full max-w-sm items-center justify-center overflow-hidden bg-brand lg:mx-0 lg:max-w-none"
        >
          <motion.div style={{ y: logoY }} className="relative h-1/2 w-1/2">
            <Logo className="h-full w-full text-brand" />
          </motion.div>
        </motion.div>

        <div className="flex flex-col justify-center">
          <SectionTitle eyebrow="03 — Perfil" title="Sobre mí" />

          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.3 }}
          >
            <motion.p
              variants={riseUp}
              className="mt-8 font-display text-[clamp(1.6rem,7vw,2.25rem)] uppercase leading-tight tracking-wide text-cream"
            >
              {site.person}
            </motion.p>
            <motion.p
              variants={riseUp}
              className="mt-3 font-display text-xs uppercase tracking-[0.18em] text-brand sm:text-sm sm:tracking-[0.24em]"
            >
              {site.occupation}
            </motion.p>
            <motion.p
              variants={riseUp}
              className="mt-8 max-w-xl text-base leading-relaxed text-cream/75 sm:text-lg"
            >
              {site.tagline}
            </motion.p>

            <motion.dl
              variants={riseUp}
              className="mt-10 grid max-w-md grid-cols-1 gap-px border border-line bg-line sm:grid-cols-2"
            >
              <div className="bg-ink p-5">
                <dt className="font-display text-xs uppercase tracking-[0.2em] text-cream/50">
                  Marca
                </dt>
                <dd className="mt-2 font-display text-base uppercase text-cream sm:text-lg">
                  {site.brand}
                </dd>
              </div>
              <div className="bg-ink p-5">
                <dt className="font-display text-xs uppercase tracking-[0.2em] text-cream/50">
                  Perfil
                </dt>
                <dd className="mt-2 font-display text-base uppercase text-cream sm:text-lg">
                  {site.role}
                </dd>
              </div>
            </motion.dl>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
