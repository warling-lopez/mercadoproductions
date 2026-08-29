import { Nav } from "@/components/Nav";
import { Hero } from "@/components/Hero";
import { WorkSection } from "@/components/Work";
import { Services } from "@/components/Services";
import { About } from "@/components/About";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";
import { BackToTop } from "@/components/BackToTop";

export default function Home() {
  return (
    <>
      <a
        href="#trabajos"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[70] focus:bg-brand focus:px-4 focus:py-2 focus:text-cream"
      >
        Saltar al contenido
      </a>
      <Nav />
      <main className="flex-1">
        <Hero />
        <WorkSection />
        <Services />
        <About />
        <Contact />
      </main>
      <Footer />
      <BackToTop />
    </>
  );
}
