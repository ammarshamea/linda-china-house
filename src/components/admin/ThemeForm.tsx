"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";
import { saveTheme } from "@/app/[lang]/admin/actions";
import type { Lang } from "@/i18n/config";
import { admin } from "@/i18n/messages/admin";
import type { ThemeSettings } from "@/lib/store-settings";
import { ChristmasIcons, CnyIcons } from "@/themes";
import { themeIds, themes } from "@/themes/registry";
import type { ThemeId } from "@/themes/types";
import { errorText } from "./errors";
import IntroPreviewCard from "./IntroPreviewCard";
import { btn, Card, inputClass, Status } from "./ui";

/** A small scene for each theme, so the owner sees what it looks like before choosing. */
function ThemePreview({ id }: { id: ThemeId }) {
  const scene =
    id === "christmas" ? (
      <>
        <ChristmasIcons.Snowflake size={22} className="absolute start-3 top-3 opacity-80" />
        <ChristmasIcons.Tree size={86} />
        <ChristmasIcons.Gift size={40} tone="gold" className="-ms-3 self-end" />
        <ChristmasIcons.Ornament size={26} tone="red" className="lch-sway absolute end-4 top-0" />
      </>
    ) : id === "cny" ? (
      <>
        <CnyIcons.Lantern size={50} className="lch-sway absolute start-4 top-0" />
        <CnyIcons.Goat size={80} />
        <CnyIcons.Coin size={26} className="self-end" />
        <CnyIcons.Lantern size={36} className="lch-sway absolute end-5 top-0 [--sway-delay:-1.5s]" />
      </>
    ) : (
      <span className="grid size-16 place-items-center rounded-full bg-white shadow">
        <Image src="/brand/logo.svg" alt="" width={48} height={48} />
      </span>
    );
  const bg =
    id === "christmas"
      ? "bg-[linear-gradient(160deg,#0F5132_0%,#1F6B3A_55%,#A3121A_130%)]"
      : id === "cny"
        ? "bg-[linear-gradient(160deg,#C8070A_0%,#8E0B0E_70%,#D4A13C_140%)]"
        : "bg-[linear-gradient(160deg,#F7F1E8_0%,#F0E2CC_100%)]";
  return <span className={`relative flex h-28 items-end justify-center gap-1 overflow-hidden rounded-2xl pb-2 ${bg}`}>{scene}</span>;
}

export default function ThemeForm({ lang, initial, active }: { lang: Lang; initial: ThemeSettings; active: ThemeId }) {
  const t = admin[lang];
  const th = t.theme;
  const router = useRouter();
  const [form, setForm] = useState<ThemeSettings>(initial);
  const [status, setStatus] = useState<{ kind: "ok" | "error"; text: string } | null>(null);
  const [pending, start] = useTransition();
  const seasonal = themeIds.filter((id) => id !== "normal");
  const update = (next: ThemeSettings) => {
    setForm(next);
    setStatus(null);
  };

  function submit(e: React.FormEvent) {
    e.preventDefault();
    start(async () => {
      const res = await saveTheme(form);
      setStatus(res.ok ? { kind: "ok", text: t.common.saved } : { kind: "error", text: errorText(t, res.error) });
      if (res.ok) router.refresh();
    });
  }

  const swatch = (id: ThemeId) => <span aria-hidden="true" className="size-6 flex-none rounded-full border border-black/10" style={{ background: themes[id].swatch }} />;

  return (
    <form onSubmit={submit} className="flex flex-col gap-5">
      <Card>
        <div className="grid items-center gap-4 sm:grid-cols-[220px_1fr]">
          <ThemePreview id={active} />
          <p className="flex flex-col gap-1">
            <span className="text-sm font-semibold text-muted">{th.now}</span>
            <strong className="flex items-center gap-2.5 font-display text-2xl">
              {swatch(active)}
              {themes[active].label[lang]}
            </strong>
          </p>
        </div>
      </Card>

      <IntroPreviewCard lang={lang} active={active} />

      <Card title={th.mode}>
        <div className="grid gap-3 md:grid-cols-2">
          {(["auto", "manual"] as const).map((m) => (
            <label key={m} className={`flex cursor-pointer flex-col gap-1 rounded-2xl border-2 p-4 ${form.mode === m ? "border-red bg-red-soft/40" : "border-line"}`}>
              <span className="flex items-center gap-2 font-semibold">
                <input type="radio" name="mode" className="accent-red" checked={form.mode === m} onChange={() => update({ ...form, mode: m })} />
                {m === "auto" ? th.auto : th.manual}
              </span>
              <span className="text-sm leading-6 text-muted">{m === "auto" ? th.autoHint : th.manualHint}</span>
            </label>
          ))}
        </div>
      </Card>

      {form.mode === "manual" ? (
        <Card title={th.choose}>
          <div className="grid gap-3 sm:grid-cols-3">
            {themeIds.map((id) => (
              <label
                key={id}
                className={`flex cursor-pointer flex-col gap-3 rounded-3xl border-2 p-2.5 transition-all has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-red/30 ${
                  form.manual === id ? "border-red bg-red-soft/30 shadow-[0_16px_30px_-20px_rgba(200,7,10,0.8)]" : "border-line hover:border-line-strong"
                }`}
              >
                <ThemePreview id={id} />
                <span className="flex items-center gap-2.5 px-1.5 pb-1">
                  <input type="radio" name="manual" className="accent-red" checked={form.manual === id} onChange={() => update({ ...form, manual: id })} />
                  <span className="font-semibold">{themes[id].label[lang]}</span>
                </span>
              </label>
            ))}
          </div>
        </Card>
      ) : (
        <Card title={th.schedule}>
          <ul className="flex flex-col gap-3">
            {form.schedule.length === 0 && <li className="text-muted">{th.emptySchedule}</li>}
            {form.schedule.map((w, i) => {
              const change = (patch: Partial<typeof w>) =>
                update({ ...form, schedule: form.schedule.map((x, j) => (j === i ? { ...x, ...patch } : x)) });
              return (
                <li key={i} className="flex flex-wrap items-end gap-3 rounded-2xl border border-line p-3">
                  <label className="flex flex-col gap-1 text-sm font-semibold">
                    {th.choose}
                    <select className={`${inputClass} w-44`} value={w.theme} onChange={(e) => change({ theme: e.target.value as ThemeId })}>
                      {seasonal.map((id) => (
                        <option key={id} value={id}>
                          {themes[id].label[lang]}
                        </option>
                      ))}
                    </select>
                  </label>
                  <label className="flex flex-col gap-1 text-sm font-semibold">
                    {th.start}
                    <input type="date" dir="ltr" className={`${inputClass} w-44`} value={w.start} onChange={(e) => change({ start: e.target.value })} required />
                  </label>
                  <label className="flex flex-col gap-1 text-sm font-semibold">
                    {th.end}
                    <input type="date" dir="ltr" min={w.start} className={`${inputClass} w-44`} value={w.end} onChange={(e) => change({ end: e.target.value })} required />
                  </label>
                  <button type="button" className={`${btn.ghost} text-red-deep`} onClick={() => update({ ...form, schedule: form.schedule.filter((_, j) => j !== i) })}>
                    {th.remove}
                  </button>
                </li>
              );
            })}
          </ul>
          <button
            type="button"
            className={`${btn.secondary} mt-4`}
            onClick={() => update({ ...form, schedule: [...form.schedule, { theme: seasonal[0], start: "", end: "" }] })}
          >
            {th.addWindow}
          </button>
        </Card>
      )}

      <div className="flex flex-wrap items-center gap-3">
        <button type="submit" className={btn.primary} disabled={pending}>
          {pending ? t.common.saving : t.common.save}
        </button>
        {status && <Status kind={status.kind}>{status.text}</Status>}
      </div>
    </form>
  );
}
