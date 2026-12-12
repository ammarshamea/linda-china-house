"use client";

import { useState, useTransition } from "react";
import { login } from "@/app/[lang]/admin/actions";
import type { Lang } from "@/i18n/config";
import { admin } from "@/i18n/messages/admin";
import { errorText } from "./errors";
import { btn } from "./ui";

const KEYS = ["1", "2", "3", "4", "5", "6", "7", "8", "9", "", "0", "⌫"];

/** PIN-only sign in: a numeric field plus an on-screen keypad. */
export default function LoginForm({ lang }: { lang: Lang }) {
  const t = admin[lang];
  const [pin, setPin] = useState("");
  const [error, setError] = useState("");
  const [pending, start] = useTransition();

  function submit(e?: React.FormEvent) {
    e?.preventDefault();
    if (!/^\d{6,12}$/.test(pin)) return setError(t.login.invalid);
    setError("");
    start(async () => {
      const res = await login(lang, pin);
      if (res && !res.ok) {
        setError(errorText(t, res.error));
        setPin("");
      }
    });
  }

  const press = (k: string) => {
    setError("");
    if (k === "⌫") setPin((p) => p.slice(0, -1));
    else if (k) setPin((p) => (p.length < 12 ? p + k : p));
  };

  return (
    <form onSubmit={submit} className="flex w-full flex-col gap-4">
      <label htmlFor="pin" className="sr-only">
        {t.login.pin}
      </label>
      <input
        id="pin"
        type="password"
        inputMode="numeric"
        pattern="[0-9]*"
        autoComplete="current-password"
        autoFocus
        dir="ltr"
        maxLength={12}
        value={pin}
        onChange={(e) => {
          setError("");
          setPin(e.target.value.replace(/\D/g, "").slice(0, 12));
        }}
        aria-invalid={!!error}
        aria-describedby={error ? "pin-error" : undefined}
        placeholder="••••••"
        className="w-full rounded-2xl border border-line-strong bg-[#FBF7F1] px-4 py-3.5 text-center text-2xl tracking-[0.5em] outline-none focus:border-red focus:ring-2 focus:ring-red/15"
      />
      {error && (
        <p id="pin-error" role="alert" className="text-sm font-semibold text-red-deep">
          {error}
        </p>
      )}
      <div dir="ltr" className="grid grid-cols-3 gap-2.5">
        {KEYS.map((k, i) =>
          k ? (
            <button
              key={i}
              type="button"
              onClick={() => press(k)}
              aria-label={k === "⌫" ? "⌫" : k}
              className="h-14 rounded-2xl border border-line bg-white text-xl font-semibold text-ink transition-colors hover:border-red hover:text-red active:bg-red-soft"
            >
              {k}
            </button>
          ) : (
            <span key={i} />
          ),
        )}
      </div>
      <button type="submit" className={`${btn.primary} h-13 w-full text-base`} disabled={pending}>
        {pending ? "…" : t.login.submit}
      </button>
    </form>
  );
}
