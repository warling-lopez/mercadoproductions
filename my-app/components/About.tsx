import { Logo } from "./Logo";
import { site } from "@/lib/site";
import { SectionTitle } from "./SectionTitle";

export function About() {
  return (
    <section id="sobre" className="border-t border-line py-24 sm:py-32">
      <div className="mx-auto grid max-w-6xl gap-12 px-5 sm:px-8 lg:grid-cols-[1fr_1.2fr] lg:gap-20">
        <div className="grain relative flex aspect-square items-center justify-center overflow-hidden bg-brand">
          <Logo className="relative h-1/2 w-1/2 text-brand" />
        </div>

        <div className="flex flex-col justify-center">
          <SectionTitle eyebrow="03 — Perfil" title="Sobre mí" />
          <p className="mt-8 font-display text-3xl uppercase leading-tight tracking-wide text-cream sm:text-4xl">
            {site.person}
          </p>
          <p className="mt-3 font-display text-sm uppercase tracking-[0.24em] text-brand">
            {site.occupation}
          </p>
          <p className="mt-8 max-w-xl text-lg leading-relaxed text-cream/75">
            {site.tagline}
          </p>
          <dl className="mt-10 grid max-w-md grid-cols-2 gap-px border border-line bg-line">
            <div className="bg-ink p-5">
              <dt className="font-display text-xs uppercase tracking-[0.2em] text-cream/50">
                Marca
              </dt>
              <dd className="mt-2 font-display text-lg uppercase text-cream">
                {site.brand}
              </dd>
            </div>
            <div className="bg-ink p-5">
              <dt className="font-display text-xs uppercase tracking-[0.2em] text-cream/50">
                Perfil
              </dt>
              <dd className="mt-2 font-display text-lg uppercase text-cream">
                {site.role}
              </dd>
            </div>
          </dl>
        </div>
      </div>
    </section>
  );
}
