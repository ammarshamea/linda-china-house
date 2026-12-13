"use client";

import "./intro.css";
import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { useCatalog, useTheme } from "@/i18n/client";
import { home } from "@/i18n/messages/home";
import type { ThemeId } from "@/themes/types";
import { FirecrackerNight, MoonGate, Starlight, type SceneText } from "./scenes";

/**
 * The cinematic opening of the home page. Each theme from the dashboard has its own film:
 *   normal     Moon Gate: an ink drop, a brushed moon gate, the logo, a red seal; exit through the gate.
 *   christmas  Starlight: a shooting star lights a tree of lights, the logo bauble swings in; exit flies through it.
 *   cny        Firecracker Night: fireworks, a paper-cut medallion unfolds; exit tears the red paper into strips.
 *
 * It is server-rendered and driven by CSS keyframes, so it plays from the first paint, before
 * hydration. It cannot be skipped (owner's decision). The page is scroll-locked by CSS
 * (`html:has(.lci-overlay)`) for as long as the overlay exists. Under reduced motion each film
 * shows its finished frame for a moment, then fades.
 */

/** When the exit begins and how long it runs, in seconds. Read by intro.css through CSS variables. */
export const INTRO_TIMING: Record<ThemeId, { exit: number; out: number }> = {
  normal: { exit: 4.3, out: 1.05 },
  christmas: { exit: 4.55, out: 0.95 },
  cny: { exit: 4.45, out: 1.1 },
};

const SCENES: Record<ThemeId, (props: { text: SceneText }) => ReactNode> = {
  normal: MoonGate,
  christmas: Starlight,
  cny: FirecrackerNight,
};

// Set once the intro has played, so returning to the home page inside the site does not replay it.
let played = false;

function useSceneText(): SceneText {
  const { lang, site } = useCatalog();
  const t = home[lang].intro;
  return { lang, name: site.name, localName: site.localName, welcome: t.welcome, tagline: t.tagline };
}

function Film({ theme, preview, onEnd }: { theme: ThemeId; preview?: boolean; onEnd: () => void }) {
  const ref = useRef<HTMLDivElement>(null);
  const text = useSceneText();
  const Scene = SCENES[theme];
  const { exit, out } = INTRO_TIMING[theme];
  const onEndRef = useRef(onEnd);
  useEffect(() => {
    onEndRef.current = onEnd;
  });

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    // End exactly when the CSS exit finishes, however late this script arrived.
    const anim = el.getAnimations().find((a) => (a as CSSAnimation).animationName === "lciOut");
    let live = true;
    const end = () => {
      if (!live) return;
      live = false;
      onEndRef.current();
    };
    anim?.finished.then(end, () => {});
    const fallback = window.setTimeout(end, (exit + out) * 1000 + 600);
    return () => {
      live = false;
      window.clearTimeout(fallback);
    };
  }, [exit, out]);

  return (
    <div
      ref={ref}
      aria-hidden="true"
      data-intro={theme}
      className={`lci-root ${preview ? "lci-preview" : "lci-overlay"}`}
      style={{ "--lci-exit": `${exit}s`, "--lci-out": `${out}s` } as CSSProperties}
    >
      <div className="lci-film">
        <Scene text={text} />
      </div>
    </div>
  );
}

/** The home page intro for the active theme. */
export default function Intro() {
  const theme = useTheme();
  const [show, setShow] = useState(() => !played);

  useEffect(() => {
    if (show) played = true;
  }, [show]);

  if (!show) return null;
  return <Film theme={theme} onEnd={() => setShow(false)} />;
}

/**
 * Plays a theme's intro inside its positioned parent (dashboard preview). Change `run` to replay.
 * It does not lock the page and does not hold back the home page entrances.
 */
export function IntroPreview({ theme, run, onEnd }: { theme: ThemeId; run: number; onEnd?: () => void }) {
  const [ended, setEnded] = useState<number | null>(null);
  if (ended === run) return null;
  return (
    <Film
      key={`${theme}-${run}`}
      theme={theme}
      preview
      onEnd={() => {
        setEnded(run);
        onEnd?.();
      }}
    />
  );
}
