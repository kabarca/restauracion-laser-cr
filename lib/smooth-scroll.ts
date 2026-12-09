import type Lenis from "lenis";

let instance: Lenis | null = null;

/** Registered by SmoothScrollProvider so any component can drive the same scroller. */
export function setLenisInstance(lenis: Lenis | null) {
  instance = lenis;
}

/**
 * Scrolls `element` into view below the fixed header. Goes through Lenis when it is
 * mounted — a native scroll fights its momentum loop — and falls back to the native
 * scroller when it is not (reduced motion, or before the provider mounts).
 */
export function scrollElementIntoView(element: HTMLElement, offset = -100) {
  if (instance) {
    // The DOM may have just shrunk; refresh Lenis's measurements before it clamps.
    instance.resize();
    instance.scrollTo(element, { offset });
    return;
  }

  const top = element.getBoundingClientRect().top + window.scrollY + offset;
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  window.scrollTo({ top: Math.max(top, 0), behavior: prefersReducedMotion ? "auto" : "smooth" });
}
