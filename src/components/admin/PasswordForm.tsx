"use client";

import { useState, useTransition } from "react";
import { changePassword } from "@/app/[lang]/admin/actions";
import type { Lang } from "@/i18n/config";
import { admin } from "@/i18n/messages/admin";
import { errorText } from "./errors";
import { btn, Card, Field, inputClass, Status } from "./ui";

export default function PasswordForm({ lang }: { lang: Lang }) {
  const t = admin[lang];
  const p = t.settings.password;
  const [current, setCurrent] = useState("");
  const [next, setNext] = useState("");
  const [again, setAgain] = useState("");
  const [status, setStatus] = useState<{ kind: "ok" | "error"; text: string } | null>(null);
  const [pending, start] = useTransition();

  function submit(e: React.FormEvent) {
    e.preventDefault();
    if (next.length < 8) return setStatus({ kind: "error", text: p.tooShort });
    if (next !== again) return setStatus({ kind: "error", text: p.mismatch });
    start(async () => {
      const res = await changePassword(current, next);
      if (res.ok) {
        setStatus({ kind: "ok", text: p.changed });
        setCurrent("");
        setNext("");
        setAgain("");
      } else setStatus({ kind: "error", text: errorText(t, res.error) });
    });
  }

  const input = (id: string, value: string, onChange: (v: string) => void, auto: string) => (
    <input id={id} type="password" autoComplete={auto} dir="ltr" required className={inputClass} value={value} onChange={(e) => onChange(e.target.value)} />
  );

  return (
    <Card title={p.title} text={p.text}>
      <form onSubmit={submit} method="post" className="flex flex-col gap-4">
        <div className="grid gap-4 md:grid-cols-3">
          <Field label={p.current} htmlFor="pw-current">
            {input("pw-current", current, setCurrent, "current-password")}
          </Field>
          <Field label={p.next} htmlFor="pw-next">
            {input("pw-next", next, setNext, "new-password")}
          </Field>
          <Field label={p.confirm} htmlFor="pw-again">
            {input("pw-again", again, setAgain, "new-password")}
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
