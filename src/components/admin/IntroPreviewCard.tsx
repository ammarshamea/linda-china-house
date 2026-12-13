"use client";

import { useState } from "react";
import { IntroPreview } from "@/components/intro/Intro";
import type { Lang } from "@/i18n/config";
import { admin } from "@/i18n/messages/admin";
import { themeIds, themes } from "@/themes/registry";
import type { ThemeId } from "@/themes/types";
import { btn, Card } from "./ui";

/** Plays each theme's opening film inside a desktop or phone frame, so the owner can watch it before switching. */
export default function IntroPreviewCard({ lang, active }: { lang: Lang; active: ThemeId }) {
  const t = admin[lang].theme.intro;
  const [theme, setTheme] = useState<ThemeId>(active);
  const [frame, setFrame] = useState<"desktop" | "phone">("desktop");
  const [run, setRun] = useState(0);
  const [playing, setPlaying] = useState(false);

  const play = () => {
    setRun((n) => n + 1);
    setPlaying(true);
  };
  const pick = (id: ThemeId) => {
    setTheme(id);
    setRun((n) => n + 1);
    setPlaying(true);
  };

  const segment = (on: boolean) =>
    `min-h-10 rounded-full px-4 text-sm font-semibold transition-colors ${on ? "bg-ink text-white" : "text-body hover:bg-black/5"}`;

  return (
    <Card title={t.title} text={t.text}>
      <div className="flex flex-col gap-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div role="group" aria-label={admin[lang].theme.choose} className="flex flex-wrap gap-1 rounded-full border border-line bg-porcelain p-1">
            {themeIds.map((id) => (
              <button key={id} type="button" aria-pressed={theme === id} className={`${segment(theme === id)} inline-flex items-center gap-2`} onClick={() => pick(id)}>
                <span aria-hidden="true" className="size-3 rounded-full border border-black/10" style={{ background: themes[id].swatch }} />
                {t.names[id]}
                {id === active && <span className={`text-xs font-medium ${theme === id ? "text-white/70" : "text-muted"}`}>({t.active})</span>}
              </button>
            ))}
          </div>
          <div role="group" aria-label={t.frame} className="flex gap-1 rounded-full border border-line bg-porcelain p-1">
            {(["desktop", "phone"] as const).map((f) => (
              <button key={f} type="button" aria-pressed={frame === f} className={segment(frame === f)} onClick={() => setFrame(f)}>
                {f === "desktop" ? t.desktop : t.phone}
              </button>
            ))}
          </div>
        </div>

        <p className="text-sm leading-6 text-muted">{t.lines[theme]}</p>

        <div className="rounded-[28px] bg-[#1b1110] p-2.5 shadow-[0_30px_60px_-40px_rgba(42,23,20,0.9)]">
          <div
            className={`relative mx-auto overflow-hidden rounded-[20px] bg-[#2a1714] ${
              frame === "desktop" ? "aspect-video w-full" : "aspect-[9/16] w-[min(100%,calc(min(68vh,600px)*9/16))]"
            }`}
          >
            {playing && <IntroPreview key={`${theme}-${frame}`} theme={theme} run={run} onEnd={() => setPlaying(false)} />}
            {!playing && (
              <div className="absolute inset-0 grid place-items-center">
                <button type="button" onClick={play} className={`${btn.primary} shadow-[0_14px_30px_-12px_rgba(200,7,10,0.8)]`}>
                  <svg aria-hidden="true" viewBox="0 0 20 20" className="size-4 fill-current">
                    <path d="M6 3.8v12.4a.8.8 0 0 0 1.2.7l10-6.2a.8.8 0 0 0 0-1.4l-10-6.2A.8.8 0 0 0 6 3.8Z" />
                  </svg>
                  {run === 0 ? t.play : t.replay}
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </Card>
  );
}
