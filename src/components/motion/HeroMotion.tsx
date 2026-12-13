"use client";

import { useRef } from "react";
import { gsap, MQ, ScrollTrigger, useGSAP } from "./gsap";
import { afterIntro, introShowing } from "./intro";
import { isFirstPage } from "./session";
import { DUR, EASE, STAGGER } from "./tokens";

/*
 * The home hero's entrance and ambient motion. The hero markup marks its parts with data-h:
 *   badge, line (each headline line), lead, cta, stat, count (number that counts up),
 *   photo (round photo window), photo-img, ring (SVG shapes with pathLength=1), orbit, seal, card, petals.
 * data-depth="0.6" layers follow the mouse on desktop (bigger number = closer to the viewer);
 * data-magnetic buttons lean toward the pointer.
 *
 * Sequence (seconds, overlapping): the gold window draws as the photo opens from its centre (0.15),
 * the badge and headline are unveiled in reading direction (0.05), the copy rises (0.45), buttons (0.7),
 * the logo seal is pressed on (1.0), the best-seller card slides in (1.05), numbers count up (1.0).
 * Then the page settles into slow ambient movement.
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
        const tl = gsap.timeline({ paused: true });
        // The painted backdrop settles from a slight zoom (no fade: it is the largest paint).
        tl.from($("backdrop"), { scale: 1.07, duration: 2.2, ease: EASE.out, clearProps: "transform" }, 0)
          .from($("badge"), { opacity: 0, y: 12, duration: DUR.component, clearProps: "opacity,transform" }, 0.05)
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
          .fromTo($("ring"), { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 1.7, ease: EASE.inOut, stagger: 0.2 }, 0.2)
          .from($("orbit"), { opacity: 0, scale: 0.9, duration: 1.4, clearProps: "opacity,transform" }, 0.55)
          .from($("cta"), { opacity: 0, y: 16, duration: DUR.editorial, stagger: STAGGER.loose, clearProps: "opacity,transform" }, 0.7)
          .from($("seal"), { opacity: 0, scale: 1.7, rotate: -20 * start, duration: 0.75, ease: EASE.stamp, clearProps: "opacity,transform" }, 1.0)
          .from($("card"), { opacity: 0, x: 36 * start, duration: 0.85, clearProps: "opacity,transform" }, 1.05)
          .from($("stat"), { opacity: 0, y: 12, duration: DUR.component, stagger: STAGGER.base, clearProps: "opacity,transform" }, 0.95)
          .from($("petals"), { opacity: 0, duration: 1.6 }, 1.1);
        $("count").forEach((n) => {
          const to = Number(n.dataset.value);
          if (!Number.isFinite(to)) return;
          const counter = { v: 0 };
          n.textContent = "0";
          tl.to(counter, { v: to, duration: 1.3, ease: "power2.out", onUpdate: () => void (n.textContent = String(Math.round(counter.v))) }, 1.0);
        });
        tl.eventCallback("onComplete", contextSafe(() => float()));

        const begin = contextSafe(() => {
          ScrollTrigger.create({ trigger: el, start: "top 85%", once: true, onEnter: () => tl.play() });
        });
        cleanups.push(introShowing() ? afterIntro(begin) : (begin(), () => {}));
      } else {
        float();
      }

      // Ambient: the best-seller card hovers gently, like paper lifted by air.
      function float() {
        gsap.to($("card"), { y: -7, duration: 3.2, ease: EASE.ambient, yoyo: true, repeat: -1 });
      }

      // Scrolling away: the backdrop drifts down slower than the page (its top edge stays off screen).
      gsap.to($("backdrop"), {
        yPercent: mobile ? 6 : 10,
        ease: EASE.scrub,
        scrollTrigger: { trigger: el, start: "top top", end: "bottom top", scrub: true },
      });

      // Scrolling away: the photo window sinks slightly slower than the page, the gold orbit turns.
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

      return () => cleanups.forEach((c) => c());
    },
    { scope: root },
  );

  return (
    <section ref={root} className={className}>
      {children}
    </section>
  );
}
