"use client";

import { useState, useTransition } from "react";
import { login } from "@/app/[lang]/admin/actions";
import type { Lang } from "@/i18n/config";
import { admin } from "@/i18n/messages/admin";
import { errorText } from "./errors";
import { Icon, icons } from "./Decor";
import { btn, inputClass } from "./ui";

/** Supabase email and password sign in. */
export default function LoginForm({ lang }: { lang: Lang }) {
  const t = admin[lang];
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [show, setShow] = useState(false);
  const [error, setError] = useState("");
  const [pending, start] = useTransition();

  function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!email.trim() || !password) return setError(t.login.invalid);
    setError("");
    start(async () => {
      const res = await login(lang, email, password);
      if (res && !res.ok) {
        setError(errorText(t, res.error));
        setPassword("");
      }
    });
  }

  const field = "flex flex-col gap-1.5 text-start";
  return (
    <form onSubmit={submit} className="flex w-full flex-col gap-4" noValidate>
      <label className={field} htmlFor="login-email">
        <span className="text-sm font-semibold text-ink">{t.login.email}</span>
        <input
          id="login-email"
          type="email"
          name="email"
          autoComplete="username"
          inputMode="email"
          autoFocus
          dir="ltr"
          required
          value={email}
          onChange={(e) => {
            setError("");
            setEmail(e.target.value);
          }}
          aria-invalid={!!error}
          className={`${inputClass} h-12 text-start`}
        />
      </label>
      <label className={field} htmlFor="login-password">
        <span className="text-sm font-semibold text-ink">{t.login.password}</span>
        <span className="relative flex">
          <input
            id="login-password"
            type={show ? "text" : "password"}
            name="password"
            autoComplete="current-password"
            dir="ltr"
            required
            value={password}
            onChange={(e) => {
              setError("");
              setPassword(e.target.value);
            }}
            aria-invalid={!!error}
            aria-describedby={error ? "login-error" : undefined}
            className={`${inputClass} h-12 pe-20`}
          />
          <button
            type="button"
            onClick={() => setShow((s) => !s)}
            aria-pressed={show}
            className="absolute inset-y-1.5 end-1.5 rounded-lg px-3 text-[13px] font-semibold text-muted hover:bg-black/5 hover:text-ink"
          >
            {show ? t.login.hide : t.login.show}
          </button>
        </span>
      </label>
      {error && (
        <p id="login-error" role="alert" className="rounded-xl bg-red-soft px-3.5 py-2.5 text-sm font-semibold text-red-deep">
          {error}
        </p>
      )}
      <button type="submit" className={`${btn.primary} mt-1 h-12 w-full text-base shadow-[0_12px_24px_-12px_rgba(200,7,10,0.7)]`} disabled={pending}>
        {pending ? "…" : t.login.submit}
        {!pending && <Icon d={icons.arrow} size={18} className="rtl:rotate-180" />}
      </button>
    </form>
  );
}
