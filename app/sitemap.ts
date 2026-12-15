import type { MetadataRoute } from "next";
import { franchisees, services, serviceAreas } from "@/lib/content";
import { FRANCHISES_ENABLED, SITE_URL } from "@/lib/site-config";

/**
 * Every indexable route. /recursos is deliberately absent: it serves
 * `noindex, nofollow` while it is still a placeholder, and listing a noindexed
 * URL only spends crawl budget to be told to go away.
 */
const STATIC_ROUTES = [
  "",
  "/servicios",
  "/tecnologia",
  ...(FRANCHISES_ENABLED ? ["/franquicias"] : []),
  "/sobre-nosotros",
  "/contacto",
  "/zonas",
  "/alternativa-al-sandblasting",
  "/form/servicio",
  "/contrato",
  "/aviso-legal",
  "/politica-de-privacidad",
];

export default function sitemap(): MetadataRoute.Sitemap {
  // No `lastModified` anywhere, on purpose.
  //
  // It used to be `new Date()`, which stamped every URL with the build time on
  // every deploy — telling crawlers the whole site changed whenever anything
  // shipped. Google discounts a lastmod it cannot trust, so an always-now value
  // is worse than none at all: it costs the signal for every page, including the
  // ones that genuinely did change.
  //
  // Restore this only with real per-page content dates, never a build timestamp.
  const staticEntries: MetadataRoute.Sitemap = STATIC_ROUTES.map((path) => ({
    url: `${SITE_URL}${path}`,
  }));

  // Each service has its own page; they carry the commercial intent that /servicios
  // alone could never rank for, so they belong in the sitemap individually.
  const serviceEntries: MetadataRoute.Sitemap = services.map((service) => ({
    url: `${SITE_URL}/servicios/${service.slug}`,
  }));

  // Service areas are independent of the franchise flag by design.
  const areaEntries: MetadataRoute.Sitemap = serviceAreas.map((area) => ({
    url: `${SITE_URL}/zonas/${area.slug}`,
  }));

  const franchiseeEntries: MetadataRoute.Sitemap = (FRANCHISES_ENABLED ? franchisees : []).map((f) => ({
    url: `${SITE_URL}/${f.countryCode}/${f.citySlug}`,
  }));

  return [...staticEntries, ...serviceEntries, ...areaEntries, ...franchiseeEntries];
}
