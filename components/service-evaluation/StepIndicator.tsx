"use client";

import { Check } from "lucide-react";
import { cn } from "@/lib/utils";

export type Step = { id: number; title: string };

/**
 * Progress header for the evaluation form. Shows the full trail on desktop and
 * collapses to a counter plus bar on phones, where six labels would not fit
 * legibly — the point is "how much is left", not the names of every step.
 */
export function StepIndicator({
  steps,
  current,
  furthest,
  onJump,
}: {
  steps: Step[];
  current: number;
  /** Highest step reached, so completed steps stay clickable but future ones do not. */
  furthest: number;
  onJump: (step: number) => void;
}) {
  const pct = Math.round(((current - 1) / (steps.length - 1)) * 100);

  return (
    <div className="flex flex-col gap-3">
      {/* Phone: counter + bar */}
      <div className="flex flex-col gap-2 sm:hidden">
        <div className="flex items-baseline justify-between">
          <span className="text-sm font-semibold">
            Paso {current} de {steps.length}
          </span>
          <span className="text-sm text-text/60">{steps[current - 1]?.title}</span>
        </div>
        <div className="h-1.5 overflow-hidden rounded-full bg-text/10">
          <div
            className="h-full rounded-full bg-accent transition-[width] duration-300 ease-out"
            style={{ width: `${pct}%` }}
          />
        </div>
      </div>

      {/* Desktop: full trail */}
      <ol className="hidden items-center sm:flex">
        {steps.map((step, i) => {
          const done = step.id < current;
          const active = step.id === current;
          const reachable = step.id <= furthest;

          return (
            <li key={step.id} className={cn("flex items-center", i < steps.length - 1 && "flex-1")}>
              <button
                type="button"
                onClick={() => reachable && onJump(step.id)}
                disabled={!reachable}
                aria-current={active ? "step" : undefined}
                className={cn(
                  "flex items-center gap-2 rounded-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent",
                  reachable ? "cursor-pointer" : "cursor-default",
                )}
              >
                <span
                  className={cn(
                    "flex h-7 w-7 shrink-0 items-center justify-center rounded-full border text-xs font-bold transition-colors",
                    done && "border-accent bg-accent text-surface",
                    active && "border-accent text-accent",
                    !done && !active && "border-text/25 text-text/40",
                  )}
                >
                  {done ? <Check className="h-3.5 w-3.5" aria-hidden="true" /> : step.id}
                </span>
                <span
                  className={cn(
                    "whitespace-nowrap text-xs font-semibold uppercase tracking-wide transition-colors",
                    active ? "text-text" : done ? "text-text/70" : "text-text/40",
                  )}
                >
                  {step.title}
                </span>
              </button>
              {i < steps.length - 1 && (
                <span
                  aria-hidden="true"
                  className={cn("mx-3 h-px flex-1 transition-colors", done ? "bg-accent" : "bg-text/15")}
                />
              )}
            </li>
          );
        })}
      </ol>
    </div>
  );
}
