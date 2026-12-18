export const SITE_NAME = "Restauración Láser";
/**
 * Canonical origin. MUST be the www host: the apex 308-redirects to www, and Google
 * independently picked www as the canonical for the homepage. Using the apex here fed
 * redirecting URLs into sitemap.xml, robots.txt, metadataBase and every JSON-LD @id,
 * which left /servicios, /tecnologia and /sobre-nosotros undiscovered by Google
 * ("URL is unknown to Google" in Search Console, 2026-12-08).
 */
export const SITE_URL = "https://www.restauracionlaser.cr";

/**
 * GA4 measurement ID. Override per-environment with NEXT_PUBLIC_GA_MEASUREMENT_ID.
 *
 * `||`, not `??`: an env var that is present but empty — which is exactly how
 * .env.local.example ships it — is `""`, and `??` only falls back on null or
 * undefined. With `??` an empty value silently disabled analytics everywhere,
 * including production, with no error to notice.
 */
export const GA_MEASUREMENT_ID =
  process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID || "G-CR2PNVG94R";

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
 * Business hours — the single source for both the visible footer text and the
 * `openingHoursSpecification` in the LocalBusiness schema, so the two can never drift.
 * `opens`/`closes` are 24h "HH:MM" as schema.org requires; `label`/`hours` are what
 * readers see. Day names must stay in schema.org's English form.
 */
export const OPENING_HOURS = [
  {
    days: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
    label: "Lunes a viernes",
    hours: "7 a.m. a 6 p.m.",
    opens: "07:00",
    closes: "18:00",
  },
  {
    days: ["Saturday", "Sunday"],
    label: "Sábados y domingos",
    hours: "9 a.m. a 5 p.m.",
    opens: "09:00",
    closes: "17:00",
  },
] as const;

/**
 * Human-readable phone, e.g. "+50689019811" → "+506 8901 9811".
 *
 * The number previously existed only as digits inside wa.me links and JSON-LD, so the
 * site had no crawlable phone at all — a local-SEO gap. Render this as visible text
 * wherever the number appears, paired with `buildTelLink` for the href.
 */
export function formatPhone(number: string = WHATSAPP_NUMBER) {
  const digits = number.replace(/\D/g, "");
  const local = digits.startsWith("506") ? digits.slice(3) : digits;
  return local.length === 8 ? `+506 ${local.slice(0, 4)} ${local.slice(4)}` : number;
}

/** `tel:` href in E.164, so the number is dialable and machine-readable. */
export function buildTelLink(number: string = WHATSAPP_NUMBER) {
  return `tel:+${number.replace(/\D/g, "")}`;
}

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

/**
 * Title budget. Google truncates around 60 characters, so every rendered <title> —
 * the page's own title plus the brand suffix the root layout appends — has to fit
 * inside MAX_TITLE_LENGTH. That leaves MAX_PAGE_TITLE_LENGTH for the part a page
 * writes, which is what `metaTitle` in data/service-pages.json and
 * data/service-areas.json is validated against (see lib/validation.ts).
 *
 * TITLE_SUFFIX must stay in sync with the `template` in app/layout.tsx — it is the
 * reason the per-page allowance is 39 and not 60.
 */
export const TITLE_SUFFIX = ` | ${SITE_NAME}`;
export const MAX_TITLE_LENGTH = 60;
export const MAX_PAGE_TITLE_LENGTH = MAX_TITLE_LENGTH - TITLE_SUFFIX.length;

/**
 * Meta (Facebook/Instagram) Pixel ID. Env-only on purpose — unlike GA4 there is no
 * hardcoded fallback, so a deploy that forgets NEXT_PUBLIC_META_PIXEL_ID renders no
 * pixel at all rather than quietly reporting into the wrong ad account.
 *
 * `||`, not `??`, for the same reason as GA_MEASUREMENT_ID: the var ships empty in
 * .env.local.example, and `""` must count as absent.
 */
export const META_PIXEL_ID = process.env.NEXT_PUBLIC_META_PIXEL_ID || "";
