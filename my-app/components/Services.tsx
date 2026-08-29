"use client";

import { motion } from "framer-motion";
import { riseUp, stagger } from "./Reveal";
import { site } from "@/lib/site";
import { SectionTitle } from "./SectionTitle";

export function Services() {
  return (
    <section id="servicios" className="border-t border-line py-20 sm:py-28 lg:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionTitle eyebrow="02 — Post-producción" title="Servicios" />

        <motion.ul
          variants={stagger}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          className="mt-12 grid gap-px border border-line bg-line sm:grid-cols-2"
        >
          {site.disciplines.map((d, i) => (
            <motion.li
              key={d}
              variants={riseUp}
              whileHover={{ backgroundColor: "#141110" }}
              className="group bg-ink p-6 sm:p-10"
            >
              <span className="font-display text-xs uppercase tracking-[0.24em] text-brand">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-4 font-display text-[clamp(1.5rem,6vw,2.25rem)] font-semibold uppercase tracking-wide text-cream">
                {d}
              </h3>
              <span className="mt-5 block h-px w-12 origin-left bg-brand transition-transform duration-500 group-hover:scale-x-[2] sm:mt-6" />
            </motion.li>
          ))}
        </motion.ul>
      </div>
    </section>
  );
}
