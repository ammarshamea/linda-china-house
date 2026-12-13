"use client";

import { useEffect, useRef } from "react";
import type { AnimationItem } from "lottie-web";
import { basePath } from "@/i18n/config";
import { emojiSrc, type EmojiName } from "./emoji";

type Props = {
  name: EmojiName;
  /** Square size in px. Leave out to size it with `className` (e.g. "size-7 md:size-10"). */
  size?: number;
  className?: string;
  /** Spoken name. Leave out when nearby text already says the same thing (the emoji is then hidden from screen readers). */
  label?: string;
  /** Playback rate, 1 = original. */
  speed?: number;
  /** Seconds to wait after first coming into view before the loop starts (to land with its heading, or to stagger a row). */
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
 * JavaScript); the animation replaces it once loaded and then loops continuously while on screen
 * (paused off screen to save work). Reduced motion keeps the still image.
 */
export default function AnimatedEmoji({ name, size, className = "", label, speed = 1, delay = 0.2 }: Props) {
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
    let started = false;
    let timer = 0;

    const sync = () => {
      if (!anim) return;
      if (!inView) {
        window.clearTimeout(timer);
        anim.pause();
      } else if (started) {
        anim.play();
      } else {
        // First time on screen: wait the start delay, then show the animation and loop for good.
        window.clearTimeout(timer);
        timer = window.setTimeout(() => {
          if (!anim || !inView) return;
          started = true;
          root.setAttribute("data-live", "");
          anim.play();
        }, delay * 1000);
      }
    };

    const load = async () => {
      try {
        const [lottie, json] = await Promise.all([loadPlayer(), loadFile(basePath + src.lottie)]);
        if (disposed) return;
        anim = lottie.loadAnimation({
          container: stage,
          renderer: "svg",
          loop: true,
          autoplay: false,
          animationData: JSON.parse(json), // a fresh copy each time: the player mutates its data
          rendererSettings: { preserveAspectRatio: "xMidYMid meet", progressiveLoad: true },
        });
        anim.setSpeed(speed);
        anim.addEventListener("DOMLoaded", sync);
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
        inView = entries[entries.length - 1].isIntersecting;
        sync();
      },
      { threshold: 0.5 },
    );
    near.observe(root);
    seen.observe(root);

    return () => {
      disposed = true;
      window.clearTimeout(timer);
      near.disconnect();
      seen.disconnect();
      anim?.destroy();
      root.removeAttribute("data-live");
    };
  }, [name, speed, delay, src.lottie]);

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
