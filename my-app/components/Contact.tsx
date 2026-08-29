import { mailto, site } from "@/lib/site";
import { SectionTitle } from "./SectionTitle";

export function Contact() {
  return (
    <section id="contacto" className="border-t border-line py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionTitle eyebrow="04 — Contacto" title="Hablemos" />

        <p className="mt-8 max-w-xl text-lg leading-relaxed text-cream/75">
          Cuéntame tu proyecto y lo revisamos.
        </p>

        <div className="mt-12 grid gap-px border border-line bg-line sm:grid-cols-2">
          <a
            href={mailto}
            className="group flex flex-col justify-between gap-8 bg-ink p-8 transition-colors hover:bg-brand sm:p-10"
          >
            <span className="font-display text-xs uppercase tracking-[0.24em] text-brand transition-colors group-hover:text-cream">
              Email
            </span>
            <span className="break-all font-display text-xl uppercase tracking-wide text-cream sm:text-2xl">
              {site.email}
            </span>
          </a>

          <a
            href={site.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex flex-col justify-between gap-8 bg-ink p-8 transition-colors hover:bg-brand sm:p-10"
          >
            <span className="font-display text-xs uppercase tracking-[0.24em] text-brand transition-colors group-hover:text-cream">
              Instagram
            </span>
            <span className="font-display text-xl uppercase tracking-wide text-cream sm:text-2xl">
              {site.handle}
              <span aria-hidden="true" className="ml-2">
                ↗
              </span>
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}
