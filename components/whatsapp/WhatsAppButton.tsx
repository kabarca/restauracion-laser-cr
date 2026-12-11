"use client";

import { ButtonLink } from "@/components/ui/Button";
import { WhatsAppIcon } from "@/components/icons/WhatsAppIcon";
import { buildWhatsAppLink } from "@/lib/site-config";
import { trackEvent } from "@/lib/analytics";

export function WhatsAppButton({
  message,
  number,
  source,
  children = "Hablar por WhatsApp",
  variant = "primary",
  className,
}: {
  message?: string;
  /** Overrides the site-wide WhatsApp number — e.g. a franchisee's own line. */
  number?: string;
  /**
   * Which surface this button sits on, reported with the analytics event. WhatsApp
   * is the main conversion and this component is reused everywhere, so without a
   * label every click collapses into one undifferentiated number.
   */
  source: string;
  children?: React.ReactNode;
  variant?: "primary" | "secondary" | "outline";
  className?: string;
}) {
  return (
    <ButtonLink
      href={buildWhatsAppLink(message, number)}
      variant={variant}
      className={className}
      onClick={() => trackEvent("whatsapp_click", { source })}
    >
      <WhatsAppIcon className="h-5 w-5" />
      {children}
    </ButtonLink>
  );
}
