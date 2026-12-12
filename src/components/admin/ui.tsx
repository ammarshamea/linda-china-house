// Small building blocks shared by the dashboard forms.
import type { Lang } from "@/i18n/config";

export const inputClass =
  "w-full rounded-xl border border-line-strong bg-white px-3.5 py-2.5 text-[15px] text-ink outline-none transition-colors placeholder:text-muted/70 focus:border-red focus:ring-2 focus:ring-red/15 disabled:opacity-60";

export const btn = {
  primary:
    "inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-red px-6 text-[15px] font-semibold text-white transition-colors hover:bg-red-deep disabled:opacity-60",
  secondary:
    "inline-flex min-h-11 items-center justify-center gap-2 rounded-full border-[1.5px] border-line-strong bg-white px-5 text-[15px] font-semibold text-ink transition-colors hover:border-ink disabled:opacity-60",
  danger:
    "inline-flex min-h-11 items-center justify-center gap-2 rounded-full border-[1.5px] border-red/30 bg-white px-5 text-[15px] font-semibold text-red-deep transition-colors hover:border-red hover:bg-red-soft disabled:opacity-60",
  ghost: "inline-flex min-h-10 items-center justify-center gap-1.5 rounded-full px-3 text-sm font-semibold text-body hover:bg-black/5",
};

export function Card({ title, text, children, className = "" }: { title?: string; text?: string; children: React.ReactNode; className?: string }) {
  return (
    <section className={`rounded-3xl border border-line bg-white p-5 shadow-[0_18px_40px_-34px_rgba(92,6,8,0.35)] md:p-7 ${className}`}>
      {(title || text) && (
        <header className="mb-5 flex flex-col gap-1">
          {title && (
            <h2 className="flex items-center gap-2.5 font-display text-xl font-bold md:text-2xl">
              <span aria-hidden="true" className="size-2 rotate-45 rounded-[2px] bg-[#D4A13C]" />
              {title}
            </h2>
          )}
          {text && <p className="text-sm leading-6 text-muted">{text}</p>}
        </header>
      )}
      {children}
    </section>
  );
}

export function Field({
  label,
  hint,
  error,
  htmlFor,
  children,
  className = "",
}: {
  label: string;
  hint?: string;
  error?: string;
  htmlFor?: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={`flex flex-col gap-1.5 ${className}`}>
      <label htmlFor={htmlFor} className="text-sm font-semibold text-ink">
        {label}
      </label>
      {children}
      {error ? <p className="text-[13px] font-semibold text-red-deep">{error}</p> : hint && <p className="text-[13px] leading-5 text-muted">{hint}</p>}
    </div>
  );
}

/** Two inputs for one value, Arabic (right to left) and Chinese (left to right). */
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
  value: { ar: string; zh: string };
  onChange: (v: { ar: string; zh: string }) => void;
  labels: { arabic: string; chinese: string };
  multiline?: boolean;
  error?: { ar?: string; zh?: string };
  placeholder?: { ar?: string; zh?: string };
  required?: boolean;
}) {
  const one = (l: Lang) => {
    const common = {
      id: `${id}-${l}`,
      value: value[l],
      dir: l === "ar" ? "rtl" : "ltr",
      lang: l === "ar" ? "ar" : "zh-CN",
      placeholder: placeholder?.[l],
      required,
      "aria-invalid": error?.[l] ? true : undefined,
      className: `${inputClass} ${multiline ? "min-h-28 resize-y leading-7" : ""}`,
    } as const;
    return multiline ? (
      <textarea {...common} onChange={(e) => onChange({ ...value, [l]: e.target.value })} />
    ) : (
      <input {...common} onChange={(e) => onChange({ ...value, [l]: e.target.value })} />
    );
  };
  return (
    <fieldset className="flex flex-col gap-1.5">
      <legend className="mb-1.5 text-sm font-semibold text-ink">{label}</legend>
      <div className="grid gap-3 md:grid-cols-2">
        {(["ar", "zh"] as const).map((l) => (
          <div key={l} className="flex flex-col gap-1">
            <label htmlFor={`${id}-${l}`} className="text-xs font-semibold text-muted">
              {l === "ar" ? labels.arabic : labels.chinese}
            </label>
            {one(l)}
            {error?.[l] && <p className="text-[13px] font-semibold text-red-deep">{error[l]}</p>}
          </div>
        ))}
      </div>
    </fieldset>
  );
}

export function Toggle({ checked, onChange, label, disabled }: { checked: boolean; onChange: (v: boolean) => void; label: string; disabled?: boolean }) {
  return (
    <label className="flex min-h-11 cursor-pointer items-center justify-between gap-3 rounded-2xl border border-line bg-white px-4 py-2.5 has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-red/30">
      <span className="text-[15px] font-semibold">{label}</span>
      <input type="checkbox" className="peer sr-only" checked={checked} disabled={disabled} onChange={(e) => onChange(e.target.checked)} />
      <span
        aria-hidden="true"
        className="relative h-6 w-11 flex-none rounded-full bg-line-strong transition-colors after:absolute after:top-0.5 after:size-5 after:rounded-full after:bg-white after:shadow after:transition-all after:start-0.5 peer-checked:bg-[#1F8A4C] peer-checked:after:start-[22px]"
      />
    </label>
  );
}

export function Status({ kind, children }: { kind: "ok" | "error"; children: React.ReactNode }) {
  return (
    <p
      role={kind === "error" ? "alert" : "status"}
      className={`rounded-xl px-3.5 py-2 text-sm font-semibold ${kind === "ok" ? "bg-[#E6F2EA] text-[#1F6B3A]" : "bg-red-soft text-red-deep"}`}
    >
      {children}
    </p>
  );
}
