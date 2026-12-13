"use client";

import { useParams } from "next/navigation";
import { useState, useTransition } from "react";
import { translateField, type TranslateError } from "@/app/[lang]/admin/translate-action";
import { isLang, type Lang } from "@/i18n/config";
import { admin } from "@/i18n/messages/admin";
import { inputClass } from "./ui";

type Pair = { ar: string; zh: string };
const other = (l: Lang): Lang => (l === "ar" ? "zh" : "ar");

/**
 * Two inputs for one value, Arabic (right to left) and Chinese (left to right),
 * each with a button that translates it into the other language.
 */
export function BilingualInput({
  id,
  label,
  value,
  onChange,
  labels,
  multiline = false,
  error,
  placeholder,
  required = false,
}: {
  id: string;
  label: string;
  value: Pair;
  onChange: (v: Pair) => void;
  labels: { arabic: string; chinese: string };
  multiline?: boolean;
  error?: { ar?: string; zh?: string };
  placeholder?: { ar?: string; zh?: string };
  required?: boolean;
}) {
  const params = useParams<{ lang: string }>();
  const t = admin[isLang(params.lang) ? params.lang : "ar"].translate;
  const [busy, setBusy] = useState<Lang | null>(null);
  const [failed, setFailed] = useState<{ target: Lang; error: TranslateError } | null>(null);
  const [undo, setUndo] = useState<{ target: Lang; text: string } | null>(null);
  const [, start] = useTransition();

  function translate(from: Lang) {
    const to = other(from);
    const source = value[from].trim();
    if (!source || busy) return;
    setFailed(null);
    setUndo(null);
    setBusy(from);
    start(async () => {
      const res = await translateField({ text: source, from });
      setBusy(null);
      if (!res.ok) return setFailed({ target: to, error: res.error });
      setUndo({ target: to, text: value[to] });
      onChange({ ...value, [to]: res.text });
    });
  }

  const one = (l: Lang) => {
    const common = {
      id: `${id}-${l}`,
      value: value[l],
      dir: l === "ar" ? "rtl" : "ltr",
      lang: l === "ar" ? "ar" : "zh-CN",
      placeholder: placeholder?.[l],
      required,
      readOnly: busy === other(l),
      "aria-busy": busy === other(l) ? true : undefined,
      "aria-invalid": error?.[l] ? true : undefined,
      // Instant translation: leaving a filled field fills the other language when it is still empty.
      onBlur: () => {
        if (value[l].trim() && !value[other(l)].trim()) translate(l);
      },
      className: `${inputClass} ${multiline ? "min-h-28 resize-y leading-7" : ""} ${busy === other(l) ? "animate-pulse bg-porcelain" : ""}`,
    } as const;
    const set = (text: string) => {
      if (undo?.target === l) setUndo(null);
      onChange({ ...value, [l]: text });
    };
    return multiline ? <textarea {...common} onChange={(e) => set(e.target.value)} /> : <input {...common} onChange={(e) => set(e.target.value)} />;
  };

  return (
    <fieldset className="flex flex-col gap-1.5">
      <legend className="mb-1.5 text-sm font-semibold text-ink">{label}</legend>
      <div className="grid gap-3 md:grid-cols-2">
        {(["ar", "zh"] as const).map((l) => {
          const empty = !value[l].trim();
          return (
            <div key={l} className="flex flex-col gap-1">
              <div className="flex min-h-8 items-center justify-between gap-2">
                <label htmlFor={`${id}-${l}`} className="flex items-center gap-2 text-xs font-semibold text-muted">
                  <span
                    aria-hidden="true"
                    lang={l === "ar" ? "ar" : "zh-CN"}
                    className={`grid size-6 place-items-center rounded-lg text-[13px] font-bold leading-none ${
                      l === "ar" ? "bg-[#FFF3D6] text-[#8A5A08]" : "bg-red-soft text-red-deep"
                    }`}
                  >
                    {l === "ar" ? "ع" : "中"}
                  </span>
                  {l === "ar" ? labels.arabic : labels.chinese}
                </label>
                <button
                  type="button"
                  onClick={() => translate(l)}
                  disabled={empty || busy !== null}
                  aria-describedby={`${id}-${other(l)}`}
                  title={empty ? t.emptyHint : undefined}
                  className="group inline-flex min-h-8 items-center gap-1.5 rounded-full border border-line px-2.5 text-xs font-semibold text-red-deep transition-colors hover:border-red/40 hover:bg-red-soft focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red disabled:cursor-not-allowed disabled:text-muted/60 disabled:hover:border-line disabled:hover:bg-transparent"
                >
                  <TranslateIcon spinning={busy === l} />
                  {busy === l ? t.working : l === "ar" ? t.toChinese : t.toArabic}
                </button>
              </div>
              {one(l)}
              {error?.[l] && <p className="text-[13px] font-semibold text-red-deep">{error[l]}</p>}
              {failed?.target === l && (
                <p role="alert" className="text-[13px] font-semibold text-red-deep">
                  {t.errors[failed.error]}
                </p>
              )}
              {undo?.target === l && (
                <p className="flex items-center gap-2 text-[13px] text-muted" role="status">
                  {t.done}
                  <button
                    type="button"
                    className="font-semibold text-ink underline decoration-line-strong underline-offset-4 hover:decoration-ink"
                    onClick={() => {
                      onChange({ ...value, [l]: undo.text });
                      setUndo(null);
                    }}
                  >
                    {t.undo}
                  </button>
                </p>
              )}
            </div>
          );
        })}
      </div>
    </fieldset>
  );
}

function TranslateIcon({ spinning }: { spinning: boolean }) {
  if (spinning)
    return (
      <svg aria-hidden="true" viewBox="0 0 24 24" className="size-3.5 animate-spin motion-reduce:animate-none" fill="none" stroke="currentColor" strokeWidth="2.4">
        <path d="M21 12a9 9 0 1 1-6.2-8.56" strokeLinecap="round" />
      </svg>
    );
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className="size-3.5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="m5 8 6 6" />
      <path d="m4 14 6-6 2-3" />
      <path d="M2 5h12" />
      <path d="M7 2h1" />
      <path d="m22 22-5-10-5 10" />
      <path d="M14 18h6" />
    </svg>
  );
}
