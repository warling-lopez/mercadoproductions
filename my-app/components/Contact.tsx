"use client";

import { motion } from "framer-motion";
import { riseUp, stagger } from "./Reveal";
import { mailto, site } from "@/lib/site";
import { SectionTitle } from "./SectionTitle";

export function Contact() {
  return (
    <section id="contacto" className="border-t border-line py-20 sm:py-28 lg:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionTitle eyebrow="04 — Contacto" title="Hablemos" />

        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.25 }}
        >
          <motion.p
            variants={riseUp}
            className="mt-8 max-w-xl text-base leading-relaxed text-cream/75 sm:text-lg"
          >
            Cuéntame tu proyecto y lo revisamos.
          </motion.p>

          <div className="mt-10 grid gap-px border border-line bg-line sm:mt-12 sm:grid-cols-2">
            <motion.a
              variants={riseUp}
              href={mailto}
              whileHover={{ backgroundColor: "#b81104" }}
              transition={{ duration: 0.25 }}
              className="group flex flex-col justify-between gap-6 bg-ink p-6 sm:gap-8 sm:p-10"
            >
              <span className="font-display text-xs uppercase tracking-[0.24em] text-brand transition-colors group-hover:text-cream">
                Email
              </span>
              <span className="font-display text-[clamp(1rem,4.5vw,1.5rem)] break-all uppercase tracking-wide text-cream">
                {site.email}
              </span>
            </motion.a>

            <motion.a
              variants={riseUp}
              href={site.instagram}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ backgroundColor: "#b81104" }}
              transition={{ duration: 0.25 }}
              className="group flex flex-col justify-between gap-6 bg-ink p-6 sm:gap-8 sm:p-10"
            >
              <span className="font-display text-xs uppercase tracking-[0.24em] text-brand transition-colors group-hover:text-cream">
                Instagram
              </span>
              <span className="font-display text-[clamp(1.1rem,4.5vw,1.5rem)] uppercase tracking-wide text-cream">
                {site.handle}
                <motion.span
                  aria-hidden="true"
                  className="ml-2 inline-block"
                  variants={{ hidden: {}, show: {} }}
                  whileHover={{ x: 4, y: -4 }}
                >
                  ↗
                </motion.span>
              </span>
            </motion.a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
