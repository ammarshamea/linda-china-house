"use client";

import { useEffect, useRef, useSyncExternalStore } from "react";
import { useCatalog } from "@/i18n/client";
import { home } from "@/i18n/messages/home";
import { Accent } from "./Accent";
import { introPaths } from "./introPaths";

// Full-screen logo splash shown once per browser session on the home page.
// The overlay is server-rendered so first-time visitors see it from the first paint;
// a tiny inline script hides it before paint for returning visitors and for
// reduced-motion users, and the client store below then unmounts it.

const KEY = "lch-intro-seen";
const ID = "lch-intro";
const HOLD_MS = 5500; // all design animations finish at 5.1s
const FADE_MS = 600;
const QUICK_FADE_MS = 450;

type Status = "ssr" | "play" | "leaving" | "done";

let status: Status | null = null;
const listeners = new Set<() => void>();

function shouldSkip() {
  try {
    if (sessionStorage.getItem(KEY)) return true;
  } catch {
    // storage unavailable: still respect reduced motion below
  }
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function getSnapshot(): Status {
  if (status === null) status = shouldSkip() ? "done" : "play";
  return status;
}

const getServerSnapshot = (): Status => "ssr";

function subscribe(cb: () => void) {
  listeners.add(cb);
  return () => {
    listeners.delete(cb);
  };
}

function setStatus(next: Status) {
  if (status === next || status === "done") return;
  status = next;
  listeners.forEach((l) => l());
}

// Runs during HTML parsing, right after the overlay, so returning visitors never see it.
const preScript = `try{if(sessionStorage.getItem("${KEY}")||matchMedia("(prefers-reduced-motion: reduce)").matches){document.getElementById("${ID}").style.display="none"}}catch(e){}`;

const css = `
.lci-overlay{position:fixed;inset:0;z-index:100;overflow:hidden;background:var(--color-porcelain);color:var(--color-ink);cursor:pointer;animation:lciOut ${FADE_MS}ms ease ${HOLD_MS}ms forwards}
.lci-overlay.lci-leaving{animation:lciOutNow ${QUICK_FADE_MS}ms ease forwards}
.lci-stage{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:28px;padding:24px;box-sizing:border-box}
.lci-markbox{position:relative;width:min(400px,46vh,72vw);aspect-ratio:1/1}
.lci-lg path{fill:#C8070A;fill-opacity:0;stroke:#C8070A;stroke-width:3;stroke-linejoin:round;stroke-dasharray:1;stroke-dashoffset:1;animation:lciDraw 1.15s cubic-bezier(.65,0,.25,1) forwards,lciFill .9s ease forwards}
.lci-ring{fill:none;stroke:#B8862F;stroke-dasharray:1;stroke-dashoffset:1;animation:lciDraw 1.8s cubic-bezier(.65,0,.25,1) 1s forwards}
.lci-mark{animation:lciStamp .7s cubic-bezier(.3,1.5,.5,1) 3s both}
.lci-burst{animation:lciBurst 1.1s cubic-bezier(.2,.7,.3,1) 3.05s both}
.lci-doorL{animation:lciDoorL 1.1s cubic-bezier(.75,0,.2,1) .35s forwards}
.lci-doorR{animation:lciDoorR 1.1s cubic-bezier(.75,0,.2,1) .35s forwards}
.lci-word{animation:lciWord 1.1s cubic-bezier(.2,.7,.2,1) 3.3s both}
.lci-up1{animation:lciUp .8s ease 3.9s both}
.lci-rule{animation:lciRule .9s cubic-bezier(.2,.7,.2,1) 4.2s both}
@keyframes lciDraw{to{stroke-dashoffset:0}}
@keyframes lciFill{to{fill-opacity:1;stroke-opacity:0}}
@keyframes lciStamp{0%{transform:scale(1)}35%{transform:scale(.93)}100%{transform:scale(1)}}
@keyframes lciBurst{0%{transform:scale(.7);opacity:.45}100%{transform:scale(1.6);opacity:0}}
@keyframes lciDoorL{to{transform:translateX(-101%)}}
@keyframes lciDoorR{to{transform:translateX(101%)}}
@keyframes lciWord{0%{clip-path:inset(0 100% 0 0);letter-spacing:.35em;opacity:0}100%{clip-path:inset(0 0 0 0);letter-spacing:.06em;opacity:1}}
@keyframes lciUp{0%{transform:translateY(14px);opacity:0}100%{transform:none;opacity:1}}
@keyframes lciRule{0%{transform:scaleX(0)}100%{transform:scaleX(1)}}
@keyframes lciOut{to{opacity:0;visibility:hidden}}
@keyframes lciOutNow{to{opacity:0;visibility:hidden}}
@media (prefers-reduced-motion: reduce){.lci-overlay{display:none}}
`;

export default function Intro() {
  const current = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  const { lang, site } = useCatalog();
  const t = home[lang].intro;
  const overlayRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (current !== "play" && current !== "leaving") return;

    try {
      sessionStorage.setItem(KEY, "1");
    } catch {
      // ignore: the intro may replay next visit, which is harmless
    }

    const root = document.documentElement;
    const prevOverflow = root.style.overflow;
    root.style.overflow = "hidden";

    const timer = window.setTimeout(
      () => setStatus("done"),
      current === "play" ? HOLD_MS + FADE_MS : QUICK_FADE_MS,
    );

    const dismiss = () => setStatus("leaving");
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape" || e.key === "Enter" || e.key === " " || e.key === "Tab") {
        if (e.key !== "Tab") e.preventDefault();
        dismiss();
      }
    };
    const el = overlayRef.current;
    if (current === "play") {
      el?.addEventListener("pointerdown", dismiss);
      window.addEventListener("keydown", onKey);
    }

    return () => {
      window.clearTimeout(timer);
      el?.removeEventListener("pointerdown", dismiss);
      window.removeEventListener("keydown", onKey);
      root.style.overflow = prevOverflow;
    };
  }, [current]);

  if (current === "done") return null;

  return (
    <>
      <style href="lch-intro" precedence="default">
        {css}
      </style>
      <div
        id={ID}
        ref={overlayRef}
        aria-hidden="true"
        suppressHydrationWarning
        className={`lci-overlay${current === "leaving" ? " lci-leaving" : ""}`}
      >
        <div className="lci-stage">
          <div className="lci-markbox">
            <div className="lci-burst absolute inset-[6%] rounded-full bg-[#F1D9CF]" />
            <svg className="lci-mark absolute inset-0 size-full overflow-visible" viewBox="-70 -70 1140 1140">
              <circle className="lci-ring" cx="500" cy="500" r="540" pathLength={1} strokeWidth="3" />
              <circle
                className="lci-ring"
                cx="500"
                cy="500"
                r="566"
                pathLength={1}
                strokeWidth="1.5"
                style={{ opacity: 0.45, animationDelay: "1.25s" }}
              />
              <g className="lci-lg" fillRule="evenodd">
                {introPaths.map((p, i) => (
                  <path key={i} pathLength={1} style={{ animationDelay: `${p.draw}, ${p.fill}` }} d={p.d} />
                ))}
              </g>
            </svg>
          </div>

          <div className="flex flex-col items-center gap-3.5 text-center">
            <div
              dir="ltr"
              className="lci-word whitespace-nowrap font-display font-bold leading-[1.1] text-ink"
              style={{ fontSize: "clamp(34px, 4.4vw, 60px)" }}
            >
              {site.name}
            </div>
            <div className="lci-rule flex items-center gap-3.5">
              <span className="block h-[1.5px] w-24 bg-gold" />
              {/* Always "福 · accent" from left to right, as in the design. Arabic letters must stay
                  joined, so the Arabic accent gets no letter spacing. */}
              <span dir="ltr" className="text-[15px] tracking-[0.3em] text-red-deep">
                {t.blessing} ·{" "}
                <Accent lang={lang} className={lang === "zh" ? "tracking-normal" : undefined}>
                  {t.welcome}
                </Accent>
              </span>
              <span className="block h-[1.5px] w-24 bg-gold" />
            </div>
            <div className="lci-up1 font-display font-semibold text-body" style={{ fontSize: "clamp(18px, 1.8vw, 24px)" }}>
              {site.localName} · {t.tagline}
            </div>
          </div>

          <div
            dir="ltr"
            className="lci-doorL absolute inset-y-0 left-0 z-[2] flex w-1/2 items-center justify-end border-r-2 border-gold bg-red-deep"
          >
            <span className="mr-[22px] block h-[120px] w-[18px] rounded-[9px] border-2 border-gold" />
          </div>
          <div
            dir="ltr"
            className="lci-doorR absolute inset-y-0 right-0 z-[2] flex w-1/2 items-center justify-start border-l-2 border-gold bg-red-deep"
          >
            <span className="ml-[22px] block h-[120px] w-[18px] rounded-[9px] border-2 border-gold" />
          </div>
        </div>
      </div>
      {current === "ssr" && <script dangerouslySetInnerHTML={{ __html: preScript }} />}
    </>
  );
}
