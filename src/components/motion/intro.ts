// The home page opens behind the logo intro (components/intro/Intro). Entrances on that page wait
// until the intro starts fading, so the page builds itself up as the intro leaves.

const OVERLAY = ".lci-overlay";
const FADE_NAME = "lciOut";

/** True while the intro covers the page. */
export const introShowing = () => typeof document !== "undefined" && !!document.querySelector(OVERLAY);

/**
 * Calls `cb` when the intro starts to fade out, or right away when there is no intro.
 * Reads the overlay's own CSS animation, so it stays right however late the page hydrates.
 * Returns a cancel function.
 */
export function afterIntro(cb: () => void): () => void {
  const overlay = document.querySelector<HTMLElement>(OVERLAY);
  if (!overlay) {
    cb();
    return () => {};
  }
  const fade = overlay
    .getAnimations()
    .find((a): a is CSSAnimation => "animationName" in a && (a as CSSAnimation).animationName === FADE_NAME);
  const delay = Number(fade?.effect?.getTiming().delay ?? 0);
  const elapsed = Number(fade?.currentTime ?? 0);
  const wait = fade ? Math.max(0, delay - elapsed) : 0;
  const timer = window.setTimeout(cb, wait);
  return () => window.clearTimeout(timer);
}
