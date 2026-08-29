"use client";

import { motion } from "framer-motion";
import { drawLine, riseUp, stagger } from "./Reveal";

export function SectionTitle({
  eyebrow,
  title,
}: {
  eyebrow: string;
  title: string;
}) {
  return (
    <motion.div
      variants={stagger}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.6 }}
    >
      <motion.p
        variants={riseUp}
        className="font-display text-[0.65rem] uppercase tracking-[0.22em] text-brand sm:text-xs sm:tracking-[0.32em]"
      >
        {eyebrow}
      </motion.p>

      <h2 className="mt-3 overflow-hidden font-display text-[clamp(2rem,9vw,3.75rem)] font-bold uppercase leading-none tracking-tight text-cream">
        <motion.span
          variants={{
            hidden: { y: "110%" },
            show: {
              y: "0%",
              transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] },
            },
          }}
          className="block pb-[0.06em]"
        >
          {title}
        </motion.span>
      </h2>

      <motion.div
        variants={drawLine}
        className="mt-5 h-px w-16 origin-left bg-brand"
      />
    </motion.div>
  );
}
