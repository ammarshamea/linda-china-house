"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";
import { saveCategory } from "@/app/[lang]/admin/actions";
import type { Lang } from "@/i18n/config";
import { admin } from "@/i18n/messages/admin";
import type { CategoryInput } from "@/lib/admin/types";
import type { CategoryRow } from "@/lib/catalog";
import { errorText } from "./errors";
import ImageUploader from "./ImageUploader";
import { BilingualInput } from "./BilingualInput";
import { btn, Card, Field, inputClass, Status } from "./ui";

export default function CategoryForm({ lang, category, nextSort }: { lang: Lang; category: CategoryRow | null; nextSort: number }) {
  const t = admin[lang];
  const c = t.categories;
  const router = useRouter();
  const [form, setForm] = useState<CategoryInput>(() =>
    category ? { ...category } : { slug: "", name_ar: "", name_zh: "", desc_ar: "", desc_zh: "", image: null, sort: nextSort },
  );
  const [error, setError] = useState<{ code: string; field?: string } | null>(null);
  const [saved, setSaved] = useState(false);
  const [pending, start] = useTransition();
  const fieldError = (field: string) => (error?.field === field ? errorText(t, error.code) : undefined);
  const labels = { arabic: t.common.arabic, chinese: t.common.chinese };

  function submit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    start(async () => {
      const res = await saveCategory({ ...form, id: category?.id });
      if (!res.ok) return setError({ code: res.error, field: res.field });
      setSaved(true);
      router.push(`/${lang}/admin/categories`);
      router.refresh();
    });
  }

  return (
    <form onSubmit={submit} className="flex flex-col gap-5">
      <Card>
        <div className="flex flex-col gap-5">
          <BilingualInput
            id="c-name"
            label={c.name}
            labels={labels}
            required
            value={{ ar: form.name_ar, zh: form.name_zh }}
            onChange={(v) => setForm((f) => ({ ...f, name_ar: v.ar, name_zh: v.zh }))}
            error={{ ar: fieldError("name_ar"), zh: fieldError("name_zh") }}
          />
          <BilingualInput
            id="c-desc"
            label={c.desc}
            labels={labels}
            multiline
            value={{ ar: form.desc_ar, zh: form.desc_zh }}
            onChange={(v) => setForm((f) => ({ ...f, desc_ar: v.ar, desc_zh: v.zh }))}
          />
          <div className="grid gap-4 md:grid-cols-2">
            <Field label={t.common.order} hint={t.common.orderHint} htmlFor="c-sort">
              <input
                id="c-sort"
                type="number"
                inputMode="numeric"
                dir="ltr"
                className={inputClass}
                value={form.sort}
                onChange={(e) => setForm((f) => ({ ...f, sort: Math.round(Number(e.target.value) || 0) }))}
              />
            </Field>
            <Field label={c.slug} hint={t.products.slugHint} htmlFor="c-slug" error={fieldError("slug")}>
              <input id="c-slug" dir="ltr" className={inputClass} value={form.slug} onChange={(e) => setForm((f) => ({ ...f, slug: e.target.value.toLowerCase() }))} />
            </Field>
          </div>
        </div>
      </Card>
      <Card title={c.image} text={c.imageHint}>
        <ImageUploader t={t} folder="categories" max={1} value={form.image ? [form.image] : []} onChange={(v) => setForm((f) => ({ ...f, image: v[0] ?? null }))} />
      </Card>
      <div className="flex flex-wrap items-center gap-3">
        <button type="submit" className={btn.primary} disabled={pending}>
          {pending ? t.common.saving : t.common.save}
        </button>
        <Link href={`/${lang}/admin/categories`} className={btn.secondary}>
          {t.common.back}
        </Link>
        {saved && <Status kind="ok">{t.common.saved}</Status>}
        {error && !error.field && <Status kind="error">{errorText(t, error.code)}</Status>}
      </div>
    </form>
  );
}
