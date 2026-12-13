"use client";

import { usePathname } from "next/navigation";
import { gsap, MQ, ScrollTrigger, useGSAP } from "./gsap";
import { afterIntro, introShowing } from "./intro";
import { isFirstPage, markFirstPageDone } from "./session";
import { DUR, EASE, STAGGER } from "./tokens";

/*
 * Scroll choreography for the public pages. Server components only mark elements with data
 * attributes; this one client component turns them into motion, so pages stay server-rendered.
 *
 *   data-reveal="heading"  section heading: [data-r=rule] gold line draws, [data-r=eyebrow] slides in,
 *                          [data-r=title] is unveiled in reading direction, [data-r=emoji] is stamped on.
 *   data-reveal="cards"    each [data-r=item]: [data-r=media] curtain rises while its image settles, then [data-r=text].
 *   data-reveal="circles"  each [data-r=item]: [data-r=ring] gold circle draws, [data-r=disc] opens from the centre.
 *   data-reveal="stagger"  each [data-r=item] glides in from the inline start (right in Arabic, left in Chinese).
 *   data-reveal="stamps"   each [data-r=item]: [data-r=seal] is pressed like an ink seal, [data-r=text] follows.
 *   data-reveal="arches"   each [data-r=item] (arched photos) opens from the bottom, image settling inside.
 *   data-reveal="mask"     the element opens from the bottom, its image settling inside.
 *   data-reveal="fade"     plain rise and fade, for supporting text.
 *   data-draw              an <svg> whose [pathLength="1"] shapes draw in (data-draw="scrub": tied to scroll).
 *   data-parallax="8"      drifts ±8% of its own height across its section (halved on phones).
 *   data-spin="24"         turns up to 24° while its section scrolls past.
 *   data-site-header       gets data-scrolled once the page leaves the top.
 *
 * Without JavaScript, or with reduced motion, every element simply stays in place.
 */

// Lookups return arrays (possibly empty) so a missing optional part is simply skipped.
const qa = (root: Element, r: string) => Array.from(root.querySelectorAll<HTMLElement>(`[data-r="${r}"]`));
const q = (root: Element, r: string) => qa(root, r).slice(0, 1);
const imgIn = (els: Element[]) => els.flatMap((el) => Array.from(el.querySelectorAll("img")).slice(0, 1));

type Dir = { rtl: boolean; start: number; mobile: boolean };

/** Clip that hides a line of text, ready to unveil it in reading direction. Extra room above and
 *  below keeps Arabic marks and Chinese strokes whole. */
const lineHidden = (d: Dir) => (d.rtl ? "inset(-25% -4% -25% 104%)" : "inset(-25% 104% -25% -4%)");
const lineShown = "inset(-25% -4% -25% -4%)";
const curtainHidden = "inset(100% 0% 0% 0%)";
const curtainShown = "inset(0% 0% 0% 0%)";

// Group reveals: every item gets its hidden state up front, then plays when it scrolls in.
type Group = { set: (item: HTMLElement, d: Dir) => void; play: (item: HTMLElement, delay: number, d: Dir) => void; gap: number };

const groups: Record<string, Group> = {
  cards: {
    gap: STAGGER.loose,
    set(item) {
      const media = q(item, "media");
      gsap.set(media, { clipPath: curtainHidden });
      gsap.set(imgIn(media), { scale: 1.22 });
      gsap.set(q(item, "text"), { opacity: 0, y: 14 });
    },
    play(item, delay) {
      const media = q(item, "media");
      gsap.to(media, { clipPath: curtainShown, duration: DUR.cinematic, ease: EASE.inOut, delay, clearProps: "clipPath" });
      gsap.to(imgIn(media), { scale: 1, duration: 1.3, delay, clearProps: "transform" });
      gsap.to(q(item, "text"), { opacity: 1, y: 0, duration: DUR.component, delay: delay + 0.28, clearProps: "opacity,transform" });
    },
  },
  circles: {
    gap: STAGGER.base,
    set(item) {
      gsap.set(qa(item, "ring"), { strokeDashoffset: 1 });
      const disc = q(item, "disc");
      gsap.set(disc, { clipPath: "circle(0% at 50% 50%)" });
      gsap.set(imgIn(disc), { scale: 1.35 });
      gsap.set(q(item, "text"), { opacity: 0, y: 10 });
    },
    play(item, delay) {
      const disc = q(item, "disc");
      gsap.to(qa(item, "ring"), { strokeDashoffset: 0, duration: 1.1, ease: EASE.inOut, delay });
      gsap.to(disc, { clipPath: "circle(71% at 50% 50%)", duration: DUR.cinematic, delay: delay + 0.12, clearProps: "clipPath" });
      gsap.to(imgIn(disc), { scale: 1, duration: 1.25, delay: delay + 0.12, clearProps: "transform" });
      gsap.to(q(item, "text"), { opacity: 1, y: 0, duration: DUR.component, delay: delay + 0.35, clearProps: "opacity,transform" });
    },
  },
  stagger: {
    gap: STAGGER.base,
    set(item, d) {
      gsap.set(item, { opacity: 0, x: 28 * d.start });
    },
    play(item, delay) {
      gsap.to(item, { opacity: 1, x: 0, duration: DUR.editorial, delay, clearProps: "opacity,transform" });
    },
  },
  stamps: {
    gap: STAGGER.loose,
    set(item, d) {
      gsap.set(q(item, "seal"), { opacity: 0, scale: 1.5, rotate: -14 * d.start });
      gsap.set(q(item, "text"), { opacity: 0, x: 12 * d.start });
    },
    play(item, delay) {
      gsap.to(q(item, "seal"), { opacity: 1, scale: 1, rotate: 0, duration: 0.6, ease: EASE.stamp, delay, clearProps: "opacity,transform" });
      gsap.to(q(item, "text"), { opacity: 1, x: 0, duration: DUR.component, delay: delay + 0.12, clearProps: "opacity,transform" });
    },
  },
  arches: {
    gap: 0.16,
    set(item) {
      gsap.set(item, { clipPath: curtainHidden });
      gsap.set(imgIn([item]), { scale: 1.3 });
    },
    play(item, delay) {
      gsap.to(item, { clipPath: curtainShown, duration: 1.15, ease: EASE.inOut, delay, clearProps: "clipPath" });
      gsap.to(imgIn([item]), { scale: 1, duration: 1.6, delay, clearProps: "transform" });
    },
  },
};

// Single-element reveals: a paused timeline that plays when the element scrolls in.
function single(el: HTMLElement, kind: string, d: Dir): gsap.core.Timeline | null {
  const tl = gsap.timeline({ paused: true });
  switch (kind) {
    case "heading": {
      const rule = q(el, "rule");
      if (rule.length) tl.from(rule, { scaleX: 0, transformOrigin: d.rtl ? "100% 50%" : "0% 50%", duration: DUR.editorial }, 0);
      tl.from(q(el, "eyebrow"), { opacity: 0, x: 18 * d.start, duration: DUR.component }, 0.06);
      tl.fromTo(
        q(el, "title"),
        { clipPath: lineHidden(d), y: 8 },
        { clipPath: lineShown, y: 0, duration: DUR.cinematic, clearProps: "clipPath,transform" },
        0.1,
      );
      const emoji = q(el, "emoji");
      if (emoji.length) tl.from(emoji, { opacity: 0, scale: 0.5, rotate: -20 * d.start, duration: 0.7, ease: EASE.stamp, clearProps: "opacity,transform" }, 0.38);
      return tl;
    }
    case "mask":
      tl.fromTo(el, { clipPath: curtainHidden }, { clipPath: curtainShown, duration: 1.1, ease: EASE.inOut, clearProps: "clipPath" }, 0);
      if (imgIn([el]).length) tl.from(imgIn([el]), { scale: 1.2, duration: 1.5, clearProps: "transform" }, 0);
      return tl;
    case "fade":
      tl.from(el, { opacity: 0, y: 18, duration: DUR.editorial, clearProps: "opacity,transform" });
      return tl;
  }
  tl.kill();
  return null;
}

function setup(root: HTMLElement, d: Dir, includeInView: boolean) {
  // On the first page load, whatever is already on screen was painted before this ran: leave it be.
  const fold = window.innerHeight;
  const below = (el: Element) => includeInView || el.getBoundingClientRect().top > fold;

  root.querySelectorAll<HTMLElement>("[data-reveal]").forEach((el) => {
    const kind = el.dataset.reveal ?? "";
    const group = groups[kind];
    if (group) {
      const items = qa(el, "item").filter(below);
      if (!items.length) return;
      items.forEach((it) => group.set(it, d));
      ScrollTrigger.batch(items, {
        start: "top 90%",
        once: true,
        onEnter: (batch) => batch.forEach((it, i) => group.play(it as HTMLElement, i * group.gap, d)),
      });
      return;
    }
    if (!below(el)) return;
    const tl = single(el, kind, d);
    if (tl) ScrollTrigger.create({ trigger: el, start: "top 86%", once: true, onEnter: () => tl.play() });
  });

  root.querySelectorAll<SVGSVGElement>("svg[data-draw]").forEach((svg) => {
    const shapes = svg.querySelectorAll('[pathLength="1"]');
    if (svg.dataset.draw === "scrub") {
      gsap.fromTo(
        shapes,
        { strokeDashoffset: 1 },
        { strokeDashoffset: 0, ease: EASE.scrub, scrollTrigger: { trigger: svg, start: "top 85%", end: "bottom 45%", scrub: 0.6 } },
      );
    } else if (below(svg)) {
      gsap.set(shapes, { strokeDashoffset: 1 });
      ScrollTrigger.create({
        trigger: svg,
        start: "top 88%",
        once: true,
        onEnter: () => gsap.to(shapes, { strokeDashoffset: 0, duration: 1.4, ease: EASE.inOut, stagger: 0.15 }),
      });
    }
  });

  root.querySelectorAll<HTMLElement>("[data-parallax]").forEach((el) => {
    const amount = Number(el.dataset.parallax) * (d.mobile ? 0.5 : 1);
    gsap.fromTo(
      el,
      { yPercent: -amount },
      {
        yPercent: amount,
        ease: EASE.scrub,
        scrollTrigger: { trigger: el.closest("section") ?? el, start: "top bottom", end: "bottom top", scrub: true },
      },
    );
  });

  root.querySelectorAll<HTMLElement>("[data-spin]").forEach((el) => {
    gsap.to(el, {
      rotate: Number(el.dataset.spin) * d.start * -1,
      ease: EASE.scrub,
      scrollTrigger: { trigger: el.closest("section") ?? el, start: "top bottom", end: "bottom top", scrub: 0.8 },
    });
  });
}

const HOOKS = "[data-reveal], [data-draw], [data-parallax], [data-spin]";
const hydrated = (el: Element) => Object.keys(el).some((k) => k.startsWith("__reactFiber$"));

/**
 * Runs `cb` once React has hydrated every element the motion engine touches (React tags each DOM
 * node it adopts) and the main thread is idle again, since React may still be finishing (or redoing)
 * that work. This way no style is written onto server HTML React has yet to compare. Streamed parts
 * of a page can hydrate after the load event, so waiting for that alone is not enough. Gives up
 * waiting after 8s and runs anyway. Returns a cancel function.
 */
function whenHydrated(cb: () => void) {
  const until = performance.now() + 8000;
  let frame = 0;
  let idle = 0;
  const onIdle = (fn: () => void) =>
    typeof requestIdleCallback === "function" ? requestIdleCallback(fn, { timeout: 1500 }) : window.setTimeout(fn, 200);
  const check = () => {
    const ready = Array.from(document.querySelectorAll(HOOKS)).every(hydrated);
    if (ready || performance.now() > until) idle = onIdle(cb);
    else frame = requestAnimationFrame(check);
  };
  frame = requestAnimationFrame(check);
  return () => {
    cancelAnimationFrame(frame);
    if (typeof cancelIdleCallback === "function") cancelIdleCallback(idle);
    clearTimeout(idle);
  };
}

export default function SiteMotion() {
  const pathname = usePathname();

  useGSAP(
    (_context, contextSafe) => {
      // Marked done only when the setup really runs: an effect that is cleaned up before then
      // (React's development double run, or leaving the page early) leaves it for the next one.
      const firstLoad = isFirstPage();
      if (!window.matchMedia(MQ.motion).matches || !contextSafe) return;

      const rtl = document.documentElement.dir === "rtl";
      const d: Dir = { rtl, start: rtl ? 1 : -1, mobile: window.matchMedia("(max-width: 1023.98px)").matches };

      const header = document.querySelector<HTMLElement>("[data-site-header]");
      if (header) {
        ScrollTrigger.create({
          start: 12,
          end: "max",
          onToggle: (self) => header.toggleAttribute("data-scrolled", self.isActive),
        });
      }

      // Home page: the intro covers everything, so every entrance waits for it and then plays,
      // including those already in view. contextSafe keeps the late-created animations in this
      // hook's context, so they are cleaned up on navigation like the rest.
      const intro = introShowing();
      const run = contextSafe(() => {
        markFirstPageDone();
        setup(document.body, d, intro || !firstLoad);
      });
      if (intro) return afterIntro(run);
      if (!firstLoad) {
        // Client navigation: the new page is already React's, so hide its entrances before paint.
        run();
        return;
      }
      // First page from the server: parts of it may still be hydrating, and styles written onto
      // them now would not match the server HTML.
      return whenHydrated(run);
    },
    { dependencies: [pathname], revertOnUpdate: true },
  );

  return null;
}
