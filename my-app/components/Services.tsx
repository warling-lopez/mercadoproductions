import { site } from "@/lib/site";
import { SectionTitle } from "./SectionTitle";

export function Services() {
  return (
    <section id="servicios" className="border-t border-line py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionTitle eyebrow="02 — Post-producción" title="Servicios" />

        <ul className="mt-12 grid gap-px border border-line bg-line sm:grid-cols-2">
          {site.disciplines.map((d, i) => (
            <li
              key={d}
              className="group bg-ink p-8 transition-colors hover:bg-surface sm:p-10"
            >
              <span className="font-display text-xs uppercase tracking-[0.24em] text-brand">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-4 font-display text-3xl font-semibold uppercase tracking-wide text-cream sm:text-4xl">
                {d}
              </h3>
              <span className="mt-6 block h-px w-12 bg-brand transition-all duration-300 group-hover:w-24" />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
