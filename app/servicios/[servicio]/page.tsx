import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Check } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Badge } from "@/components/ui/Badge";
import { FaqList } from "@/components/ui/FaqList";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { JsonLd } from "@/components/seo/JsonLd";
import { BeforeAfterSlider } from "@/components/media/BeforeAfterSlider";
import { ServiceIcon } from "@/components/icons/ServiceIcon";
import { WhatsAppButton } from "@/components/whatsapp/WhatsAppButton";
import { ButtonLink } from "@/components/ui/Button";
import { WaveDivider } from "@/components/decor/WaveDivider";
import { services, getServiceBySlug, getServicePage } from "@/lib/content";
import { serviceSchema, breadcrumbListSchema, faqPageSchema } from "@/lib/structured-data";

type Params = { servicio: string };

export function generateStaticParams() {
  return services.map((service) => ({ servicio: service.slug }));
}

// Every service page is known at build time; anything else is a 404 rather than
// a generated page for a slug we have no content for.
export const dynamicParams = false;

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { servicio } = await params;
  const service = getServiceBySlug(servicio);
  const page = getServicePage(servicio);
  if (!service || !page) return {};

  return {
    title: page.metaTitle,
    description: page.metaDescription,
    alternates: { canonical: `/servicios/${service.slug}` },
    openGraph: {
      title: page.metaTitle,
      description: page.metaDescription,
      url: `/servicios/${service.slug}`,
      type: "article",
      ...(service.beforeAfterImages ? { images: [service.beforeAfterImages.after] } : {}),
    },
  };
}

export default async function ServicioPage({ params }: { params: Promise<Params> }) {
  const { servicio } = await params;
  const service = getServiceBySlug(servicio);
  const page = getServicePage(servicio);
  if (!service || !page) notFound();

  const related = page.related
    .map((slug) => getServiceBySlug(slug))
    .filter((s): s is NonNullable<typeof s> => Boolean(s));

  const trail = [
    { label: "Inicio", href: "/" },
    { label: "Servicios", href: "/servicios" },
    { label: service.name, href: `/servicios/${service.slug}` },
  ];

  return (
    <>
      <JsonLd data={serviceSchema(service, page.metaDescription)} />
      <JsonLd data={breadcrumbListSchema(trail)} />
      <JsonLd data={faqPageSchema(page.faqs.map((f, i) => ({ id: `${service.slug}-faq-${i}`, category: "servicios" as const, ...f })))} />

      {/* Hero */}
      <section className="bg-bg pb-14 pt-32 sm:pt-40">
        <Container className="flex flex-col gap-8">
          <Breadcrumbs items={trail} />
          <div className="flex flex-col gap-5">
            <div className="flex items-center gap-3">
              <ServiceIcon icon={service.icon} className="h-10 w-10 text-secondary" />
              <span className="text-sm font-semibold uppercase tracking-[0.2em] text-secondary">Servicio</span>
            </div>
            <h1 className="max-w-3xl font-display text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl">
              {service.name}
            </h1>
            <p className="max-w-3xl text-lg text-text/75">{page.lede}</p>
            <div className="flex flex-wrap gap-2 pt-1">
              {service.keywords.slice(0, 4).map((keyword) => (
                <Badge key={keyword} tone="muted">
                  {keyword}
                </Badge>
              ))}
            </div>
            <div className="flex flex-wrap gap-3 pt-3">
              <WhatsAppButton source="servicio_hero" message={`Hola, quiero cotizar el servicio de ${service.name.toLowerCase()}.`}>
                Cotizar por WhatsApp
              </WhatsAppButton>
              <ButtonLink href="/form/servicio" variant="outline">
                Evaluar mi proyecto
              </ButtonLink>
            </div>
          </div>
        </Container>
      </section>

      {/* Proof */}
      <section className="pb-20">
        <Container>
          <BeforeAfterSlider
            placeholderId={service.beforeAfterPlaceholderId}
            alt={`${service.name} — antes y después`}
            images={service.beforeAfterImages}
            hoverScrub
            priority
            className="mx-auto max-w-4xl"
          />
        </Container>
      </section>

      {/* The problem, then the method */}
      <section className="bg-secondary/5 py-20">
        <Container className="grid gap-12 lg:grid-cols-2">
          <div className="flex flex-col gap-4">
            <h2 className="font-display text-2xl font-bold sm:text-3xl">El problema</h2>
            {page.problem.map((paragraph) => (
              <p key={paragraph.slice(0, 40)} className="text-text/75">
                {paragraph}
              </p>
            ))}
          </div>
          <div className="flex flex-col gap-4">
            <h2 className="font-display text-2xl font-bold sm:text-3xl">Cómo lo resolvemos</h2>
            {page.method.map((paragraph) => (
              <p key={paragraph.slice(0, 40)} className="text-text/75">
                {paragraph}
              </p>
            ))}
          </div>
        </Container>
      </section>

      {/* Applications + substrates */}
      <section className="py-20">
        <Container className="grid gap-12 lg:grid-cols-[1.4fr_1fr]">
          <div className="flex flex-col gap-6">
            <h2 className="font-display text-2xl font-bold sm:text-3xl">Dónde se aplica</h2>
            <ul className="flex flex-col gap-3">
              {page.applications.map((item) => (
                <li key={item} className="flex items-start gap-3 text-text/80">
                  <Check className="mt-1 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="flex flex-col gap-6">
            <h2 className="font-display text-2xl font-bold sm:text-3xl">Materiales compatibles</h2>
            <ul className="flex flex-wrap gap-2">
              {page.substrates.map((material) => (
                <li key={material}>
                  <Badge tone="muted">{material}</Badge>
                </li>
              ))}
            </ul>
            <p className="text-sm text-text/60">
              Cada proyecto arranca con una evaluación del material para confirmar que el láser es el
              método adecuado — y para decirlo si no lo es.
            </p>
          </div>
        </Container>
      </section>

      {/* Deep-dive on one high-value application, when the service has one */}
      {page.spotlight && (
        <section className="border-y border-accent/20 bg-accent/5 py-20">
          <Container className="grid gap-12 lg:grid-cols-[1.25fr_1fr]">
            <div className="flex flex-col gap-4">
              <span className="text-sm font-semibold uppercase tracking-[0.2em] text-accent">
                {page.spotlight.eyebrow}
              </span>
              <h2 className="font-display text-2xl font-bold sm:text-3xl">{page.spotlight.title}</h2>
              {page.spotlight.paragraphs.map((paragraph) => (
                <p key={paragraph.slice(0, 40)} className="text-text/75">
                  {paragraph}
                </p>
              ))}
            </div>
            <div className="flex flex-col gap-5">
              <ul className="flex flex-col gap-3">
                {page.spotlight.bullets.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-text/80">
                    <Check className="mt-1 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              {page.spotlight.note && (
                <p className="rounded-brand border border-text/10 bg-bg p-4 text-sm text-text/70">
                  {page.spotlight.note}
                </p>
              )}
            </div>
          </Container>
        </section>
      )}

      {/* Comparison against the traditional method for THIS service */}
      <section className="bg-secondary/5 py-20">
        <Container className="flex flex-col gap-8">
          <SectionHeading
            eyebrow="Comparación"
            title={`Láser frente a ${page.comparison.traditional.toLowerCase()}`}
          />
          <div className="overflow-x-auto">
            <div className="min-w-[640px] overflow-hidden rounded-brand border border-text/10">
              <div className="grid grid-cols-3 gap-4 bg-ink px-5 py-4 text-surface">
                <span className="text-sm font-semibold uppercase tracking-wide">Criterio</span>
                <span className="text-sm font-semibold uppercase tracking-wide text-accent">Restauración Láser</span>
                <span className="text-sm font-semibold uppercase tracking-wide text-surface/60">
                  {page.comparison.traditional}
                </span>
              </div>
              <div className="divide-y divide-text/10">
                {page.comparison.rows.map((row, i) => (
                  <div
                    key={row.aspect}
                    className={`grid grid-cols-3 gap-4 px-5 py-4 ${i % 2 === 1 ? "bg-secondary/5" : "bg-bg"}`}
                  >
                    <span className="text-sm font-semibold">{row.aspect}</span>
                    <span className="text-sm text-text/80">{row.laser}</span>
                    <span className="text-sm text-text/50">{row.traditional}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Service-specific FAQ */}
      <section className="py-20">
        <Container className="flex flex-col gap-10">
          <SectionHeading eyebrow="Preguntas frecuentes" title={`Dudas sobre ${service.name.toLowerCase()}`} />
          <FaqList
            faqs={page.faqs.map((f, i) => ({
              id: `${service.slug}-faq-${i}`,
              category: "servicios" as const,
              ...f,
            }))}
          />
        </Container>
      </section>

      {/* Related services — keeps link equity moving between siblings */}
      {related.length > 0 && (
        <section className="bg-secondary/5 py-20">
          <Container className="flex flex-col gap-8">
            <SectionHeading eyebrow="Otros servicios" title="También trabajamos" />
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((item) => (
                <Link
                  key={item.slug}
                  href={`/servicios/${item.slug}`}
                  className="group flex flex-col gap-3 rounded-brand border border-text/10 bg-bg p-6 transition-colors hover:border-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                >
                  <ServiceIcon icon={item.icon} className="h-8 w-8 text-secondary" />
                  <span className="font-display text-lg font-bold group-hover:text-accent">{item.name}</span>
                  <span className="text-sm text-text/70">{item.shortDescription}</span>
                </Link>
              ))}
            </div>
            <WaveDivider className="mx-auto mt-4 max-w-2xl" />
          </Container>
        </section>
      )}

      {/* Close */}
      <section className="py-20">
        <Container className="flex flex-col items-center gap-6 text-center">
          <h2 className="max-w-2xl font-display text-3xl font-bold sm:text-4xl">
            ¿Tenés un proyecto de {service.name.toLowerCase()}?
          </h2>
          <p className="max-w-xl text-text/70">
            Mandanos fotos de la superficie y el tamaño aproximado del área. Te damos un estimado de
            tiempo y costo, y si el láser no es el método adecuado, también te lo decimos.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <WhatsAppButton source="servicio_cta" message={`Hola, quiero cotizar el servicio de ${service.name.toLowerCase()}.`}>
              Cotizar por WhatsApp
            </WhatsAppButton>
            <ButtonLink href="/servicios" variant="outline">
              Ver todos los servicios
            </ButtonLink>
          </div>
        </Container>
      </section>
    </>
  );
}
