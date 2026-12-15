import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Check, MapPin } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Badge } from "@/components/ui/Badge";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { JsonLd } from "@/components/seo/JsonLd";
import { ServiceIcon } from "@/components/icons/ServiceIcon";
import { WhatsAppButton } from "@/components/whatsapp/WhatsAppButton";
import { ButtonLink } from "@/components/ui/Button";
import { serviceAreas, getServiceArea, getServiceBySlug } from "@/lib/content";
import { areaServiceSchema, breadcrumbListSchema } from "@/lib/structured-data";

type Params = { zona: string };

export function generateStaticParams() {
  return serviceAreas.map((area) => ({ zona: area.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { zona } = await params;
  const area = getServiceArea(zona);
  if (!area) return {};

  return {
    title: area.metaTitle,
    description: area.metaDescription,
    alternates: { canonical: `/zonas/${area.slug}` },
    openGraph: { title: area.metaTitle, description: area.metaDescription, url: `/zonas/${area.slug}` },
  };
}

export default async function ZonaPage({ params }: { params: Promise<Params> }) {
  const { zona } = await params;
  const area = getServiceArea(zona);
  if (!area) notFound();

  const services = area.services
    .map((slug) => getServiceBySlug(slug))
    .filter((s): s is NonNullable<typeof s> => Boolean(s));

  const trail = [
    { label: "Inicio", href: "/" },
    { label: "Zonas", href: "/zonas" },
    { label: area.name, href: `/zonas/${area.slug}` },
  ];

  return (
    <>
      <JsonLd data={areaServiceSchema(area)} />
      <JsonLd data={breadcrumbListSchema(trail)} />

      <section className="bg-bg pb-14 pt-32 sm:pt-40">
        <Container className="flex flex-col gap-8">
          <Breadcrumbs items={trail} />
          <div className="flex flex-col gap-5">
            <div className="flex items-center gap-3">
              <MapPin className="h-8 w-8 text-secondary" aria-hidden="true" />
              <span className="text-sm font-semibold uppercase tracking-[0.2em] text-secondary">Zona de servicio</span>
            </div>
            <h1 className="max-w-3xl font-display text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl">
              Limpieza láser en {area.name}
            </h1>
            <p className="max-w-3xl text-lg text-text/75">{area.lede}</p>
            <div className="flex flex-wrap gap-3 pt-3">
              <WhatsAppButton
                source={`zona_${area.slug}`}
                message={`Hola, quiero cotizar un trabajo de limpieza láser en ${area.name}.`}
              >
                Cotizar por WhatsApp
              </WhatsAppButton>
              <ButtonLink href="/form/servicio" variant="outline">
                Evaluar mi proyecto
              </ButtonLink>
            </div>
          </div>
        </Container>
      </section>

      <section className="bg-secondary/5 py-20">
        <Container className="grid gap-12 lg:grid-cols-[1.3fr_1fr]">
          <div className="flex flex-col gap-6">
            <h2 className="font-display text-2xl font-bold sm:text-3xl">Qué nos piden en {area.name}</h2>
            <ul className="flex flex-col gap-3">
              {area.focus.map((item) => (
                <li key={item} className="flex items-start gap-3 text-text/80">
                  <Check className="mt-1 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="flex flex-col gap-6">
            <h2 className="font-display text-2xl font-bold sm:text-3xl">Cobertura</h2>
            <ul className="flex flex-wrap gap-2">
              {area.cantons.map((canton) => (
                <li key={canton}>
                  <Badge tone="muted">{canton}</Badge>
                </li>
              ))}
            </ul>
            <p className="text-sm text-text/60">
              Trabajamos en sitio: llevamos el equipo a la propiedad, la planta o el taller. Si tu
              cantón no aparece en la lista, escribinos igual y lo vemos.
            </p>
          </div>
        </Container>
      </section>

      <section className="py-20">
        <Container className="flex flex-col gap-8">
          <SectionHeading eyebrow="Servicios" title={`Lo que más trabajamos en ${area.name}`} />
          <div className="grid gap-5 sm:grid-cols-2">
            {services.map((service) => (
              <Link
                key={service.slug}
                href={`/servicios/${service.slug}`}
                className="group flex flex-col gap-3 rounded-brand border border-text/10 bg-bg p-6 transition-colors hover:border-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
              >
                <ServiceIcon icon={service.icon} className="h-8 w-8 text-secondary" />
                <span className="font-display text-lg font-bold group-hover:text-accent">{service.name}</span>
                <span className="text-sm text-text/70">{service.shortDescription}</span>
              </Link>
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-secondary/5 py-20">
        <Container className="flex flex-col items-center gap-6 text-center">
          <h2 className="max-w-2xl font-display text-3xl font-bold sm:text-4xl">
            ¿Tenés un proyecto en {area.name}?
          </h2>
          <p className="max-w-xl text-text/70">
            Mandanos fotos de la superficie y el tamaño aproximado del área. Te damos un estimado de
            tiempo y costo, y si el láser no es el método adecuado, también te lo decimos.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <WhatsAppButton
              source={`zona_${area.slug}_cta`}
              message={`Hola, quiero cotizar un trabajo de limpieza láser en ${area.name}.`}
            >
              Cotizar por WhatsApp
            </WhatsAppButton>
            <ButtonLink href="/zonas" variant="outline">
              Ver todas las zonas
            </ButtonLink>
          </div>
        </Container>
      </section>
    </>
  );
}
