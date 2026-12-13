"use client";

import { useRef } from "react";
import { gsap, MQ, ScrollTrigger, useGSAP } from "./gsap";
import { afterIntro, introShowing } from "./intro";
import { isFirstPage } from "./session";
import { DUR, EASE, STAGGER } from "./tokens";

/*
 * The home hero's entrance and ambient motion. The hero markup marks its parts with data-h:
 *   line (each headline line), lead, cta, ledge (the numbers counter), stat,
 *   photo-wrap, photo (the moon gate window), photo-img, ring (SVG, pathLength=1), orbit, ripple,
 *   seal, silk, petals.
 * data-depth="0.6" layers follow the mouse on desktop (bigger number = closer to the viewer);
 * data-magnetic buttons lean toward the pointer.
 *
 * Sequence (seconds, overlapping): the silk rises (0), the headline is unveiled in reading
 * direction (0.1), the gate opens from its centre while its gold ring draws (0.15), ripples spread
 * (0.5), the copy rises (0.45), buttons (0.7), the counter slides up and its digits roll (0.9),
 * the logo seal is pressed on (1.0), petals drift in (0.6).
 * The digits roll in CSS: this component sets data-armed (digits at zero) and then data-in.
 */
export default function HeroMotion({ children, className }: { children: React.ReactNode; className?: string }) {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    (_context, contextSafe) => {
      const el = root.current;
      if (!el || !contextSafe || !window.matchMedia(MQ.motion).matches) return;
      const $ = (name: string) => Array.from(el.querySelectorAll<HTMLElement>(`[data-h="${name}"]`));
      const rtl = document.documentElement.dir === "rtl";
      const start = rtl ? 1 : -1;
      const mobile = window.matchMedia("(max-width: 1023.98px)").matches;
      const cleanups: (() => void)[] = [];

      // First page, intro already gone (very slow load): the hero is on screen, don't replay it.
      const entrance = !(isFirstPage() && !introShowing());

      if (entrance) {
        el.dataset.armed = "";
        const tl = gsap.timeline({ paused: true });
        tl.from($("silk"), { yPercent: 70, duration: 1.6, ease: EASE.out, clearProps: "transform" }, 0)
          .fromTo(
            $("line"),
            { clipPath: rtl ? "inset(-25% -4% -25% 104%)" : "inset(-25% 104% -25% -4%)", y: 16 },
            { clipPath: "inset(-25% -4% -25% -4%)", y: 0, duration: 1.05, stagger: 0.16, clearProps: "clipPath,transform" },
            0.1,
          )
          .from($("lead"), { opacity: 0, y: 18, duration: DUR.editorial, clearProps: "opacity,transform" }, 0.45)
          .fromTo(
            $("photo"),
            { clipPath: "circle(0% at 50% 58%)" },
            { clipPath: "circle(71% at 50% 50%)", duration: 1.3, ease: EASE.inOut, clearProps: "clipPath" },
            0.15,
          )
          .from($("photo-img"), { scale: 1.32, duration: 1.8, clearProps: "transform" }, 0.15)
          .fromTo($("ring"), { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 1.7, ease: EASE.inOut }, 0.2)
          .from($("ripple"), { scale: 0.62, autoAlpha: 0, duration: 1.6, stagger: 0.14, ease: EASE.out, clearProps: "transform,visibility" }, 0.5)
          .from($("orbit"), { opacity: 0, scale: 0.9, duration: 1.4, clearProps: "opacity,transform" }, 0.55)
          .from($("cta"), { opacity: 0, y: 16, duration: DUR.editorial, stagger: STAGGER.loose, clearProps: "opacity,transform" }, 0.7)
          .from($("ledge"), { opacity: 0, y: 26, duration: DUR.cinematic, ease: EASE.out, clearProps: "opacity,transform" }, 0.9)
          .call(() => void (el.dataset.in = ""), [], 1.05)
          .from($("seal"), { opacity: 0, scale: 1.7, rotate: -20 * start, duration: 0.75, ease: EASE.stamp, clearProps: "opacity,transform" }, 1.0)
          .from($("petals"), { opacity: 0, duration: 1.8 }, 0.6);

        const begin = contextSafe(() => {
          ScrollTrigger.create({ trigger: el, start: "top 85%", once: true, onEnter: () => tl.play() });
        });
        cleanups.push(introShowing() ? afterIntro(begin) : (begin(), () => {}));
      }

      // Scrolling away: the gate sinks slower than the page, the gold orbit turns, the silk lifts.
      gsap.to($("photo-wrap"), {
        y: mobile ? 24 : 70,
        ease: EASE.scrub,
        scrollTrigger: { trigger: el, start: "top top", end: "bottom top", scrub: true },
      });
      gsap.to($("orbit"), {
        rotate: 40 * -start,
        ease: EASE.scrub,
        scrollTrigger: { trigger: el, start: "top top", end: "bottom top", scrub: 0.8 },
      });

      // Desktop mouse: layers drift by depth, the main button leans toward the pointer.
      if (window.matchMedia(MQ.pointer).matches) {
        const layers = Array.from(el.querySelectorAll<HTMLElement>("[data-depth]")).map((layer) => ({
          k: Number(layer.dataset.depth) || 0,
          x: gsap.quickTo(layer, "x", { duration: 0.9, ease: "power3.out" }),
          y: gsap.quickTo(layer, "y", { duration: 0.9, ease: "power3.out" }),
        }));
        const onMove = (e: PointerEvent) => {
          const r = el.getBoundingClientRect();
          const nx = (e.clientX - r.left) / r.width - 0.5;
          const ny = (e.clientY - r.top) / r.height - 0.5;
          layers.forEach((l) => {
            l.x(nx * l.k * 26);
            l.y(ny * l.k * 20);
          });
        };
        const onLeave = () => layers.forEach((l) => (l.x(0), l.y(0)));
        el.addEventListener("pointermove", onMove);
        el.addEventListener("pointerleave", onLeave);
        cleanups.push(() => {
          el.removeEventListener("pointermove", onMove);
          el.removeEventListener("pointerleave", onLeave);
        });

        el.querySelectorAll<HTMLElement>("[data-magnetic]").forEach((btn) => {
          const mx = gsap.quickTo(btn, "x", { duration: 0.5, ease: "power3.out" });
          const my = gsap.quickTo(btn, "y", { duration: 0.5, ease: "power3.out" });
          const move = (e: PointerEvent) => {
            const r = btn.getBoundingClientRect();
            mx((e.clientX - (r.left + r.width / 2)) * 0.22);
            my((e.clientY - (r.top + r.height / 2)) * 0.3);
          };
          const reset = () => (mx(0), my(0));
          btn.addEventListener("pointermove", move);
          btn.addEventListener("pointerleave", reset);
          cleanups.push(() => {
            btn.removeEventListener("pointermove", move);
            btn.removeEventListener("pointerleave", reset);
          });
        });
      }

      return () => {
        cleanups.forEach((c) => c());
        delete el.dataset.armed;
        delete el.dataset.in;
      };
    },
    { scope: root },
  );

  return (
    <section ref={root} className={className}>
      {children}
    </section>
  );
}
