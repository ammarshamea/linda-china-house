"use client";

import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";
import { saveTheme } from "@/app/[lang]/admin/actions";
import type { Lang } from "@/i18n/config";
import { admin } from "@/i18n/messages/admin";
import type { ThemeSettings } from "@/lib/store-settings";
import { themeIds, themes } from "@/themes/registry";
import type { ThemeId } from "@/themes/types";
import { errorText } from "./errors";
import { btn, Card, inputClass, Status } from "./ui";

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
        <p className="flex items-center gap-2.5 text-[15px]">
          <span className="text-muted">{th.now}:</span>
          {swatch(active)}
          <strong>{themes[active].label[lang]}</strong>
        </p>
      </Card>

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
              <label key={id} className={`flex cursor-pointer items-center gap-3 rounded-2xl border-2 p-4 ${form.manual === id ? "border-red" : "border-line"}`}>
                <input type="radio" name="manual" className="accent-red" checked={form.manual === id} onChange={() => update({ ...form, manual: id })} />
                {swatch(id)}
                <span className="font-semibold">{themes[id].label[lang]}</span>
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
