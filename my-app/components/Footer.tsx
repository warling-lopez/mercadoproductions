import { Logo } from "./Logo";
import { mailto, site } from "@/lib/site";

export function Footer() {
  return (
    <footer className="border-t border-line py-12">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-5 sm:px-8 md:flex-row md:items-center md:justify-between">
        <a href="#inicio" className="flex items-center gap-3">
          <Logo className="h-9 w-9 text-brand" />
          <span className="font-display text-sm uppercase tracking-[0.2em] text-cream">
            {site.brand}
          </span>
        </a>

        <div className="flex flex-wrap items-center gap-6">
          <a
            href={site.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="font-display text-xs uppercase tracking-[0.2em] text-cream/65 hover:text-brand"
          >
            Instagram
          </a>
          <a
            href={mailto}
            className="font-display text-xs uppercase tracking-[0.2em] text-cream/65 hover:text-brand"
          >
            Email
          </a>
        </div>

        <p className="font-display text-xs uppercase tracking-[0.2em] text-cream/40">
          © {new Date().getFullYear()} {site.brand}
        </p>
      </div>
    </footer>
  );
}
