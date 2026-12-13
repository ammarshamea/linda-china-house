"use client";

import Image from "next/image";
import { useEffect, useEffectEvent, useId, useRef, useState, type CSSProperties } from "react";
import { basePath } from "@/i18n/config";
import { useLang } from "@/i18n/client";
import { common } from "@/i18n/messages/common";
import { afterIntro, introShowing } from "./motion/intro";

/**
 * Lets visitors install the store as an app.
 * - A small floating app icon waits in the corner whenever the browser can install (never inside
 *   the installed app, never during the intro). Tapping it opens the invitation at any time.
 * - The invitation also opens by itself once: after 35 s on a first visit, 8 s for returning
 *   visitors. Its X shrinks it back into the floating icon, and it never opens by itself again.
 * Chrome, Edge and Android get the real install dialog. iPhone and iPad have none, so they get
 * the two Safari steps instead. Other browsers are left alone.
 */

type InstallEvent = Event & { prompt: () => Promise<void>; userChoice: Promise<{ outcome: "accepted" | "dismissed" }> };
type Saved = { closed?: boolean; installed?: boolean };
declare global {
  interface Window {
    __lchInstall?: InstallEvent;
  }
}

const KEY = "lch-install";
const VISITS = "lch-visits";

const read = (): Saved => {
  try {
    return JSON.parse(localStorage.getItem(KEY) || "{}") as Saved;
  } catch {
    return {};
  }
};
const write = (s: Saved) => {
  try {
    localStorage.setItem(KEY, JSON.stringify(s));
  } catch {}
};

function standalone() {
  return matchMedia("(display-mode: standalone)").matches || (navigator as Navigator & { standalone?: boolean }).standalone === true;
}
function isIos() {
  const ua = navigator.userAgent;
  return /iPhone|iPad|iPod/.test(ua) || (ua.includes("Macintosh") && navigator.maxTouchPoints > 1);
}

/** Counts visits (one per browser session) and returns the total. */
function countVisit() {
  try {
    let n = Number(localStorage.getItem(VISITS)) || 0;
    if (!sessionStorage.getItem(VISITS)) {
      n += 1;
      localStorage.setItem(VISITS, String(n));
      sessionStorage.setItem(VISITS, "1");
    }
    return n;
  } catch {
    return 1;
  }
}

const ShareIcon = () => (
  <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M12 15V3M8 7l4-4 4 4M6 11H5a1 1 0 0 0-1 1v8a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-8a1 1 0 0 0-1-1h-1" />
  </svg>
);
const AddIcon = () => (
  <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <rect x="3.5" y="3.5" width="17" height="17" rx="4" />
    <path d="M12 8v8M8 12h8" />
  </svg>
);

export default function InstallPrompt() {
  const lang = useLang();
  const t = common[lang].install;
  const titleId = useId();
  const [mode, setMode] = useState<"chrome" | "ios" | null>(null);
  const [view, setView] = useState<"hidden" | "fab" | "sheet">("hidden");
  const [leaving, setLeaving] = useState(false);
  const [done, setDone] = useState(false);
  const event = useRef<InstallEvent | null>(null);

  useEffect(() => {
    if (standalone() || read().installed) return;
    const visits = countVisit();
    let timer = 0;
    let offered = false;
    let cancelIntro = () => {};
    const offer = (m: "chrome" | "ios") => {
      if (offered) return;
      offered = true;
      const show = () => {
        setMode(m);
        setView("fab");
        if (read().closed) return;
        timer = window.setTimeout(() => {
          if (document.visibilityState === "visible" && !read().closed) setView((v) => (v === "fab" ? "sheet" : v));
        }, visits > 1 ? 8_000 : 35_000);
      };
      if (introShowing()) cancelIntro = afterIntro(show);
      else show();
    };

    const onPrompt = (e: Event) => {
      e.preventDefault();
      event.current = e as InstallEvent;
      offer("chrome");
    };
    const onInstalled = () => {
      write({ ...read(), installed: true });
      setView("hidden");
    };
    if (window.__lchInstall) {
      event.current = window.__lchInstall;
      offer("chrome");
    } else if (isIos()) {
      offer("ios");
    }
    addEventListener("beforeinstallprompt", onPrompt);
    addEventListener("appinstalled", onInstalled);
    return () => {
      window.clearTimeout(timer);
      cancelIntro();
      removeEventListener("beforeinstallprompt", onPrompt);
      removeEventListener("appinstalled", onInstalled);
    };
  }, []);

  /** Shrinks the invitation into the corner, where the floating icon takes over (or nothing, once installed). */
  function close(next: "fab" | "hidden") {
    if (next === "fab") write({ ...read(), closed: true });
    setLeaving(true);
    window.setTimeout(() => {
      setView(next);
      setLeaving(false);
    }, 400);
  }

  const onEscape = useEffectEvent(() => close("fab"));
  useEffect(() => {
    if (view !== "sheet") return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onEscape();
    addEventListener("keydown", onKey);
    return () => removeEventListener("keydown", onKey);
  }, [view]);

  async function install() {
    const e = event.current;
    if (!e) return close("fab");
    await e.prompt();
    const { outcome } = await e.userChoice;
    if (outcome === "accepted") {
      event.current = null;
      window.__lchInstall = undefined;
      write({ ...read(), installed: true });
      setDone(true);
      window.setTimeout(() => close("hidden"), 2400);
    } else {
      // The browser hands out a fresh offer after a refusal; until then the icon waits.
      close("fab");
    }
  }

  if (!mode || view === "hidden") return null;

  if (view === "fab") {
    return (
      <button type="button" onClick={() => setView("sheet")} aria-label={t.fab} className="lch-install-fab">
        <span className="lch-install-fab-icon">
          <Image src={`${basePath}/icons/icon-192.png`} alt="" width={96} height={96} unoptimized />
        </span>
        <span aria-hidden="true" className="lch-install-fab-badge">
          <svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
            <path d="M12 4v12M6.5 11l5.5 5.5 5.5-5.5M5 20h14" />
          </svg>
        </span>
        <span aria-hidden="true" className="lch-install-fab-label">
          {t.fab}
        </span>
      </button>
    );
  }

  return (
    <div role="dialog" aria-labelledby={titleId} className="lch-install" data-leaving={leaving || undefined}>
      <div className="lch-install-card">
        <button type="button" onClick={() => close("fab")} aria-label={t.close} className="lch-install-x">
          <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
            <path d="M6 6l12 12M18 6L6 18" />
          </svg>
        </button>

        {/* A home screen: the store's icon drops into the empty slot among the other apps. */}
        <div className="lch-install-screen" aria-hidden="true">
          <div className="lch-install-grid">
            {Array.from({ length: 8 }, (_, i) =>
              i === 5 ? (
                <span key={i} className="lch-install-slot">
                  <span className="lch-install-app">
                    <Image src={`${basePath}/icons/icon-192.png`} alt="" width={96} height={96} unoptimized />
                    <i />
                  </span>
                  <b>{t.appName}</b>
                </span>
              ) : (
                <span key={i} className="lch-install-ghost" style={{ "--i": i } as CSSProperties} />
              ),
            )}
          </div>
        </div>

        <div className="flex flex-col gap-2 px-5 pt-4 text-start">
          <h2 id={titleId} className="font-display text-[19px] font-bold leading-snug text-ink">
            {done ? t.installed : mode === "ios" ? t.iosTitle : t.title}
          </h2>
          {!done && mode === "chrome" && <p className="text-[14px] leading-6 text-body">{t.text}</p>}
          {!done && mode === "ios" && (
            <ol className="flex flex-col gap-2.5 pt-1 text-[14px] leading-6 text-body">
              <li className="flex items-center gap-3">
                <span className="lch-install-step">
                  <ShareIcon />
                </span>
                {t.iosShare}
              </li>
              <li className="flex items-center gap-3">
                <span className="lch-install-step">
                  <AddIcon />
                </span>
                {t.iosAdd}
              </li>
            </ol>
          )}
        </div>

        <div className="px-5 pb-5 pt-4">
          {!done && mode === "chrome" && (
            <button
              type="button"
              onClick={install}
              className="inline-flex min-h-12 w-full items-center justify-center rounded-full bg-red px-6 text-[15px] font-semibold text-white shadow-[0_12px_24px_-12px_rgba(200,7,10,0.8)] transition-colors hover:bg-red-deep"
            >
              {t.install}
            </button>
          )}
          {!done && mode === "ios" && (
            <button type="button" onClick={() => close("fab")} className="inline-flex min-h-12 w-full items-center justify-center rounded-full bg-ink px-6 text-[15px] font-semibold text-white">
              {t.gotIt}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
