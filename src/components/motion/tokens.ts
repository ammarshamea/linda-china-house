// Motion design tokens: every duration, stagger and curve the site animates with.
// CSS mirrors these as --ease-* and --dur-* in globals.css; keep both in step.

/** Bezier control points (x1, y1, x2, y2), shared by CSS and GSAP's CustomEase. */
export const CURVES = {
  /** Entering and exiting UI: fast start, long soft landing. */
  out: "0.23,1,0.32,1",
  /** Things already on screen that move or morph. */
  inOut: "0.77,0,0.175,1",
  /** A seal pressed onto paper: slight overshoot, then settles. */
  stamp: "0.34,1.45,0.64,1",
} as const;

/** Seconds. */
export const DUR = {
  instant: 0.1,
  fast: 0.18,
  base: 0.3,
  component: 0.45,
  editorial: 0.65,
  cinematic: 0.95,
  /** Slow ambient loops (floating cards, drifting decor). */
  ambient: 7,
} as const;

/** Seconds between siblings in a staggered entrance. */
export const STAGGER = { tight: 0.05, base: 0.07, loose: 0.1 } as const;

/** GSAP ease names, registered in ./gsap. */
export const EASE = {
  out: "lch.out",
  inOut: "lch.inOut",
  stamp: "lch.stamp",
  /** Scroll-linked motion follows the scroll exactly. */
  scrub: "none",
  ambient: "sine.inOut",
} as const;
