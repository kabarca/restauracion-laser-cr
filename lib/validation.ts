import { z } from "zod";
import { MAX_PAGE_TITLE_LENGTH, MAX_TITLE_LENGTH, TITLE_SUFFIX } from "@/lib/site-config";

/**
 * A page title as the page itself writes it, before the root layout appends
 * `TITLE_SUFFIX`. Capped so the rendered <title> stays inside MAX_TITLE_LENGTH and
 * Google does not cut it off mid-phrase — a title that fits only without the brand
 * suffix is exactly how 13 pages ended up truncated in the Dec 2026 site audit.
 */
const metaTitleSchema = z
  .string()
  .max(
    MAX_PAGE_TITLE_LENGTH,
    `metaTitle must be at most ${MAX_PAGE_TITLE_LENGTH} characters: "${TITLE_SUFFIX}" is appended and the rendered title has to stay under ${MAX_TITLE_LENGTH}`,
  );

/** Always 3 letters (e.g. "crc") so a franchisee path segment never collides with the .cr TLD. */
const countryCodeSchema = z.string().regex(/^[a-z]{3}$/, "countryCode must be a 3-letter lowercase code");

export const franchiseeSchema = z.object({
  id: z.string(),
  countryCode: countryCodeSchema,
  countryName: z.string(),
  citySlug: z.string(),
  cityName: z.string(),
  status: z.enum(["activo", "proximamente", "disponible"]),
  isHeadquarters: z.boolean(),
  geo: z.object({ lat: z.number(), lng: z.number() }),
  address: z.string(),
  whatsapp: z.string().nullable(),
  email: z.string().email().nullable(),
  serviceArea: z.array(z.string()),
  description: z.string(),
  heroImagePlaceholderId: z.string(),
  gallery: z.array(z.string()),
});
export const franchiseesSchema = z.array(franchiseeSchema);

export const territorySchema = z.object({
  id: z.string(),
  countryCode: countryCodeSchema,
  name: z.string(),
  regions: z.array(z.string()),
  status: z.enum(["reservado", "disponible"]),
  franchiseeId: z.string().nullable(),
});
export const territoriesSchema = z.array(territorySchema);

export const machineSpecSchema = z.object({
  id: z.string(),
  label: z.string(),
  value: z.string(),
  valueEn: z.string(),
});
export const machineSpecsSchema = z.array(machineSpecSchema);

export const serviceSchema = z.object({
  slug: z.string(),
  name: z.string(),
  shortDescription: z.string(),
  description: z.string(),
  icon: z.string(),
  keywords: z.array(z.string()),
  beforeAfterPlaceholderId: z.string(),
  /**
   * Real before/after photography, once it exists. While absent the slider falls
   * back to the styled placeholder, so a service can gain images independently of
   * the others — set both halves or neither, never one.
   */
  beforeAfterImages: z
    .object({ before: z.string(), after: z.string() })
    .optional(),
});
export const servicesSchema = z.array(serviceSchema);

/**
 * Long-form content for a service's own landing page, keyed by the service slug.
 * Kept out of services.json so the summary data that feeds cards and schema stays
 * small and readable — this is page copy, not service metadata.
 */
export const servicePageSchema = z.object({
  metaTitle: metaTitleSchema,
  metaDescription: z.string(),
  lede: z.string(),
  problem: z.array(z.string()).min(1),
  method: z.array(z.string()).min(1),
  applications: z.array(z.string()).min(1),
  substrates: z.array(z.string()).min(1),
  comparison: z.object({
    traditional: z.string(),
    rows: z
      .array(z.object({ aspect: z.string(), laser: z.string(), traditional: z.string() }))
      .min(1),
  }),
  faqs: z.array(z.object({ question: z.string(), answer: z.string() })).min(1),
  /**
   * Optional deep-dive on one high-value application of this service — a business
   * line worth its own pitch without being a separate service. Generic on purpose
   * so any service can gain one.
   */
  spotlight: z
    .object({
      eyebrow: z.string(),
      title: z.string(),
      paragraphs: z.array(z.string()).min(1),
      bullets: z.array(z.string()).min(1),
      note: z.string().optional(),
    })
    .optional(),
  related: z.array(z.string()),
});
export const servicePagesSchema = z.record(z.string(), servicePageSchema);

/**
 * A geographic area we serve. The zones mirror the franchise territories in
 * data/territories.json — same coverage, same cantons — but live in their own file
 * and are NOT gated on FRANCHISES_ENABLED: the company serves these areas directly
 * whether or not franchising is being offered, and tying local SEO to that flag is
 * exactly what took the city pages down last time.
 */
export const serviceAreaSchema = z.object({
  slug: z.string(),
  name: z.string(),
  metaTitle: metaTitleSchema,
  metaDescription: z.string(),
  lede: z.string(),
  cantons: z.array(z.string()).min(1),
  /** What this zone actually calls us for — the reason each page differs. */
  focus: z.array(z.string()).min(1),
  /** Service slugs most relevant here, in priority order. */
  services: z.array(z.string()).min(1),
});
export const serviceAreasSchema = z.array(serviceAreaSchema);

/**
 * Public rates only. The source document also carries revenue projections, EBITDA
 * and net profit — those are internal and must never reach a page.
 */
export const pricingSchema = z.object({
  currency: z.string(),
  note: z.string(),
  tiers: z
    .array(
      z.object({
        id: z.string(),
        label: z.string(),
        rate: z.string(),
        unit: z.string(),
        detail: z.string(),
        machines: z.string(),
      }),
    )
    .min(1),
  visit: z.object({ fee: z.string(), detail: z.string() }),
  invoice: z.string(),
});

export const faqSchema = z.object({
  id: z.string(),
  category: z.enum(["general", "servicios", "franquicias"]),
  question: z.string(),
  answer: z.string(),
});
export const faqsSchema = z.array(faqSchema);

export const franchiseComparisonRowSchema = z.object({
  feature: z.string(),
  equipo: z.union([z.boolean(), z.string()]),
  franquicia: z.union([z.boolean(), z.string()]),
});
export const franchiseComparisonSchema = z.array(franchiseComparisonRowSchema);

export const onboardingStepSchema = z.object({
  id: z.string(),
  order: z.number(),
  title: z.string(),
  duration: z.string(),
  description: z.string(),
});
export const onboardingStepsSchema = z.array(onboardingStepSchema);

export const testimonialSchema = z.object({
  id: z.string(),
  name: z.string(),
  role: z.enum(["cliente", "franquiciado"]),
  location: z.string(),
  franchiseeId: z.string().nullable(),
  quote: z.string(),
  avatarPlaceholderId: z.string(),
});
export const testimonialsSchema = z.array(testimonialSchema);

/** Shared shape for the contact and franchise-application form handlers. */
export const contactFormSchema = z.object({
  name: z.string().min(2, "Ingresá tu nombre completo"),
  email: z.string().email("Ingresá un correo válido"),
  phone: z.string().min(8, "Ingresá un número de teléfono válido"),
  message: z.string().min(10, "Contanos un poco más"),
  /**
   * Deliberately permissive: the route inspects this and fakes a success response
   * so a bot never learns it was caught. Rejecting a filled trap here instead would
   * return a validation error — which tells the bot exactly what tripped it.
   */
  honeypot: z.string().optional(),
});

export const franchiseApplicationSchema = z.object({
  name: z.string().min(2, "Ingresá tu nombre completo"),
  email: z.string().email("Ingresá un correo válido"),
  phone: z.string().min(8, "Ingresá un número de teléfono válido"),
  territorioDeInteres: z.string().min(1, "Seleccioná un territorio"),
  message: z.string().min(10, "Contanos un poco más sobre tu interés").optional().or(z.literal("")),
  /** See the note on contactFormSchema.honeypot — the route, not the schema, handles the trap. */
  honeypot: z.string().optional(),
});

/** Field shape for the /contrato acceptance form (app/api/contract). */
export const contractAcceptanceSchema = z.object({
  name: z.string().min(2, "Ingresá tu nombre completo"),
  idNumber: z.string().min(5, "Ingresá tu número de cédula o NIT"),
  email: z.string().email("Ingresá un correo válido"),
  accepted: z
    .union([z.literal("true"), z.literal("on")])
    .refine((value) => value === "true" || value === "on", "Debés aceptar los términos para continuar"),
  /** See the note on contactFormSchema.honeypot — deliberately permissive, the route handles the trap. */
  honeypot: z.string().optional(),
});

/** Field shape for the /form/servicio project-evaluation form (app/api/service-evaluation). */
export const serviceEvaluationSchema = z.object({
  name: z.string().min(2, "Ingresá tu nombre completo o el de tu empresa"),
  /** The only way to reach the lead — without it a submission is anonymous. */
  phone: z.string().min(8, "Ingresá un número de teléfono válido"),
  workLocation: z.string().min(1, "Indicá dónde se realizaría el trabajo"),
  /**
   * Only meaningful when the work is on site, so it is optional here and gated in
   * the form — same pattern as paintAge.
   */
  locationProvince: z.string().optional().or(z.literal("")),
  locationDetail: z.string().optional().or(z.literal("")),
  materialType: z.string().min(1, "Seleccioná el tipo de material"),
  materialTypeOther: z.string().optional().or(z.literal("")),
  surfaceCondition: z.string().min(1, "Seleccioná el estado de la superficie"),
  coatingToRemove: z.array(z.string()).min(1, "Seleccioná al menos un tipo de revestimiento a remover"),
  coatingOtherText: z.string().optional().or(z.literal("")),
  paintAge: z.string().optional().or(z.literal("")),
  coatingThickness: z.string().min(1, "Seleccioná el grosor aproximado"),
  dimensions: z.string().min(1, "Contanos las dimensiones aproximadas"),
  hasDetails: z.string().min(1, "Indicá si la superficie tiene relieves o detalles"),
  electricalAccess: z.string().min(1, "Indicá si hay acceso a electricidad"),
  ventilation: z.string().min(1, "Indicá si el área es ventilada"),
  /** See the note on contactFormSchema.honeypot — deliberately permissive, the route handles the trap. */
  honeypot: z.string().optional(),
});
