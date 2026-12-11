"use client";

import { buildWhatsAppLink } from "@/lib/site-config";
import { trackEvent } from "@/lib/analytics";

const WHATSAPP_HREF = buildWhatsAppLink(
  "Hola, quiero una cotización para un servicio de limpieza láser."
);

export function AnnouncementBar() {
  return (
    <a
      href={WHATSAPP_HREF}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => trackEvent("whatsapp_click", { source: "announcement_bar" })}
      className="flex items-center justify-center gap-2 bg-accent px-4 py-2 text-center text-xs font-semibold uppercase tracking-wide text-surface transition-[filter] hover:brightness-110 sm:text-sm"
    >
      <span className="hidden sm:inline" aria-hidden="true">
        🔥
      </span>
      Ya estamos brindando nuestros servicios
      <span className="hidden underline underline-offset-4 sm:inline">· Pedí tu cotización →</span>
    </a>
  );
}
