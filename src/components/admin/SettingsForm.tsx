"use client";

import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";
import { saveSettings } from "@/app/[lang]/admin/actions";
import type { Lang } from "@/i18n/config";
import { admin } from "@/i18n/messages/admin";
import type { SettingsInput } from "@/lib/admin/types";
import { hoursGroups, type DayHours } from "@/lib/store-settings";
import { errorText } from "./errors";
import { BilingualInput } from "./BilingualInput";
import { btn, Card, Field, inputClass, Status } from "./ui";

/** Week shown starting on Saturday, like on the site. */
const WEEK = [6, 0, 1, 2, 3, 4, 5];

export default function SettingsForm({ lang, initial }: { lang: Lang; initial: SettingsInput }) {
  const t = admin[lang];
  const s = t.settings;
  const router = useRouter();
  const [form, setForm] = useState<SettingsInput>(initial);
  const [status, setStatus] = useState<{ kind: "ok" | "error"; text: string } | null>(null);
  const [pending, start] = useTransition();
  const labels = { arabic: t.common.arabic, chinese: t.common.chinese };
  const set = <K extends keyof SettingsInput>(key: K, value: SettingsInput[K]) => {
    setForm((f) => ({ ...f, [key]: value }));
    setStatus(null);
  };
  const setDay = (d: number, patch: Partial<DayHours>) => set("hours", form.hours.map((h, i) => (i === d ? { ...h, ...patch } : h)));

  function submit(e: React.FormEvent) {
    e.preventDefault();
    start(async () => {
      const res = await saveSettings(form);
      setStatus(res.ok ? { kind: "ok", text: t.common.saved } : { kind: "error", text: errorText(t, res.error) });
      if (res.ok) router.refresh();
    });
  }

  return (
    <form onSubmit={submit} className="flex flex-col gap-5">
      <Card title={s.contact}>
        <div className="grid gap-4 md:grid-cols-3">
          <Field label={s.whatsapp} hint={s.phoneHint} htmlFor="s-whatsapp">
            <input id="s-whatsapp" dir="ltr" inputMode="tel" className={inputClass} value={form.whatsapp} onChange={(e) => set("whatsapp", e.target.value)} required />
          </Field>
          <Field label={s.phone} hint={s.phoneHint} htmlFor="s-phone">
            <input id="s-phone" dir="ltr" inputMode="tel" className={inputClass} value={form.phone} onChange={(e) => set("phone", e.target.value)} />
          </Field>
          <Field label={s.instagram} hint={s.instagramHint} htmlFor="s-instagram">
            <input id="s-instagram" dir="ltr" className={inputClass} value={form.instagram} onChange={(e) => set("instagram", e.target.value.replace(/^@/, ""))} />
          </Field>
        </div>
      </Card>

      <Card title={s.location}>
        <div className="flex flex-col gap-5">
          <BilingualInput id="s-address" label={s.address} labels={labels} value={form.address} onChange={(v) => set("address", v)} />
          <BilingualInput id="s-area" label={s.area} labels={labels} value={form.area} onChange={(v) => set("area", v)} />
          <BilingualInput id="s-landmark" label={s.landmark} labels={labels} value={form.landmark} onChange={(v) => set("landmark", v)} />
        </div>
      </Card>

      <Card title={s.hours} text={s.hoursHint}>
        <ul className="flex flex-col divide-y divide-line">
          {WEEK.map((d) => {
            const h = form.hours[d];
            return (
              <li key={d} className="flex flex-wrap items-center gap-3 py-3">
                <span className="w-20 font-semibold">{s.days[d]}</span>
                <label className="flex items-center gap-2 text-sm">
                  <input type="checkbox" className="size-4 accent-red" checked={h.closed} onChange={(e) => setDay(d, { closed: e.target.checked })} />
                  {s.closed}
                </label>
                {!h.closed && (
                  <span className="flex flex-wrap items-center gap-2" dir="ltr">
                    <input type="time" aria-label={`${s.days[d]} ${s.open}`} className={`${inputClass} w-32`} value={h.open} onChange={(e) => setDay(d, { open: e.target.value })} />
                    <span className="text-muted">→</span>
                    <input type="time" aria-label={`${s.days[d]} ${s.close}`} className={`${inputClass} w-32`} value={h.close} onChange={(e) => setDay(d, { close: e.target.value })} />
                  </span>
                )}
              </li>
            );
          })}
        </ul>
        <div className="mt-5 flex flex-col gap-5">
          <BilingualInput id="s-note" label={s.hoursNote} labels={labels} value={form.hoursNote} onChange={(v) => set("hoursNote", v)} />
          <div className="rounded-2xl bg-sand p-4">
            <p className="mb-2 text-sm font-semibold text-muted">{s.preview}</p>
            <dl className="grid gap-1 text-[15px]">
              {hoursGroups(form.hours, lang).map((g, i) => (
                <div key={i} className="flex justify-between gap-4">
                  <dt className="text-body">{g.days}</dt>
                  <dd className="font-semibold">{g.time}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </Card>

      <div className="flex flex-wrap items-center gap-3">
        <button type="submit" className={btn.primary} disabled={pending}>
          {pending ? t.common.saving : t.common.save}
        </button>
        {status && <Status kind={status.kind}>{status.text}</Status>}
      </div>
    </form>
  );
}
