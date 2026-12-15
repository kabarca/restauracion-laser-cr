import type { Metadata } from "next";
import Link from "next/link";
import { Check, X } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { FaqList } from "@/components/ui/FaqList";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { JsonLd } from "@/components/seo/JsonLd";
import { BeforeAfterSlider } from "@/components/media/BeforeAfterSlider";
import { WhatsAppButton } from "@/components/whatsapp/WhatsAppButton";
import { ButtonLink } from "@/components/ui/Button";
import { getServiceBySlug, pricing } from "@/lib/content";
import { breadcrumbListSchema, faqPageSchema } from "@/lib/structured-data";

export const metadata: Metadata = {
  alternates: { canonical: "/alternativa-al-sandblasting" },
  title: "Alternativa al sandblasting en Costa Rica",
  description:
    "Limpieza láser como alternativa al sandblasting: sin arena, sin desgaste del metal y sin confinar el área. Comparación honesta, costos y cuándo el sandblasting sigue siendo mejor.",
  openGraph: {
    title: "Alternativa al sandblasting en Costa Rica",
    description:
      "Comparación honesta entre limpieza láser y sandblasting: desgaste, residuo, tiempo y costo, con los casos en que el abrasivo sigue ganando.",
    url: "/alternativa-al-sandblasting",
    type: "article",
  },
};

const trail = [
  { label: "Inicio", href: "/" },
  { label: "Alternativa al sandblasting", href: "/alternativa-al-sandblasting" },
];

const COMPARISON = [
  {
    aspect: "Desgaste del material base",
    laser: "Prácticamente nulo — el pulso no toca la pieza",
    blast: "Medible: arranca material junto con el contaminante",
  },
  {
    aspect: "Lámina delgada",
    laser: "No se deforma: no hay impacto ni calor sostenido",
    blast: "Se ondula; en carrocería termina en masilla",
  },
  {
    aspect: "Residuo",
    laser: "Partícula seca capturada por extracción",
    blast: "Arena contaminada que hay que recoger y desechar",
  },
  {
    aspect: "Medio atrapado",
    laser: "Ninguno — no hay medio abrasivo",
    blast: "Queda en cavidades, roscas y secciones cerradas",
  },
  {
    aspect: "Área de trabajo",
    laser: "Perímetro delimitado, sin confinar todo el espacio",
    blast: "Requiere confinamiento y limpieza posterior",
  },
  {
    aspect: "Control por capa",
    laser: "Se puede detener en la capa deseada",
    blast: "Difícil controlar la profundidad",
  },
  {
    aspect: "Superficie grande y contaminación gruesa",
    laser: "Más lento por metro cuadrado",
    blast: "Más rápido — sigue siendo la mejor opción",
  },
];

const FAQS = [
  {
    question: "¿La limpieza láser reemplaza al sandblasting en todo?",
    answer:
      "No, y conviene decirlo de entrada. Sobre superficies grandes con contaminación muy gruesa —un tanque completo, una estructura de nave entera con escama pesada— el abrasivo sigue siendo más rápido por metro cuadrado y suele salir más barato. El láser gana cuando el material base importa más que la velocidad: piezas con tolerancia, lámina delgada, madera, patrimonio, moldes mecanizados y cualquier superficie que no se pueda reemplazar.",
  },
  {
    question: "¿Por qué no usar sandblasting en carrocería?",
    answer:
      "Porque la lámina tiene menos de un milímetro de espesor. El impacto del abrasivo y el calor que genera la ondulan, y esas ondulaciones se resuelven después con masilla — justo lo que una restauración seria intenta evitar. Además la arena se mete en largueros, costuras y secciones cerradas, donde retiene humedad y arranca corrosión nueva meses después de que el carro salió pintado.",
  },
  {
    question: "¿Qué pasa con la arena que queda atrapada?",
    answer:
      "Es el problema que menos se menciona y el que más cuesta a largo plazo. El medio abrasivo se aloja en cavidades, roscas, venteos y secciones cerradas de donde no sale: suena al andar y retiene humedad. El láser no usa ningún medio sólido, así que no deja nada que recoger ni nada atrapado.",
  },
  {
    question: "¿Hay que cerrar o confinar el área como con sandblasting?",
    answer:
      "No de la misma forma. El sandblasting obliga a confinar el espacio y limpiar después, porque la arena se dispersa. Con láser delimitamos el perímetro inmediato de trabajo y la partícula se captura por extracción en el punto de ablación, lo que permite trabajar en planta activa, en un local comercial o en una casa habitada.",
  },
  {
    question: "¿Cuánto cuesta frente al sandblasting?",
    answer: `Cobramos por hora de operación: ${pricing.tiers[0].rate} ${pricing.tiers[0].unit} en residencial y ${pricing.tiers[1].rate} ${pricing.tiers[1].unit} en industrial, todo con factura. La visita residencial cuesta ${pricing.visit.fee} y se abona al trabajo si lo contratás; en industrial no tiene cargo. Por metro cuadrado el sandblasting suele ser más barato en superficies grandes; el láser compite cuando se suma lo que el abrasivo cuesta aparte: enmascarar, confinar, recoger arena, desecharla y reparar el material que se desgastó.`,
  },
  {
    question: "¿Sirve para preparar superficie antes de pintar?",
    answer:
      "Sí. Queda limpia, seca y con buen anclaje, sin arena incrustada ni residuo químico que neutralizar. La diferencia frente al abrasivo es que no se genera el perfil de anclaje agresivo del sandblasting: si tu especificación de recubrimiento exige un perfil determinado, decínoslo en la evaluación y lo revisamos antes de arrancar.",
  },
];

export default function AlternativaSandblastingPage() {
  const oxido = getServiceBySlug("remocion-de-oxido");

  return (
    <>
      <JsonLd data={breadcrumbListSchema(trail)} />
      <JsonLd
        data={faqPageSchema(
          FAQS.map((f, i) => ({ id: `sandblasting-faq-${i}`, category: "servicios" as const, ...f })),
        )}
      />

      <section className="bg-bg pb-14 pt-32 sm:pt-40">
        <Container className="flex flex-col gap-8">
          <Breadcrumbs items={trail} />
          <div className="flex flex-col gap-5">
            <span className="text-sm font-semibold uppercase tracking-[0.2em] text-secondary">
              Comparación de métodos
            </span>
            <h1 className="max-w-3xl font-display text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl">
              Alternativa al sandblasting en Costa Rica
            </h1>
            {/* Lead with the direct answer: this is the paragraph an answer engine lifts. */}
            <p className="max-w-3xl text-lg text-text/75">
              La alternativa al sandblasting que no desgasta el material base es la limpieza láser.
              En lugar de lanzar abrasivo contra la superficie, un pulso de luz es absorbido por el
              contaminante —óxido, pintura, grasa, hollín— que se vaporiza, mientras el metal sano
              refleja esa longitud de onda y queda intacto. No hay arena que recoger, no hay medio
              atrapado en cavidades y no hay pérdida de tolerancia en la pieza.
            </p>
            <div className="flex flex-wrap gap-3 pt-3">
              <WhatsAppButton
                source="sandblasting_hero"
                message="Hola, estoy comparando sandblasting con limpieza láser para un proyecto."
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

      {oxido && (
        <section className="pb-20">
          <Container>
            <BeforeAfterSlider
              placeholderId={oxido.beforeAfterPlaceholderId}
              alt="Óxido removido con láser sobre estructura metálica — antes y después"
              images={oxido.beforeAfterImages}
              hoverScrub
              priority
              className="mx-auto max-w-4xl"
            />
          </Container>
        </section>
      )}

      <section className="bg-secondary/5 py-20">
        <Container className="flex flex-col gap-8">
          <SectionHeading eyebrow="Punto por punto" title="Láser frente a sandblasting" />
          <div className="overflow-x-auto">
            <div className="min-w-[640px] overflow-hidden rounded-brand border border-text/10">
              <div className="grid grid-cols-3 gap-4 bg-ink px-5 py-4 text-surface">
                <span className="text-sm font-semibold uppercase tracking-wide">Criterio</span>
                <span className="text-sm font-semibold uppercase tracking-wide text-accent">Limpieza láser</span>
                <span className="text-sm font-semibold uppercase tracking-wide text-surface/60">Sandblasting</span>
              </div>
              <div className="divide-y divide-text/10">
                {COMPARISON.map((row, i) => (
                  <div
                    key={row.aspect}
                    className={`grid grid-cols-3 gap-4 px-5 py-4 ${i % 2 === 1 ? "bg-secondary/5" : "bg-bg"}`}
                  >
                    <span className="text-sm font-semibold">{row.aspect}</span>
                    <span className="text-sm text-text/80">{row.laser}</span>
                    <span className="text-sm text-text/50">{row.blast}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Conceding the cases where the abrasive wins is what makes the rest credible. */}
      <section className="py-20">
        <Container className="grid gap-12 lg:grid-cols-2">
          <div className="flex flex-col gap-5 rounded-brand border border-text/10 bg-bg p-7">
            <h2 className="font-display text-2xl font-bold">Cuándo el sandblasting sigue ganando</h2>
            <ul className="flex flex-col gap-3">
              {[
                "Superficies muy grandes con escama gruesa y pareja",
                "Cuando el presupuesto por metro cuadrado manda sobre el acabado",
                "Cuando la especificación del recubrimiento exige un perfil de anclaje abrasivo",
                "Piezas robustas sin tolerancia crítica ni detalle que conservar",
              ].map((item) => (
                <li key={item} className="flex items-start gap-3 text-text/75">
                  <X className="mt-1 h-4 w-4 shrink-0 text-text/40" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="flex flex-col gap-5 rounded-brand border border-accent/30 bg-accent/5 p-7">
            <h2 className="font-display text-2xl font-bold">Cuándo conviene el láser</h2>
            <ul className="flex flex-col gap-3">
              {[
                "Lámina delgada: carrocería, piezas de vehículo, herrajes finos",
                "Piezas con tolerancia: moldes, matricería, superficies de sellado",
                "Madera, teca y patrimonio, donde el abrasivo es irreversible",
                "Planta activa o local habitado donde no se puede confinar el área",
                "Limpieza selectiva: remover una capa y conservar la de abajo",
              ].map((item) => (
                <li key={item} className="flex items-start gap-3 text-text/80">
                  <Check className="mt-1 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </section>

      <section className="bg-secondary/5 py-20">
        <Container className="flex flex-col gap-10">
          <SectionHeading eyebrow="Preguntas frecuentes" title="Dudas al comparar los dos métodos" />
          <FaqList
            faqs={FAQS.map((f, i) => ({ id: `sandblasting-faq-${i}`, category: "servicios" as const, ...f }))}
          />
        </Container>
      </section>

      <section className="py-20">
        <Container className="flex flex-col items-center gap-6 text-center">
          <h2 className="max-w-2xl font-display text-3xl font-bold sm:text-4xl">
            ¿Estás decidiendo entre sandblasting y láser?
          </h2>
          <p className="max-w-xl text-text/70">
            Mandanos fotos de la superficie y las medidas aproximadas. Hacemos una prueba en un área
            pequeña y te decimos cuál de los dos métodos conviene — incluso si no somos nosotros.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <WhatsAppButton
              source="sandblasting_cta"
              message="Hola, estoy comparando sandblasting con limpieza láser para un proyecto."
            >
              Cotizar por WhatsApp
            </WhatsAppButton>
            <Link
              href="/servicios/remocion-de-oxido"
              className="inline-flex items-center justify-center gap-2 rounded-brand border-2 border-text px-6 py-3 text-sm font-semibold uppercase tracking-wide transition-colors hover:bg-text hover:text-bg focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            >
              Ver remoción de óxido
            </Link>
          </div>
        </Container>
      </section>
    </>
  );
}
