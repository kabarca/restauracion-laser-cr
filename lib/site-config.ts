export const SITE_NAME = "Restauración Láser";
/**
 * Canonical origin. MUST be the www host: the apex 308-redirects to www, and Google
 * independently picked www as the canonical for the homepage. Using the apex here fed
 * redirecting URLs into sitemap.xml, robots.txt, metadataBase and every JSON-LD @id,
 * which left /servicios, /tecnologia and /sobre-nosotros undiscovered by Google
 * ("URL is unknown to Google" in Search Console, 2026-12-08).
 */
export const SITE_URL = "https://www.restauracionlaser.cr";

/** GA4 measurement ID. Override per-environment with NEXT_PUBLIC_GA_MEASUREMENT_ID. */
export const GA_MEASUREMENT_ID =
  process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID ?? "G-CR2PNVG94R";

export const INSTAGRAM_URL = "https://www.instagram.com/restauracionlaser.cr/";
export const FACEBOOK_URL = "https://www.facebook.com/restauracionlaser.cr/";

/** Site-wide WhatsApp line (Santa Ana / sede central) — every generic WhatsApp CTA goes through here. */
export const WHATSAPP_NUMBER = "+50689019811";

/**
 * Franchise offering is paused. While false, every franchise page, link, form, and mention is
 * hidden (the code and data stay in place). Flip to true to bring it all back.
 */
export const FRANCHISES_ENABLED = false;

export const FRANCHISE_ENTRY_FEE_USD = 19_500;
export const FRANCHISE_MONTHLY_FEE_USD = 550;

/**
 * Builds a wa.me deep link. Number is normalized to digits-only per wa.me's format.
 * Falls back to a generic greeting when no message is given, and to the site-wide
 * number when a franchisee has no WhatsApp of its own.
 */
export function buildWhatsAppLink(message?: string, number: string = WHATSAPP_NUMBER) {
  const digits = number.replace(/\D/g, "");
  const text = message ?? "Hola, me gustaría más información sobre Restauración Láser.";
  return `https://wa.me/${digits}?text=${encodeURIComponent(text)}`;
}
