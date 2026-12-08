import { cn } from "@/lib/utils";

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = "left",
  className,
  as: Heading = "h2",
}: {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  align?: "left" | "center";
  className?: string;
  /**
   * Heading level. Defaults to h2 because most uses are section headings, but a page
   * whose main heading is a SectionHeading must pass "h1" — otherwise that page ships
   * with no h1 at all, which is what happened to /servicios, /contacto, /contrato
   * and /form/servicio.
   */
  as?: "h1" | "h2";
}) {
  return (
    <div className={cn("flex flex-col gap-3", align === "center" && "items-center text-center", className)}>
      {eyebrow && (
        <span className="text-sm font-semibold uppercase tracking-[0.2em] text-secondary">{eyebrow}</span>
      )}
      <Heading className="text-3xl font-bold leading-tight sm:text-4xl lg:text-5xl">{title}</Heading>
      {subtitle && <p className="max-w-2xl text-lg text-text/70">{subtitle}</p>}
    </div>
  );
}
