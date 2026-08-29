import type { Metadata } from "next";
import { Oswald, Inter } from "next/font/google";
import { site } from "@/lib/site";
import { SmoothScroll } from "@/components/SmoothScroll";
import { MotionProvider } from "@/components/MotionProvider";
import "./globals.css";

const display = Oswald({
  variable: "--font-display-family",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

const body = Inter({
  variable: "--font-body-family",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: `${site.brand} | ${site.role}`,
  description: site.tagline,
  openGraph: {
    title: `${site.brand} | ${site.role}`,
    description: site.tagline,
    type: "website",
    locale: "es_MX",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="es"
      // scroll-pt = respaldo para el salto nativo cuando Lenis no corre
      className={`${display.variable} ${body.variable} h-full scheme-dark scroll-pt-20 sm:scroll-pt-24 antialiased`}
    >
      <body className="flex min-h-full flex-col bg-ink font-sans text-cream selection:bg-brand selection:text-cream">
        <MotionProvider>
          <SmoothScroll>{children}</SmoothScroll>
        </MotionProvider>
      </body>
    </html>
  );
}
