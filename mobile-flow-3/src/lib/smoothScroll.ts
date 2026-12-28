/**
 * Animated in-page scrolling.
 *
 * Buttons on the funnel scroll the page smoothly to their target section
 * (instead of jumping / navigating away). Respects reduced-motion and lets the
 * user interrupt the animation with a wheel or touch gesture.
 */

const DEFAULT_HEADER_OFFSET = 76;

function easeInOutCubic(t: number): number {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

function prefersReducedMotion(): boolean {
  if (typeof window === "undefined" || !window.matchMedia) return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function maxScrollY(): number {
  return Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
}

function animateScrollTo(targetY: number, duration: number) {
  const startY = window.scrollY;
  const distance = targetY - startY;

  if (prefersReducedMotion() || Math.abs(distance) < 2) {
    window.scrollTo({ top: targetY, behavior: prefersReducedMotion() ? "auto" : "smooth" });
    return;
  }

  let cancelled = false;
  const cancel = () => {
    cancelled = true;
  };
  window.addEventListener("wheel", cancel, { passive: true, once: true });
  window.addEventListener("touchstart", cancel, { passive: true, once: true });

  const start = performance.now();
  const step = (now: number) => {
    if (cancelled) return;
    const progress = Math.min(1, (now - start) / duration);
    window.scrollTo(0, startY + distance * easeInOutCubic(progress));
    if (progress < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}

export interface SmoothScrollOptions {
  /** Pixels of breathing room above the target (sticky header height). */
  offset?: number;
  /** Animation length in ms. Auto-derived from distance when omitted. */
  duration?: number;
}

/** Smoothly scroll the window so `target` lands just below the sticky header. */
export function smoothScrollTo(
  target: string | HTMLElement | null,
  { offset = DEFAULT_HEADER_OFFSET, duration }: SmoothScrollOptions = {},
) {
  if (typeof window === "undefined") return;

  const el = typeof target === "string" ? document.querySelector<HTMLElement>(target) : target;
  if (!el) return;

  const rawY = el.getBoundingClientRect().top + window.scrollY - offset;
  const targetY = Math.max(0, Math.min(rawY, maxScrollY()));
  const distance = Math.abs(targetY - window.scrollY);
  const ms = duration ?? Math.min(1100, Math.max(450, distance * 0.55));

  animateScrollTo(targetY, ms);
}

/** Smoothly scroll back to the very top of the page. */
export function smoothScrollToTop(duration = 650) {
  if (typeof window === "undefined") return;
  animateScrollTo(0, duration);
}
