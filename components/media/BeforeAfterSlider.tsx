"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { ReactCompareSlider } from "react-compare-slider";
import { cn } from "@/lib/utils";

function Label({ children }: { children: string }) {
  return (
    <span className="absolute left-3 top-3 z-10 rounded-full bg-black/60 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-white">
      {children}
    </span>
  );
}

function Photo({ src, label, alt, priority }: { src: string; label: string; alt: string; priority: boolean }) {
  return (
    <div className="relative h-full w-full overflow-hidden">
      <Image
        src={src}
        alt={alt}
        fill
        // Two panels of one slider, which spans a single column of the services grid.
        sizes="(min-width: 1024px) 50vw, 100vw"
        className="object-cover"
        priority={priority}
      />
      <Label>{label}</Label>
    </div>
  );
}

function Placeholder({ id, label, alt, tone }: { id: string; label: string; alt: string; tone: "before" | "after" }) {
  return (
    <div
      role="img"
      aria-label={alt}
      className={cn(
        "relative flex h-full w-full items-center justify-center overflow-hidden",
        tone === "before" ? "bg-secondary/15" : "bg-accent/10",
      )}
    >
      <svg
        className="absolute left-1/2 top-1/2 h-1/2 w-1/2 -translate-x-1/2 -translate-y-1/2 text-secondary opacity-20"
        viewBox="0 0 600 120"
        fill="none"
        aria-hidden="true"
      >
        <path
          d="M0,60 C50,0 100,0 150,60 C200,120 250,120 300,60 C350,0 400,0 450,60 C500,120 550,120 600,60"
          stroke="currentColor"
          strokeWidth="10"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      <Label>{label}</Label>
      {process.env.NODE_ENV !== "production" && (
        <span className="absolute bottom-2 left-2 rounded bg-black/60 px-2 py-1 font-mono text-[10px] text-white">
          [placeholder: {id}]
        </span>
      )}
    </div>
  );
}

/**
 * Large-format before/after comparison — the primary visual proof on /servicios,
 * not a small thumbnail.
 *
 * Renders real photography when `images` is supplied and otherwise falls back to
 * the styled placeholder, so services can gain their pair one at a time without
 * any half-built state reaching the page.
 */
export function BeforeAfterSlider({
  placeholderId,
  alt,
  images,
  hoverScrub = false,
  priority = false,
  className,
}: {
  placeholderId: string;
  alt: string;
  /** Both halves, or omit entirely. */
  images?: { before: string; after: string };
  /** Slider follows the pointer on hover instead of requiring a click-drag — the signature /servicios card interaction. */
  hoverScrub?: boolean;
  /** Set on the first card only; the rest stay lazy. */
  priority?: boolean;
  className?: string;
}) {
  const beforeAlt = `Antes — ${alt}`;
  const afterAlt = `Después — ${alt}`;

  // ReactCompareSlider v4 serialises its root styles differently on the server
  // (expanded kebab-case: box-sizing, overflow-x) than on the client (a camelCase
  // style object), which React reports as a hydration mismatch. 4.0.0 is the latest
  // release, so there is no upgrade to take.
  //
  // Rather than drop SSR for the whole component — which would strip the images and
  // their alt text out of the server HTML, undoing the indexation work — render a
  // deterministic static approximation of the slider's resting state until mount,
  // then swap in the interactive one. Server and first client render agree, so there
  // is nothing to mismatch.
  const [interactive, setInteractive] = useState(false);
  useEffect(() => setInteractive(true), []);

  const before = images ? (
    <Photo src={images.before} label="Antes" alt={beforeAlt} priority={priority} />
  ) : (
    <Placeholder id={`${placeholderId}-before`} label="Antes" alt={beforeAlt} tone="before" />
  );
  const after = images ? (
    <Photo src={images.after} label="Después" alt={afterAlt} priority={priority} />
  ) : (
    <Placeholder id={`${placeholderId}-after`} label="Después" alt={afterAlt} tone="after" />
  );

  if (!interactive) {
    return (
      <div className={cn("aspect-[16/10] overflow-hidden rounded-brand", className)}>
        {/* Mirrors the slider parked at 50%: "after" underneath, "before" clipped to
            the left half, same hairline divider — so the swap on mount is invisible. */}
        <div className="relative h-full w-full">
          <div className="absolute inset-0">{after}</div>
          <div className="absolute inset-0" style={{ clipPath: "inset(0 50% 0 0)" }}>
            {before}
          </div>
          <div aria-hidden="true" className="absolute inset-y-0 left-1/2 w-0.5 -translate-x-1/2 bg-white/80" />
        </div>
      </div>
    );
  }

  return (
    <div className={cn("aspect-[16/10] overflow-hidden rounded-brand", className)}>
      <ReactCompareSlider
        style={{ height: "100%", width: "100%" }}
        changePositionOnHover={hoverScrub}
        itemOne={before}
        itemTwo={after}
      />
    </div>
  );
}
