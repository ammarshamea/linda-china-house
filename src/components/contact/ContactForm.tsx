"use client";

import Image from "next/image";
import { useEffect, useId, useRef, useState, type FormEvent } from "react";
import { site, whatsappLink } from "@/lib/data";

const subjects = ["استفسار عن منتج", "طلب منتج غير متوفر", "طلب كمية / هدايا", "ملاحظة أو اقتراح"];

type Fields = { name: string; phone: string; subject: string; message: string };
type Errors = Partial<Record<"name" | "phone" | "message", string>>;

const empty: Fields = { name: "", phone: "", subject: subjects[0], message: "" };

/** Converts Arabic-Indic and Persian digits to Latin digits. */
const toLatinDigits = (s: string) =>
  s.replace(/[٠-٩۰-۹]/g, (d) => String((d.charCodeAt(0) & 0xf) % 10));

function validate(f: Fields): Errors {
  const errors: Errors = {};
  if (!f.name.trim()) errors.name = "يرجى كتابة اسمك.";
  const phone = toLatinDigits(f.phone.trim());
  if (!phone) errors.phone = "يرجى كتابة رقم هاتفك.";
  else if (!/^[+\d\s()-]+$/.test(phone) || phone.replace(/\D/g, "").length < 7)
    errors.phone = "رقم الهاتف غير صحيح، اكتب الأرقام فقط مع رمز الدولة إن وُجد.";
  if (!f.message.trim()) errors.message = "يرجى كتابة رسالتك.";
  return errors;
}

function buildMessage(f: Fields) {
  return [
    `مرحباً ${site.name}،`,
    "",
    `الاسم: ${f.name.trim()}`,
    `رقم الهاتف: ${toLatinDigits(f.phone.trim())}`,
    `الموضوع: ${f.subject}`,
    "",
    "الرسالة:",
    f.message.trim(),
  ].join("\n");
}

const inputBase =
  "w-full rounded-xl border-[1.5px] bg-porcelain px-3.5 text-base text-ink placeholder:text-muted/70 focus:border-red focus:outline-none focus-visible:ring-2 focus-visible:ring-red/25 md:rounded-[14px] md:px-4";

export default function ContactForm() {
  const id = useId();
  const [fields, setFields] = useState<Fields>(empty);
  const [errors, setErrors] = useState<Errors>({});
  const [sentLink, setSentLink] = useState<string | null>(null);
  const successRef = useRef<HTMLHeadingElement>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const prevSent = useRef(sentLink);

  // Move focus to the success heading after sending, and back to the form after a reset.
  useEffect(() => {
    if (prevSent.current === sentLink) return;
    prevSent.current = sentLink;
    if (sentLink) successRef.current?.focus();
    else formRef.current?.querySelector<HTMLInputElement>("input")?.focus();
  }, [sentLink]);

  const set = (key: keyof Fields) => (e: { target: { value: string } }) => {
    const value = e.target.value;
    setFields((f) => ({ ...f, [key]: value }));
    if (key in errors) setErrors((er) => ({ ...er, [key]: undefined }));
  };

  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const found = validate(fields);
    setErrors(found);
    const firstInvalid = (["name", "phone", "message"] as const).find((k) => found[k]);
    if (firstInvalid) {
      document.getElementById(`${id}-${firstInvalid}`)?.focus();
      return;
    }
    const link = whatsappLink(buildMessage(fields));
    window.open(link, "_blank", "noopener,noreferrer");
    setSentLink(link);
  }

  function reset() {
    setFields(empty);
    setErrors({});
    setSentLink(null);
  }

  const fieldProps = (key: "name" | "phone" | "message") => ({
    id: `${id}-${key}`,
    name: key,
    required: true,
    "aria-invalid": errors[key] ? true : undefined,
    "aria-describedby": errors[key] ? `${id}-${key}-error` : undefined,
    value: fields[key],
    onChange: set(key),
  });

  const borderFor = (key: keyof Errors) => (errors[key] ? "border-red" : "border-line-strong");

  const errorText = (key: keyof Errors) =>
    errors[key] ? (
      <span id={`${id}-${key}-error`} className="text-[13px] font-medium text-red md:text-sm">
        {errors[key]}
      </span>
    ) : null;

  if (sentLink) {
    return (
      <div role="status" className="flex flex-col items-center gap-3 px-1 py-6 text-center md:gap-4 md:px-4 md:py-12">
        <Image src="/brand/logo.svg" alt="" width={96} height={96} className="size-[72px] object-contain md:size-24" />
        <h2 ref={successRef} tabIndex={-1} className="font-display text-2xl font-bold focus:outline-none md:text-[32px]">
          وصلت رسالتك، شكراً!
        </h2>
        <p className="max-w-[420px] text-[15px] leading-[1.7] text-body md:text-[17px] md:leading-[1.8]">
          سنردّ عليك في أقرب وقت. <span lang="zh">谢谢</span>، نتمنّى لك يوماً مليئاً بالبركة.
        </p>
        <p className="text-sm text-muted">
          لم تُفتح نافذة واتساب؟{" "}
          <a href={sentLink} target="_blank" rel="noopener noreferrer" className="font-semibold text-red underline underline-offset-4 hover:text-red-deep">
            افتحها من هنا
          </a>
        </p>
        <button
          type="button"
          onClick={reset}
          className="min-h-12 rounded-full border-[1.5px] border-ink px-6 text-[15px] font-semibold text-ink hover:border-red hover:text-red"
        >
          إرسال رسالة أخرى
        </button>
      </div>
    );
  }

  return (
    <form ref={formRef} noValidate onSubmit={submit} className="flex flex-col gap-3.5 md:gap-5">
      <div className="flex flex-col gap-1.5">
        <h2 className="font-display text-2xl font-bold md:text-[32px]">أرسل لنا رسالة</h2>
        <p className="text-sm text-muted md:text-[15px]">
          الحقول المعلّمة بـ * مطلوبة. عند الإرسال تُفتح محادثة واتساب مع المتجر وفيها رسالتك جاهزة.
        </p>
      </div>

      <div className="grid gap-3.5 sm:grid-cols-2 md:gap-4">
        <div className="flex flex-col gap-1.5 md:gap-2">
          <label htmlFor={`${id}-name`} className="text-sm font-semibold md:text-[15px]">
            الاسم <span aria-hidden="true">*</span>
          </label>
          <input type="text" autoComplete="name" placeholder="اسمك" className={`${inputBase} ${borderFor("name")} min-h-12 md:min-h-[52px]`} {...fieldProps("name")} />
          {errorText("name")}
        </div>
        <div className="flex flex-col gap-1.5 md:gap-2">
          <label htmlFor={`${id}-phone`} className="text-sm font-semibold md:text-[15px]">
            رقم الهاتف <span aria-hidden="true">*</span>
          </label>
          <input
            type="tel"
            dir="ltr"
            inputMode="tel"
            autoComplete="tel"
            placeholder="+000 000 0000"
            className={`${inputBase} ${borderFor("phone")} min-h-12 text-right md:min-h-[52px]`}
            {...fieldProps("phone")}
          />
          {errorText("phone")}
        </div>
      </div>

      <div className="flex flex-col gap-1.5 md:gap-2">
        <label htmlFor={`${id}-subject`} className="text-sm font-semibold md:text-[15px]">
          موضوع الرسالة
        </label>
        <select
          id={`${id}-subject`}
          name="subject"
          value={fields.subject}
          onChange={set("subject")}
          className={`${inputBase} border-line-strong min-h-12 px-3 md:min-h-[52px] md:px-3.5`}
        >
          {subjects.map((s) => (
            <option key={s}>{s}</option>
          ))}
        </select>
      </div>

      <div className="flex flex-col gap-1.5 md:gap-2">
        <label htmlFor={`${id}-message`} className="text-sm font-semibold md:text-[15px]">
          رسالتك <span aria-hidden="true">*</span>
        </label>
        <textarea
          rows={5}
          placeholder="اكتب رسالتك هنا…"
          className={`${inputBase} ${borderFor("message")} resize-y py-3 leading-[1.6] md:py-3.5 md:leading-[1.7]`}
          {...fieldProps("message")}
        />
        {errorText("message")}
      </div>

      <button
        type="submit"
        className="inline-flex min-h-[52px] items-center justify-center gap-2.5 rounded-full bg-red px-8 text-base font-bold text-white hover:bg-red-deep md:min-h-[54px] md:self-start md:text-[17px]"
      >
        إرسال الرسالة
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="hidden md:block">
          <path d="M15 6l-6 6 6 6" />
        </svg>
      </button>
    </form>
  );
}
