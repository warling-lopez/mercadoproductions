import { Logo } from "./Logo";
import { site } from "@/lib/site";

export function Hero() {
  return (
    <section
      id="inicio"
      className="grain relative flex min-h-[100svh] items-end overflow-hidden pt-28 pb-16"
    >
      {/* Halo de marca: color plano difuminado en el fondo, no en el texto. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-40 top-1/4 h-[38rem] w-[38rem] rounded-full bg-brand/20 blur-[140px]"
      />

      <div className="relative mx-auto w-full max-w-6xl px-5 sm:px-8">
        <Logo className="mb-10 h-16 w-16 text-brand sm:h-20 sm:w-20" />

        <p className="font-display text-xs uppercase tracking-[0.4em] text-brand sm:text-sm">
          {site.headline.join(" · ")}
        </p>

        <h1 className="mt-5 font-display text-[3.25rem] font-bold uppercase leading-[0.92] tracking-tight text-cream sm:text-8xl lg:text-[8.5rem]">
          Mercado
          <br />
          Productions
        </h1>

        <div className="mt-8 h-px w-full max-w-md bg-brand" />

        <p className="mt-8 max-w-xl text-lg leading-relaxed text-cream/75 sm:text-xl">
          {site.tagline}
        </p>
        <p className="mt-3 font-display text-sm uppercase tracking-[0.24em] text-cream/55">
          {site.person} — {site.occupation}
        </p>

        <div className="mt-12 flex flex-col gap-3 sm:flex-row sm:items-center">
          <a
            href="#trabajos"
            className="inline-flex items-center justify-center bg-brand px-8 py-4 font-display text-sm uppercase tracking-[0.2em] text-cream transition-colors hover:bg-brand-soft"
          >
            Ver trabajos
          </a>
          <a
            href="#contacto"
            className="inline-flex items-center justify-center border border-cream/35 px-8 py-4 font-display text-sm uppercase tracking-[0.2em] text-cream transition-colors hover:border-cream hover:bg-cream hover:text-ink"
          >
            Escríbeme
          </a>
        </div>
      </div>
    </section>
  );
}
