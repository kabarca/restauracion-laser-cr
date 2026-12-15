import type { Metadata } from "next";
import Link from "next/link";
import { MapPin } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Badge } from "@/components/ui/Badge";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { JsonLd } from "@/components/seo/JsonLd";
import { WhatsAppButton } from "@/components/whatsapp/WhatsAppButton";
import { WaveDivider } from "@/components/decor/WaveDivider";
import { serviceAreas } from "@/lib/content";
import { breadcrumbListSchema } from "@/lib/structured-data";

export const metadata: Metadata = {
  alternates: { canonical: "/zonas" },
  title: "Zonas de servicio en Costa Rica",
  description:
    "Dónde trabajamos: Escazú y Santa Ana, Curridabat, Heredia y Belén, Alajuela y el Coyol, Cartago, Guanacaste y el Pacífico Central. Servicio en sitio.",
};

const trail = [
  { label: "Inicio", href: "/" },
  { label: "Zonas", href: "/zonas" },
];

export default function ZonasPage() {
  return (
    <>
      <JsonLd data={breadcrumbListSchema(trail)} />

      <section className="bg-bg pb-16 pt-32 sm:pt-40">
        <Container className="flex flex-col gap-8">
          <Breadcrumbs items={trail} />
          <SectionHeading
            as="h1"
            eyebrow="Cobertura"
            title="Zonas de servicio en Costa Rica"
            subtitle="Llevamos el equipo al sitio. Estas son las zonas que atendemos con más frecuencia, y lo que cada una suele necesitar."
          />
        </Container>
        <WaveDivider className="mx-auto mt-12 max-w-3xl" />
      </section>

      <section className="pb-24">
        <Container>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {serviceAreas.map((area) => (
              <Link
                key={area.slug}
                href={`/zonas/${area.slug}`}
                className="group flex flex-col gap-4 rounded-brand border border-text/10 bg-bg p-6 transition-colors hover:border-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
              >
                <MapPin className="h-7 w-7 text-secondary" aria-hidden="true" />
                <span className="font-display text-xl font-bold group-hover:text-accent">{area.name}</span>
                <span className="text-sm text-text/70">{area.lede.split(". ")[0]}.</span>
                <ul className="flex flex-wrap gap-1.5 pt-1">
                  {area.cantons.slice(0, 4).map((canton) => (
                    <li key={canton}>
                      <Badge tone="muted">{canton}</Badge>
                    </li>
                  ))}
                  {area.cantons.length > 4 && (
                    <li className="self-center text-xs text-text/50">+{area.cantons.length - 4}</li>
                  )}
                </ul>
              </Link>
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-secondary/5 py-20">
        <Container className="flex flex-col items-center gap-6 text-center">
          <h2 className="max-w-2xl font-display text-3xl font-bold sm:text-4xl">
            ¿Tu zona no aparece en la lista?
          </h2>
          <p className="max-w-xl text-text/70">
            Atendemos todo Costa Rica. Estas son las zonas donde trabajamos más seguido, pero el
            equipo se traslada — contanos dónde estás y lo vemos.
          </p>
          <WhatsAppButton source="zonas_hub_cta" message="Hola, quiero saber si cubren mi zona para limpieza láser.">
            Consultar por WhatsApp
          </WhatsAppButton>
        </Container>
      </section>
    </>
  );
}
