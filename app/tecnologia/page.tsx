import { Check, Minus } from "lucide-react";
import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ScrollReveal } from "@/components/motion/ScrollReveal";
import { WaveDivider } from "@/components/decor/WaveDivider";
import { ImagePlaceholder } from "@/components/media/ImagePlaceholder";
import { LaserPhysicsDiagram, type PhysicsStep } from "@/components/tecnologia/LaserPhysicsDiagram";
import { ButtonLink } from "@/components/ui/Button";
import { FRANCHISES_ENABLED } from "@/lib/site-config";

export const metadata: Metadata = {
  alternates: { canonical: "/tecnologia" },
  title: "Tecnología",
  description:
    "Conocé la tecnología detrás de Restauración Láser: equipos de láser pulsado de 120W, 300W y 500W de marca propia, con ficha técnica completa.",
};

const LASER_PHYSICS_STEPS: PhysicsStep[] = [
  {
    title: "Pulso infrarrojo",
    description: "El láser emite pulsos cortos de luz infrarroja sobre la superficie.",
    dot: { x: 66, y: 22 },
  },
  {
    title: "Absorción selectiva",
    description: "El contaminante absorbe la energía del láser; el material base no.",
    dot: { x: 50, y: 68 },
  },
  {
    title: "Calentamiento instantáneo",
    description: "El contaminante se calienta muy rápidamente, en microsegundos.",
    dot: { x: 27, y: 72 },
  },
  {
    title: "Sustrato frío",
    description: "El material original se mantiene frío durante todo el proceso.",
    dot: { x: 78, y: 90 },
  },
  {
    title: "Vaporización o desprendimiento",
    description: "La diferencia de temperatura convierte el contaminante en gas, o la presión desprende partículas de la superficie.",
    dot: { x: 55, y: 58 },
  },
  {
    title: "Extracción por succión",
    description: "El residuo restante se extrae al instante, sin dejar rastro.",
    dot: { x: 35, y: 30 },
  },
  {
    title: "Resultado",
    description: "Una superficie limpia e intacta, restaurada a su condición original.",
    dot: { x: 82, y: 79 },
  },
];

const COMPARISON = [
  { label: "Daño al material base", laser: "Ninguno — proceso sin contacto", alternativa: "Desgaste y pérdida de tolerancia" },
  { label: "Residuo generado", laser: "Mínimo, capturado por extracción", alternativa: "Arena, químicos o solventes a desechar" },
  { label: "Precisión", laser: "Control por capa, milimétrico", alternativa: "Difícil de controlar la profundidad" },
  { label: "Seguridad del operador", laser: "Sin polvo abrasivo ni solventes en suspensión", alternativa: "Exposición a polvo y químicos" },
];

export default function TecnologiaPage() {
  return (
    <>
      <section className="relative isolate min-h-[70vh] w-full overflow-hidden bg-ink text-surface">
        <ImagePlaceholder
          id="tecnologia-hero"
          alt="Primer plano de la limpieza láser: el punto de contacto brilla mientras el contaminante se evapora en una columna de humo"
          src="/images/tecnologia-hero.png"
          size="full-bleed"
          priority
          className="absolute inset-0 h-full w-full"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/40 to-ink/10" aria-hidden="true" />
        <Container className="relative flex min-h-[70vh] flex-col justify-end gap-4 pb-16 pt-32">
          <span className="text-sm font-semibold uppercase tracking-[0.2em] text-accent">Nuestra tecnología</span>
          <h1 className="max-w-2xl text-4xl font-bold leading-tight sm:text-5xl">
            Nuestro equipo fue construido para las necesidades de Latinoamérica
          </h1>
          <p className="max-w-xl text-surface/80">
            Cada máquina Restauración Láser sale de fábrica con nuestras especificaciones y presets.
            {FRANCHISES_ENABLED &&
              " La misma tecnología que operamos en nuestras sedes es la que reciben nuestros franquiciados."}
          </p>
        </Container>
      </section>

      <section className="py-24">
        <Container className="flex flex-col gap-10">
          <SectionHeading eyebrow="Cómo funciona" title="El pulso levanta el óxido, no el acero" />

          {/* Self-contained explanation before the interactive diagram: the diagram
              needs hover to reveal anything, so a reader who does not interact — or an
              answer engine reading the page — would otherwise get no explanation. */}
          <p className="max-w-3xl text-lg text-text/75">
            El haz de fibra es absorbido por la capa de óxido, pintura o suciedad que está sobre la
            superficie. Esa capa se calienta de golpe y se desprende, mientras el material base —que
            refleja esa longitud de onda en lugar de absorberla— recibe muchísima menos energía. El
            contaminante se va; el sustrato se queda.
          </p>

          <div className="grid gap-6 sm:grid-cols-3">
            {[
              { n: "1", t: "Absorbe", d: "El haz actúa sobre el óxido, la escama o el recubrimiento que está sobre la superficie." },
              { n: "2", t: "Desprende", d: "Esa capa se vaporiza o se fractura y se captura al instante por extracción." },
              { n: "3", t: "Se detiene en el metal", d: "El material base limpio refleja la mayor parte de la energía, así que el proceso se autolimita." },
            ].map((step) => (
              <div key={step.n} className="flex flex-col gap-2 rounded-brand border border-text/10 bg-bg p-6">
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-accent text-sm font-bold text-surface">
                  {step.n}
                </span>
                <span className="font-display text-lg font-bold">{step.t}</span>
                <span className="text-sm text-text/70">{step.d}</span>
              </div>
            ))}
          </div>

          <ScrollReveal variant="fade-up">
            <LaserPhysicsDiagram
              steps={LASER_PHYSICS_STEPS}
              imageSrc="/images/tecnologia-como-funciona-diagrama.png"
              imageAlt="Diagrama del proceso de limpieza láser: pulso infrarrojo, absorción del contaminante, plasma del material y extracción del residuo"
            />
          </ScrollReveal>

          <p className="max-w-3xl text-text/75">
            <strong className="text-text">Qué tan limpio y qué tan rápido</strong> depende del espesor
            de la capa, del tipo de contaminante, del material base, de la potencia del equipo y del
            ancho de escaneo. Por eso probamos sobre tu material y te damos el resultado medido en tu
            caso, en lugar de prometer una velocidad fija que no se sostiene en todas las superficies.
          </p>
        </Container>
      </section>

      <WaveDivider className="mx-auto max-w-3xl" />

      {/* Pulsed vs continuous: the distinction that decides whether thin sheet warps
          and whether wood scorches. Our UC-P3 is a pulsed unit. */}
      <section className="py-24">
        <Container className="flex flex-col gap-10">
          <SectionHeading
            eyebrow="Pulsado vs. continuo"
            title="No todo equipo que se llama «láser de limpieza» hace lo mismo"
          />

          <p className="max-w-3xl text-lg text-text/75">
            Hay dos familias de equipo y la diferencia no es de marca, es de física. Un láser
            <strong className="text-text"> pulsado</strong> entrega la energía en ráfagas de
            nanosegundos: la potencia pico es altísima, pero cada pulso termina antes de que el calor
            alcance a conducirse al material base. Un láser{" "}
            <strong className="text-text">continuo</strong> mantiene el haz encendido y limpia por
            calentamiento sostenido, así que entrega mucho más calor al sustrato. Nuestro equipo es
            pulsado, y en los materiales que trabajamos esa es justamente la diferencia que importa.
          </p>

          <div className="grid gap-6 lg:grid-cols-2">
            <div className="flex flex-col gap-5 rounded-brand border border-accent/30 bg-accent/5 p-7">
              <span className="text-sm font-semibold uppercase tracking-[0.2em] text-accent">
                Pulsado — lo que usamos
              </span>
              <h3 className="font-display text-2xl font-bold">Calor que no alcanza a entrar</h3>
              <ul className="flex flex-col gap-3">
                {[
                  "Pulsos de nanosegundos: el contaminante se ablaciona antes de que el calor se conduzca",
                  "Zona afectada por el calor mínima, medida en micras",
                  "Lámina delgada que no se ondula: carrocería, herrajes, piezas finas",
                  "Madera y teca sin quemar la fibra; patrimonio sin alterar la piedra",
                  "Moldes y matricería que conservan su tolerancia",
                  "Control por capa: se puede parar donde se decida",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-3 text-text/80">
                    <Check className="mt-1 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-col gap-5 rounded-brand border border-text/10 bg-bg p-7">
              <span className="text-sm font-semibold uppercase tracking-[0.2em] text-text/50">
                Continuo (CW)
              </span>
              <h3 className="font-display text-2xl font-bold">Más rápido, más caliente</h3>
              <ul className="flex flex-col gap-3">
                {[
                  "Haz constante: limpia por calentamiento sostenido del contaminante",
                  "Mayor potencia media, así que rinde más en capas muy gruesas",
                  "Transfiere bastante más calor al material base",
                  "Riesgo real de deformar lámina delgada y de quemar madera",
                  "Puede alterar el temple o el acabado de una pieza tratada",
                  "Equipos típicamente más baratos, de ahí que abunden",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-3 text-text/70">
                    <Minus className="mt-1 h-4 w-4 shrink-0 text-text/40" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <p className="max-w-3xl text-text/70">
            Esto no quiere decir que el continuo no sirva: en desincrustado pesado de piezas robustas,
            donde el calor no compromete nada y lo que manda es el rendimiento, cumple y sale más
            barato. Pero si la pieza es delgada, tiene tolerancia, es de madera o es irremplazable, la
            pregunta que conviene hacerle a cualquier proveedor —a nosotros incluidos— es si el equipo
            es pulsado o continuo.
          </p>
        </Container>
      </section>

      <WaveDivider className="mx-auto max-w-3xl" />

      <section className="bg-[#17140f] py-24">
        <Container className="flex flex-col gap-10">
          <SectionHeading
            eyebrow="Láser vs. métodos tradicionales"
            title="¿Cómo el láser se compara con otros métodos de limpieza profunda?"
          />

          {/*
            Prose before the table, deliberately. A table is easy to scan but hard to
            quote: an AI answer engine summarising "laser vs sandblasting" can lift a
            self-contained paragraph, not a three-column grid. The table keeps the
            detail for a reader who is comparing; this answers the question for one
            who is asking.
          */}
          <div className="flex max-w-3xl flex-col gap-4 text-text/75">
            <p>
              La diferencia de fondo entre la limpieza láser y los métodos tradicionales es el
              contacto. El sandblasting limpia por impacto: lanza abrasivo contra la superficie y
              arranca el contaminante junto con una capa del material base, lo que en una pieza
              mecanizada significa perder tolerancia y en lámina delgada significa deformarla. Los
              decapantes químicos limpian por disolución: penetran el poro, no distinguen entre
              capas y obligan a neutralizar y desechar el residuo. El láser no toca la pieza — un
              pulso de luz es absorbido por el contaminante, que se vaporiza, mientras el material
              base refleja esa longitud de onda y queda intacto.
            </p>
            <p>
              Eso cambia tres cosas en la práctica. Primero, el control: se decide cuánta capa se
              remueve y el proceso se detiene ahí, en lugar de depender del pulso de quien sostiene
              la herramienta. Segundo, el residuo: no hay arena que recoger ni solvente que
              neutralizar, solo partícula seca capturada por extracción en el punto de trabajo.
              Tercero, el acceso: al ser un haz y no un chorro, entra en roscas, cordones de
              soldadura, relieves y esquinas sin enmascarar lo que no se debe tocar.
            </p>
            <p>
              El costo de esa precisión es el tiempo. Sobre superficies grandes y contaminación muy
              gruesa el abrasivo sigue siendo más rápido por metro cuadrado, y lo decimos cuando es
              el caso. El láser gana cuando el material base importa más que la velocidad: piezas
              con tolerancia, madera, patrimonio, lámina delgada, moldes mecanizados y cualquier
              superficie que no se pueda reemplazar si el método se pasa de la raya.
            </p>
          </div>

          <div className="overflow-hidden rounded-brand border border-text/10">
            <div className="grid grid-cols-3 gap-4 bg-ink px-5 py-4 text-surface">
              <span className="text-sm font-semibold uppercase tracking-wide">Criterio</span>
              <span className="text-sm font-semibold uppercase tracking-wide text-accent">Restauración Láser</span>
              <span className="text-sm font-semibold uppercase tracking-wide text-surface/60">Sandblasting / químicos</span>
            </div>
            <div className="divide-y divide-text/10">
              {COMPARISON.map((row, i) => (
                <div key={row.label} className={`grid grid-cols-3 gap-4 px-5 py-4 ${i % 2 === 1 ? "bg-secondary/5" : "bg-bg"}`}>
                  <span className="text-sm font-semibold">{row.label}</span>
                  <span className="text-sm text-text/80">{row.laser}</span>
                  <span className="text-sm text-text/50">{row.alternativa}</span>
                </div>
              ))}
            </div>
          </div>
        </Container>
      </section>

      {FRANCHISES_ENABLED && (
        <section className="py-24">
          <Container className="flex flex-col items-center gap-6 text-center">
            <h2 className="max-w-xl text-3xl font-bold sm:text-4xl">
              Esta misma tecnología puede ser el corazón de tu propio negocio
            </h2>
            <p className="max-w-lg text-text/70">
              Cada franquiciado recibe un equipo de marca propia Restauración Láser, no un import genérico.
            </p>
            <ButtonLink href="/franquicias">Ver oportunidad de franquicia</ButtonLink>
          </Container>
        </section>
      )}
    </>
  );
}
