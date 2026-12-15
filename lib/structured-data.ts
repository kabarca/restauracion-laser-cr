import { FACEBOOK_URL, INSTAGRAM_URL, OPENING_HOURS, SITE_NAME, SITE_URL, WHATSAPP_NUMBER } from "@/lib/site-config";
import type { Faq, Franchisee, Service, ServiceArea, Territory } from "@/types/content";

export function organizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: SITE_NAME,
    url: SITE_URL,
    logo: `${SITE_URL}/logo/logo-full.png`,
    telephone: WHATSAPP_NUMBER,
    areaServed: "CR",
    sameAs: [FACEBOOK_URL, INSTAGRAM_URL],
  };
}

/**
 * The company's own LocalBusiness entry, emitted site-wide from the root layout.
 *
 * Deliberately NOT derived from the franchise flag. `localBusinessSchema` below is only
 * ever called from the franchise city route, which builds zero pages while
 * FRANCHISES_ENABLED is false — so before this existed the site emitted no LocalBusiness
 * at all, despite being a local service business. Pausing franchises must never again
 * take the company's own local-business markup down with it.
 */
export function headquartersSchema(hq: Franchisee) {
  return {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    "@id": `${SITE_URL}/#business`,
    name: SITE_NAME,
    url: SITE_URL,
    logo: `${SITE_URL}/logo/logo-full.png`,
    image: `${SITE_URL}/logo/logo-full.png`,
    telephone: hq.whatsapp ?? WHATSAPP_NUMBER,
    priceRange: "$$",
    address: {
      "@type": "PostalAddress",
      streetAddress: hq.address,
      addressLocality: hq.cityName,
      addressRegion: "San José",
      addressCountry: "CR",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: hq.geo.lat,
      longitude: hq.geo.lng,
    },
    openingHoursSpecification: OPENING_HOURS.map((block) => ({
      "@type": "OpeningHoursSpecification",
      dayOfWeek: [...block.days],
      opens: block.opens,
      closes: block.closes,
    })),
    // The business travels to the client, so the service area is the country, with the
    // HQ's own coverage listed explicitly for local relevance.
    areaServed: [
      { "@type": "Country", name: "Costa Rica" },
      ...hq.serviceArea.map((name) => ({ "@type": "City", name })),
    ],
    sameAs: [FACEBOOK_URL, INSTAGRAM_URL],
  };
}

export function localBusinessSchema(franchisee: Franchisee) {
  return {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: `${SITE_NAME} ${franchisee.cityName}`,
    description: franchisee.description,
    url: `${SITE_URL}/${franchisee.countryCode}/${franchisee.citySlug}`,
    telephone: franchisee.whatsapp ?? WHATSAPP_NUMBER,
    address: {
      "@type": "PostalAddress",
      streetAddress: franchisee.address,
      addressCountry: franchisee.countryCode === "crc" ? "CR" : franchisee.countryCode.toUpperCase(),
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: franchisee.geo.lat,
      longitude: franchisee.geo.lng,
    },
    areaServed: franchisee.serviceArea,
  };
}

export function servicesItemListSchema(services: Service[]) {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    itemListElement: services.map((service, i) => ({
      "@type": "ListItem",
      position: i + 1,
      item: {
        "@type": "Service",
        name: service.name,
        description: service.shortDescription,
        url: `${SITE_URL}/servicios/${service.slug}`,
      },
    })),
  };
}

/**
 * A single service's own page. `provider` points at the site-wide business entry
 * emitted from the layout, so Google ties every service back to one organisation
 * rather than nine unrelated ones.
 */
export function serviceSchema(service: Service, description: string) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${SITE_URL}/servicios/${service.slug}#service`,
    name: service.name,
    description,
    serviceType: service.name,
    url: `${SITE_URL}/servicios/${service.slug}`,
    provider: { "@id": `${SITE_URL}/#business` },
    areaServed: { "@type": "Country", name: "Costa Rica" },
    availableChannel: {
      "@type": "ServiceChannel",
      serviceUrl: `${SITE_URL}/form/servicio`,
      servicePhone: WHATSAPP_NUMBER,
    },
  };
}

/**
 * A service-area page. Service + areaServed naming the actual cantons is what ties
 * these pages to local intent; `provider` points at the one business entry emitted
 * from the layout so Google does not read seven zones as seven businesses.
 */
export function areaServiceSchema(area: ServiceArea) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${SITE_URL}/zonas/${area.slug}#service`,
    name: `Limpieza láser en ${area.name}`,
    description: area.metaDescription,
    serviceType: "Limpieza y restauración con láser",
    url: `${SITE_URL}/zonas/${area.slug}`,
    provider: { "@id": `${SITE_URL}/#business` },
    areaServed: area.cantons.map((name) => ({ "@type": "City", name })),
    availableChannel: {
      "@type": "ServiceChannel",
      serviceUrl: `${SITE_URL}/form/servicio`,
      servicePhone: WHATSAPP_NUMBER,
    },
  };
}

export function faqPageSchema(faqs: Faq[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}

export function breadcrumbListSchema(items: { label: string; href: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.label,
      item: `${SITE_URL}${item.href}`,
    })),
  };
}

export function availableTerritoriesItemListSchema(territories: Territory[]) {
  const available = territories.filter((t) => t.status === "disponible");
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Territorios disponibles para franquicia en Costa Rica",
    itemListElement: available.map((territory, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: territory.name,
      description: `Regiones cubiertas: ${territory.regions.join(", ")}`,
    })),
  };
}
