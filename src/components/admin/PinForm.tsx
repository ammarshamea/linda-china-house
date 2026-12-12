"use client";

import { useState, useTransition } from "react";
import { changePin } from "@/app/[lang]/admin/actions";
import type { Lang } from "@/i18n/config";
import { admin } from "@/i18n/messages/admin";
import { errorText } from "./errors";
import { btn, Card, Field, inputClass, Status } from "./ui";

const digits = (v: string) => v.replace(/\D/g, "").slice(0, 12);

export default function PinForm({ lang }: { lang: Lang }) {
  const t = admin[lang];
  const p = t.settings.pin;
  const [current, setCurrent] = useState("");
  const [next, setNext] = useState("");
  const [again, setAgain] = useState("");
  const [status, setStatus] = useState<{ kind: "ok" | "error"; text: string } | null>(null);
  const [pending, start] = useTransition();

  function submit(e: React.FormEvent) {
    e.preventDefault();
    if (next !== again) return setStatus({ kind: "error", text: p.mismatch });
    start(async () => {
      const res = await changePin(current, next);
      if (res.ok) {
        setStatus({ kind: "ok", text: p.changed });
        setCurrent("");
        setNext("");
        setAgain("");
      } else setStatus({ kind: "error", text: res.error === "wrongPin" ? p.wrong : errorText(t, res.error) });
    });
  }

  const pinInput = (id: string, value: string, onChange: (v: string) => void, auto: string) => (
    <input
      id={id}
      type="password"
      inputMode="numeric"
      pattern="[0-9]*"
      autoComplete={auto}
      dir="ltr"
      required
      minLength={6}
      maxLength={12}
      className={`${inputClass} tracking-[0.3em]`}
      value={value}
      onChange={(e) => onChange(digits(e.target.value))}
    />
  );

  return (
    <Card title={p.title} text={t.login.invalid}>
      <form onSubmit={submit} className="flex flex-col gap-4">
        <div className="grid gap-4 md:grid-cols-3">
          <Field label={p.current} htmlFor="pin-current">
            {pinInput("pin-current", current, setCurrent, "current-password")}
          </Field>
          <Field label={p.next} htmlFor="pin-next">
            {pinInput("pin-next", next, setNext, "new-password")}
          </Field>
          <Field label={p.confirm} htmlFor="pin-again">
            {pinInput("pin-again", again, setAgain, "new-password")}
          </Field>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <button type="submit" className={btn.primary} disabled={pending}>
            {pending ? t.common.saving : p.submit}
          </button>
          {status && <Status kind={status.kind}>{status.text}</Status>}
        </div>
      </form>
    </Card>
  );
}
