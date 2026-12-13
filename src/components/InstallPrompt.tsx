"use client";

import Image from "next/image";
import { useEffect, useEffectEvent, useId, useRef, useState, type CSSProperties } from "react";
import { basePath } from "@/i18n/config";
import { useLang } from "@/i18n/client";
import { common } from "@/i18n/messages/common";
import { afterIntro, introShowing } from "./motion/intro";

/**
 * Invites visitors to install the store as an app, once the moment is right:
 * - never inside the installed app, never during the intro, at most once per visit;
 * - first visit: after 35 s on the site; returning visitors: after 8 s;
 * - "not now" waits 7 days, then 14, then 28 before asking again; installing ends it.
 * Chrome, Edge and Android get the real install dialog. iPhone and iPad have none, so they get
 * the two Safari steps instead. Other browsers are left alone.
 */

type InstallEvent = Event & { prompt: () => Promise<void>; userChoice: Promise<{ outcome: "accepted" | "dismissed" }> };
type Saved = { dismissedAt?: number; times?: number; installed?: boolean };
declare global {
  interface Window {
    __lchInstall?: InstallEvent;
  }
}

const KEY = "lch-install";
const VISITS = "lch-visits";
const DAY = 86_400_000;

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

function canAsk() {
  const s = read();
  if (s.installed) return false;
  if (!s.dismissedAt) return true;
  const wait = 7 * DAY * 2 ** Math.min(2, Math.max(0, (s.times ?? 1) - 1));
  return Date.now() - s.dismissedAt > wait;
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
  const [open, setOpen] = useState(false);
  const [leaving, setLeaving] = useState(false);
  const [done, setDone] = useState(false);
  const event = useRef<InstallEvent | null>(null);

  useEffect(() => {
    if (standalone()) return;
    const visits = countVisit();
    let timer = 0;
    let cancelIntro = () => {};
    const schedule = (m: "chrome" | "ios") => {
      if (timer || !canAsk()) return;
      try {
        if (sessionStorage.getItem(`${KEY}-shown`)) return;
      } catch {}
      const start = () => {
        timer = window.setTimeout(() => {
          if (document.visibilityState !== "visible" || !canAsk()) return;
          try {
            sessionStorage.setItem(`${KEY}-shown`, "1");
          } catch {}
          setMode(m);
          setOpen(true);
        }, visits > 1 ? 8_000 : 35_000);
      };
      if (introShowing()) cancelIntro = afterIntro(start);
      else start();
    };

    const onPrompt = (e: Event) => {
      e.preventDefault();
      event.current = e as InstallEvent;
      schedule("chrome");
    };
    const onInstalled = () => {
      write({ ...read(), installed: true });
      setOpen(false);
    };
    if (window.__lchInstall) {
      event.current = window.__lchInstall;
      schedule("chrome");
    } else if (isIos()) {
      schedule("ios");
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

  function close(remember: boolean) {
    if (remember) {
      const s = read();
      write({ ...s, dismissedAt: Date.now(), times: (s.times ?? 0) + 1 });
    }
    setLeaving(true);
    window.setTimeout(() => {
      setOpen(false);
      setLeaving(false);
    }, 260);
  }

  const onEscape = useEffectEvent(() => close(true));
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onEscape();
    addEventListener("keydown", onKey);
    return () => removeEventListener("keydown", onKey);
  }, [open]);

  async function install() {
    const e = event.current;
    if (!e) return close(true);
    await e.prompt();
    const { outcome } = await e.userChoice;
    event.current = null;
    window.__lchInstall = undefined;
    if (outcome === "accepted") {
      write({ ...read(), installed: true });
      setDone(true);
      window.setTimeout(() => close(false), 2400);
    } else {
      close(true);
    }
  }

  if (!open || !mode) return null;

  return (
    <div role="dialog" aria-labelledby={titleId} className="lch-install" data-leaving={leaving || undefined}>
      <div className="lch-install-card">
        <button type="button" onClick={() => close(true)} aria-label={t.close} className="lch-install-x">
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

        {!done && (
          <div className="flex flex-wrap items-center gap-2.5 px-5 pb-5 pt-4">
            {mode === "chrome" ? (
              <>
                <button
                  type="button"
                  onClick={install}
                  className="inline-flex min-h-11 flex-1 items-center justify-center rounded-full bg-red px-6 text-[15px] font-semibold text-white shadow-[0_12px_24px_-12px_rgba(200,7,10,0.8)] transition-colors hover:bg-red-deep"
                >
                  {t.install}
                </button>
                <button type="button" onClick={() => close(true)} className="inline-flex min-h-11 items-center justify-center rounded-full px-5 text-[15px] font-semibold text-body hover:bg-black/5">
                  {t.later}
                </button>
              </>
            ) : (
              <button type="button" onClick={() => close(true)} className="inline-flex min-h-11 flex-1 items-center justify-center rounded-full bg-ink px-6 text-[15px] font-semibold text-white">
                {t.gotIt}
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
