import Link from "next/link";
import { BeforeAfterSlider } from "@/components/media/BeforeAfterSlider";
import { ServiceIcon } from "@/components/icons/ServiceIcon";
import { Badge } from "@/components/ui/Badge";
import type { Service } from "@/types/content";

export function ServiceDetail({ service, priority = false }: { service: Service; priority?: boolean }) {
  const href = `/servicios/${service.slug}`;

  return (
    // The id is kept so pre-existing /servicios#slug links still land on the right
    // card now that each service has its own page.
    <article
      id={service.slug}
      className="flex scroll-mt-28 flex-col gap-6 rounded-brand border border-text/10 bg-bg p-6 transition-colors hover:border-accent sm:p-8"
    >
      <BeforeAfterSlider
        placeholderId={service.beforeAfterPlaceholderId}
        alt={`${service.name} — antes y después`}
        images={service.beforeAfterImages}
        hoverScrub
        priority={priority}
      />
      <div className="flex flex-col gap-4">
        <div className="flex items-center gap-3">
          <ServiceIcon icon={service.icon} className="h-9 w-9 text-secondary" />
          {/* Only the heading and the CTA link, never the whole card: the slider
              above is drag-interactive and a wrapping anchor would swallow it. */}
          <h3 className="text-2xl font-bold">
            <Link
              href={href}
              className="rounded-sm hover:text-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            >
              {service.name}
            </Link>
          </h3>
        </div>
        <p className="text-text/70">{service.description}</p>
        <div className="flex flex-wrap gap-2">
          {service.keywords.slice(0, 3).map((keyword) => (
            <Badge key={keyword} tone="muted">
              {keyword}
            </Badge>
          ))}
        </div>
        <Link
          href={href}
          className="mt-1 inline-flex w-fit items-center gap-1.5 rounded-sm text-sm font-semibold text-accent hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
        >
          Ver {service.name.toLowerCase()}
          <span aria-hidden="true">→</span>
        </Link>
      </div>
    </article>
  );
}
