/**
 * Thin wrapper over GA4's gtag.
 *
 * Everything here is best-effort and must never throw: gtag is absent in
 * development (the script only renders in production builds), and in production
 * it is routinely blocked by ad blockers or simply slow to load. A missing gtag
 * is the normal case, not an error — a dropped analytics event must never break
 * the interaction it was measuring.
 */

type GtagParams = Record<string, string | number | boolean | undefined>;

declare global {
  interface Window {
    gtag?: (command: "event" | "config" | "js", target: string, params?: GtagParams) => void;
  }
}

/**
 * The events this site reports. Kept as a union rather than free strings so a
 * typo becomes a build error instead of an event that silently never appears in
 * any GA4 report.
 */
export type AnalyticsEvent =
  /** Someone opened WhatsApp. `source` says which surface sent them. */
  | "whatsapp_click"
  /** Advanced a step in the project-evaluation form; `step` is the step reached. */
  | "evaluation_step"
  /** The project-evaluation form was accepted by the API. */
  | "evaluation_submit"
  /** The short contact form was accepted. */
  | "contact_submit"
  /** The service contract was accepted. */
  | "contract_accept";

export function trackEvent(event: AnalyticsEvent, params: GtagParams = {}) {
  if (typeof window === "undefined") return;
  try {
    window.gtag?.("event", event, params);
  } catch {
    // Analytics is never worth breaking a click over.
  }
}
