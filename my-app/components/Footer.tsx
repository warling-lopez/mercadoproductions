"use client";

import { motion } from "framer-motion";
import { Logo } from "./Logo";
import { riseUp, stagger } from "./Reveal";
import { mailto, site } from "@/lib/site";

export function Footer() {
  return (
    <footer className="border-t border-line py-12">
      <motion.div
        variants={stagger}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.4 }}
        className="mx-auto flex max-w-6xl flex-col gap-8 px-5 sm:px-8 md:flex-row md:items-center md:justify-between"
      >
        <motion.a
          variants={riseUp}
          href="#inicio"
          whileHover={{ x: 2 }}
          className="flex items-center gap-3"
        >
          <Logo className="h-9 w-9 text-brand" />
          <span className="font-display text-sm uppercase tracking-[0.2em] text-cream">
            {site.brand}
          </span>
        </motion.a>

        <motion.div variants={riseUp} className="flex flex-wrap items-center gap-6">
          <motion.a
            href={site.instagram}
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ y: -2 }}
            className="font-display text-xs uppercase tracking-[0.2em] text-cream/65 hover:text-brand"
          >
            Instagram
          </motion.a>
          <motion.a
            href={mailto}
            whileHover={{ y: -2 }}
            className="font-display text-xs uppercase tracking-[0.2em] text-cream/65 hover:text-brand"
          >
            Email
          </motion.a>
        </motion.div>

        <motion.p
          variants={riseUp}
          className="font-display text-xs uppercase tracking-[0.2em] text-cream/40"
        >
          © {new Date().getFullYear()} {site.brand}
        </motion.p>
      </motion.div>
    </footer>
  );
}
