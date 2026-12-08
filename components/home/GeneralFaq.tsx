import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { FaqList } from "@/components/ui/FaqList";
import { JsonLd } from "@/components/seo/JsonLd";
import { getFaqsByCategory } from "@/lib/content";
import { faqPageSchema } from "@/lib/structured-data";

/**
 * The "general" FAQs — what laser cleaning is, whether it is safe, how to get a quote.
 *
 * These are the highest-intent questions on the site and they previously rendered
 * nowhere: only the "servicios" category (on /servicios) and "franquicias" (on the
 * disabled franchise page) were ever consumed, so these three answers existed only
 * inside llms.txt and were invisible to both users and search engines.
 */
export function GeneralFaq() {
  const faqs = getFaqsByCategory("general");

  if (faqs.length === 0) return null;

  return (
    <section className="bg-secondary/5 py-24">
      <JsonLd data={faqPageSchema(faqs)} />
      <Container className="flex flex-col gap-10">
        <SectionHeading
          eyebrow="Preguntas frecuentes"
          title="Lo que más nos preguntan sobre la limpieza láser"
        />
        <FaqList faqs={faqs} />
      </Container>
    </section>
  );
}
