// One place that loads GSAP and its plugins for the whole site. Import gsap from here, never from "gsap"
// directly, so the plugins and the site's easing curves are always registered before use.
// Client only: import it from "use client" components and call it inside useGSAP / effects.
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { CustomEase } from "gsap/CustomEase";
import { Flip } from "gsap/Flip";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { CURVES } from "./tokens";

if (typeof window !== "undefined") {
  gsap.registerPlugin(useGSAP, ScrollTrigger, Flip, CustomEase);
  // Same curves as the CSS variables --ease-out / --ease-in-out in globals.css.
  CustomEase.create("lch.out", CURVES.out);
  CustomEase.create("lch.inOut", CURVES.inOut);
  CustomEase.create("lch.stamp", CURVES.stamp);
  gsap.defaults({ ease: "lch.out" });
  // Optional parts (an emoji, a gold rule) are looked up as possibly empty lists: no warnings for those.
  gsap.config({ nullTargetWarn: false });
}

/** Media queries used with gsap.matchMedia(). Every motion setup runs only under `motion`. */
export const MQ = {
  motion: "(prefers-reduced-motion: no-preference)",
  desktop: "(prefers-reduced-motion: no-preference) and (min-width: 1024px)",
  mobile: "(prefers-reduced-motion: no-preference) and (max-width: 1023.98px)",
  /** Real mouse: hover effects and pointer-driven motion only here. */
  pointer: "(prefers-reduced-motion: no-preference) and (hover: hover) and (pointer: fine) and (min-width: 1024px)",
} as const;

export { Flip, gsap, ScrollTrigger, useGSAP };
