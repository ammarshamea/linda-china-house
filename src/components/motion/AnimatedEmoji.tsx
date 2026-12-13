"use client";

import { useEffect, useRef } from "react";
import type { AnimationItem } from "lottie-web";
import { basePath } from "@/i18n/config";
import { emojiSrc, type EmojiName } from "./emoji";

/**
 * How the animation plays.
 * - loop: plays continuously while on screen, pauses off screen (use for one or two signature icons).
 * - once: plays once when it comes into view; hovering, focusing or tapping its link/button replays it.
 * - hover: shows the still image until the user hovers, focuses or taps its link/button, then plays once.
 * - view: plays once every time it comes into view (made for the moving announcement ticker).
 */
export type EmojiPlay = "loop" | "once" | "hover" | "view";

type Props = {
  name: EmojiName;
  /** Square size in px. Leave out to size it with `className` (e.g. "size-7 md:size-10"). */
  size?: number;
  className?: string;
  /** Spoken name. Leave out when nearby text already says the same thing (the emoji is then hidden from screen readers). */
  label?: string;
  play?: EmojiPlay;
  /** Playback rate, 1 = original. */
  speed?: number;
  /** Seconds to wait after coming into view before a `once` animation starts (to land with its heading). */
  delay?: number;
};

// The player (~45 kB gzipped) and each animation file load once, on first need, and are shared.
type Player = typeof import("lottie-web").default;
let player: Promise<Player> | null = null;
const loadPlayer = () => (player ??= import("lottie-web/build/player/esm/lottie_light.min.js").then((m) => m.default));

const files = new Map<string, Promise<string>>();
function loadFile(url: string) {
  let text = files.get(url);
  if (!text) {
    text = fetch(url).then((r) => {
      if (!r.ok) throw new Error(`${r.status} ${url}`);
      return r.text();
    });
    text.catch(() => files.delete(url)); // a failed download may be retried by the next instance
    files.set(url, text);
  }
  return text;
}

/**
 * Google Noto animated emoji. The still image renders on the server (no layout shift, works without
 * JavaScript); the animation replaces it once loaded and visible. Reduced motion keeps the still image.
 */
export default function AnimatedEmoji({ name, size, className = "", label, play = "once", speed = 1, delay = 0.2 }: Props) {
  const rootRef = useRef<HTMLSpanElement>(null);
  const stageRef = useRef<HTMLSpanElement>(null);
  const src = emojiSrc(name);

  useEffect(() => {
    const root = rootRef.current;
    const stage = stageRef.current;
    if (!root || !stage || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let anim: AnimationItem | null = null;
    let disposed = false;
    let inView = false;
    let startedOnce = false;
    let timer = 0;
    const host = root.closest<HTMLElement>("a, button, [data-emoji-host]") ?? root;

    const reveal = () => root.setAttribute("data-live", "");
    const replay = () => {
      if (!anim) return;
      reveal();
      anim.goToAndPlay(0, true);
    };
    const sync = (entered = false) => {
      if (!anim) return;
      if (play === "loop") {
        if (inView) {
          reveal();
          anim.play();
        } else anim.pause();
      } else if (play === "once" && inView && !startedOnce) {
        startedOnce = true;
        timer = window.setTimeout(replay, delay * 1000);
      } else if (play === "view" && inView && (entered || !startedOnce)) {
        // Plays again each time it comes back into view (e.g. every pass of a moving ticker).
        startedOnce = true;
        window.clearTimeout(timer);
        timer = window.setTimeout(replay, delay * 1000);
      }
    };
    // Replays on intent; a finished one-shot animation is paused on its last frame.
    const onIntent = () => {
      if (play !== "loop" && anim && anim.isPaused) replay();
    };

    const load = async () => {
      try {
        const [lottie, json] = await Promise.all([loadPlayer(), loadFile(basePath + src.lottie)]);
        if (disposed) return;
        anim = lottie.loadAnimation({
          container: stage,
          renderer: "svg",
          loop: play === "loop",
          autoplay: false,
          animationData: JSON.parse(json), // a fresh copy each time: the player mutates its data
          rendererSettings: { preserveAspectRatio: "xMidYMid meet", progressiveLoad: true },
        });
        anim.setSpeed(speed);
        anim.addEventListener("DOMLoaded", () => sync());
        // Noto animations are built to loop, so their last frame is not always a resting pose
        // (the glowing star ends almost empty). A finished one-shot fades back to the still image.
        anim.addEventListener("complete", () => root.removeAttribute("data-live"));
      } catch {
        // Network or parse error: the still image simply stays.
      }
    };

    // Load a little before it scrolls into view; play only while really visible.
    const near = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          near.disconnect();
          void load();
        }
      },
      { rootMargin: "240px 0px" },
    );
    const seen = new IntersectionObserver(
      (entries) => {
        const was = inView;
        inView = entries[entries.length - 1].isIntersecting;
        sync(inView && !was);
      },
      { threshold: 0.5 },
    );
    near.observe(root);
    seen.observe(root);
    host.addEventListener("pointerenter", onIntent);
    host.addEventListener("focusin", onIntent);
    host.addEventListener("pointerdown", onIntent);

    return () => {
      disposed = true;
      window.clearTimeout(timer);
      near.disconnect();
      seen.disconnect();
      host.removeEventListener("pointerenter", onIntent);
      host.removeEventListener("focusin", onIntent);
      host.removeEventListener("pointerdown", onIntent);
      anim?.destroy();
      root.removeAttribute("data-live");
    };
  }, [name, play, speed, delay, src.lottie]);

  return (
    <span
      ref={rootRef}
      role={label ? "img" : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      className={`lch-emoji relative inline-block flex-none align-middle ${className}`}
      style={size ? { width: size, height: size } : undefined}
    >
      {/* eslint-disable-next-line @next/next/no-img-element -- tiny local SVG, nothing for next/image to optimise */}
      <img src={basePath + src.still} alt="" width={size ?? 48} height={size ?? 48} decoding="async" loading="lazy" draggable={false} className="absolute inset-0 size-full" />
      <span ref={stageRef} className="absolute inset-0" />
    </span>
  );
}
