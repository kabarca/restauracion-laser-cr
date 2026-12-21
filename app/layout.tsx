import type { Metadata } from "next";
import { Exo_2, Inter } from "next/font/google";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { SmoothScrollProvider } from "@/components/layout/SmoothScrollProvider";
import { WhatsAppFloatingCTA } from "@/components/whatsapp/WhatsAppFloatingCTA";
import { JsonLd } from "@/components/seo/JsonLd";
import { GoogleAnalytics } from "@/components/analytics/GoogleAnalytics";
import { MetaPixel } from "@/components/analytics/MetaPixel";
import { headquartersSchema, organizationSchema } from "@/lib/structured-data";
import { franchisees } from "@/lib/content";
import { SITE_URL, TITLE_SUFFIX } from "@/lib/site-config";
import "./globals.css";

const exo2 = Exo_2({
  variable: "--font-exo-2",
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

/** Sede central — drives the site-wide LocalBusiness markup. */
const headquarters = franchisees.find((f) => f.isHeadquarters);

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  // Every page title renders as `<its title>${TITLE_SUFFIX}`, so a page only gets
  // MAX_PAGE_TITLE_LENGTH characters before Google truncates it mid-phrase.
  title: {
    default: "Restauración Láser — Limpieza láser industrial en Costa Rica",
    template: `%s${TITLE_SUFFIX}`,
  },
  description:
    "Limpieza láser profesional para óxido, pintura, grafiti y más, en todo Costa Rica.",
  // Serves the homepage. Every other route overrides this in its own metadata export —
  // an inherited "/" canonical on a sub-page would de-index it, so a new page MUST
  // declare its own `alternates.canonical`.
  alternates: { canonical: "/" },
  // Proves domain ownership to Meta: needed for custom conversions, and it takes
  // link ownership so nobody else can edit how our URLs preview on Facebook and
  // Instagram. It is NOT needed for Aggregated Event Measurement — Meta removed
  // the manual 8-event prioritisation in June 2025 and now aggregates every
  // eligible event automatically. Lives in the root layout so it renders on every
  // page, including "/", which is the URL Meta fetches. The token is a public
  // verification string, not a secret.
  verification: {
    other: { "facebook-domain-verification": "hevw6wotu7msg6xeelrii9wzbcwldj" },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  // No `h-full` on <html>: it pins the root box to the viewport, which stops Lenis's
  // ResizeObserver from ever seeing the page grow, so smooth scroll clamps short of the bottom.
  return (
    <html lang="es" className={`${exo2.variable} ${inter.variable} antialiased`} suppressHydrationWarning>
      <body className="min-h-dvh flex flex-col bg-bg text-text">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-brand focus:bg-accent focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-surface focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-surface"
        >
          Saltar al contenido
        </a>
        <JsonLd data={organizationSchema()} />
        {headquarters && <JsonLd data={headquartersSchema(headquarters)} />}
        <GoogleAnalytics />
        <MetaPixel />
        <SmoothScrollProvider>
          <Header />
          <div id="main-content" className="flex flex-1 flex-col">
            {children}
          </div>
          <Footer />
          <WhatsAppFloatingCTA />
        </SmoothScrollProvider>
      </body>
    </html>
  );
}
