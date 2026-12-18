/**
 * Thin wrapper over GA4's gtag and the Meta Pixel's fbq.
 *
 * Everything here is best-effort and must never throw: both are absent in
 * development (their scripts only render in production builds), and in production
 * they are routinely blocked by ad blockers or simply slow to load. A missing gtag
 * or fbq is the normal case, not an error — a dropped analytics event must never
 * break the interaction it was measuring.
 *
 * Call sites fire one `trackEvent`; the fan-out to each destination lives here, so
 * adding or dropping a tool never touches a component.
 */

type GtagParams = Record<string, string | number | boolean | undefined>;

declare global {
  interface Window {
    gtag?: (command: "event" | "config" | "js", target: string, params?: GtagParams) => void;
    fbq?: (
      command: "track" | "trackCustom" | "init",
      target: string,
      params?: GtagParams,
    ) => void;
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

/**
 * How each site event reaches the Meta Pixel.
 *
 * `track` is a Meta standard event, which is what ad-set optimization and the
 * conversion columns in Ads Manager can actually be pointed at. `trackCustom` is for
 * anything with no honest standard equivalent — sending it as a standard event would
 * inflate that event's count for no reporting gain.
 *
 * Two events deliberately map onto Lead: both forms produce the same thing for Meta,
 * and `site_event` below keeps them separable in Events Manager.
 */
const META_EVENTS: Record<AnalyticsEvent, { command: "track" | "trackCustom"; name: string }> = {
  whatsapp_click: { command: "track", name: "Contact" },
  evaluation_step: { command: "trackCustom", name: "EvaluationStep" },
  evaluation_submit: { command: "track", name: "Lead" },
  contact_submit: { command: "track", name: "Lead" },
  contract_accept: { command: "track", name: "SubmitApplication" },
};

export function trackEvent(event: AnalyticsEvent, params: GtagParams = {}) {
  if (typeof window === "undefined") return;
  try {
    window.gtag?.("event", event, params);
  } catch {
    // Analytics is never worth breaking a click over.
  }
  try {
    const meta = META_EVENTS[event];
    // `site_event` so a Lead can still be traced back to the form that produced it;
    // Meta's own event name is lossier than ours on purpose.
    window.fbq?.(meta.command, meta.name, { ...params, site_event: event });
  } catch {
    // Same contract as above: a blocked pixel is not an error.
  }
}
