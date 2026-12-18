import type { NextConfig } from "next";

/**
 * Content Security Policy.
 *
 * What the site actually loads at runtime, which is what this allows:
 * - GA4 (gtag.js from googletagmanager, beacons to google-analytics)
 * - the Meta Pixel (fbevents.js from connect.facebook.net, beacons to facebook.com)
 * - the Google Maps embed on /contacto
 * - everything else from our own origin
 *
 * Every analytics host has to be listed in THREE places, which is easy to half-do:
 * the script host in script-src, and the beacon host in BOTH img-src (the pixel
 * sends events as an <img>, and the <noscript> fallback is literally one) and
 * connect-src (newer fbevents builds prefer fetch). Miss one and the tool fails
 * silently in production while working fine in a CSP-less dev setup.
 *
 * Fonts are NOT listed: next/font/google downloads and self-hosts them at build
 * time, so there is no request to fonts.gstatic.com to allow.
 *
 * `'unsafe-inline'` is present for scripts and styles because Next injects inline
 * bootstrap scripts and styled-jsx, and removing it needs per-request nonces,
 * which static pages cannot have. It weakens script-src meaningfully — the policy
 * still buys the other directives, especially frame-ancestors, object-src,
 * base-uri and form-action, which close off clickjacking and base-tag injection.
 */
/**
 * Next's fast-refresh runtime evaluates strings, so `dev` needs 'unsafe-eval'.
 * Production never loads react-refresh, so it stays out of the shipped policy —
 * this is the one directive that differs between the two.
 */
const isDev = process.env.NODE_ENV === "development";

const CSP = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${isDev ? " 'unsafe-eval'" : ""} https://www.googletagmanager.com https://connect.facebook.net`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob: https://www.googletagmanager.com https://www.google-analytics.com https://www.facebook.com",
  "font-src 'self' data:",
  "connect-src 'self' https://www.google-analytics.com https://*.google-analytics.com https://*.analytics.google.com https://www.googletagmanager.com https://www.facebook.com https://connect.facebook.net",
  "frame-src https://www.google.com",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
  "upgrade-insecure-requests",
].join("; ");

const securityHeaders = [
  { key: "Content-Security-Policy", value: CSP },
  // Stops a response being treated as a type it did not declare.
  { key: "X-Content-Type-Options", value: "nosniff" },
  // frame-ancestors above supersedes this for modern browsers; kept for older ones.
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  // Nothing here needs these, so deny them outright rather than leave them open.
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), payment=(), usb=()" },
  // Vercel already sends HSTS; this adds subdomains and preload eligibility.
  { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload" },
];

const nextConfig: NextConfig = {
  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },
};

export default nextConfig;
