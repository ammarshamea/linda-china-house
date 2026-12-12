"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";
import { deleteProduct, saveProduct } from "@/app/[lang]/admin/actions";
import type { Lang } from "@/i18n/config";
import { admin } from "@/i18n/messages/admin";
import type { ProductInput } from "@/lib/admin/types";
import type { CategoryRow, ProductRow } from "@/lib/catalog";
import { errorText } from "./errors";
import ImageUploader from "./ImageUploader";
import { BilingualInput, btn, Card, Field, inputClass, Status, Toggle } from "./ui";

type Props = { lang: Lang; product: ProductRow | null; categories: CategoryRow[]; nextSort: number };

const empty = (categoryId: number, sort: number): ProductInput => ({
  slug: "",
  category_id: categoryId,
  name_ar: "",
  name_zh: "",
  desc_ar: "",
  desc_zh: "",
  price: 0,
  weight_ar: "",
  weight_zh: "",
  origin_ar: "الصين",
  origin_zh: "中国",
  images: [],
  in_stock: true,
  featured: false,
  is_new: true,
  best_seller: false,
  sort,
  variant_group: null,
  flavor_ar: null,
  flavor_zh: null,
  swatch: null,
});

export default function ProductForm({ lang, product, categories, nextSort }: Props) {
  const t = admin[lang];
  const p = t.products;
  const router = useRouter();
  const [form, setForm] = useState<ProductInput>(() => (product ? { ...product } : empty(categories[0]?.id ?? 0, nextSort)));
  const [error, setError] = useState<{ code: string; field?: string } | null>(null);
  const [saved, setSaved] = useState(false);
  const [pending, start] = useTransition();
  const set = <K extends keyof ProductInput>(key: K, value: ProductInput[K]) => {
    setForm((f) => ({ ...f, [key]: value }));
    setSaved(false);
  };
  const fieldError = (field: string) => (error?.field === field ? errorText(t, error.code) : undefined);

  function submit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    start(async () => {
      const res = await saveProduct({ ...form, id: product?.id });
      if (!res.ok) {
        setError({ code: res.error, field: res.field });
        if (res.field) document.getElementById(`f-${res.field.replace("_", "-")}`)?.focus();
        return;
      }
      setSaved(true);
      if (!product && res.id) router.replace(`/${lang}/admin/products/${res.id}`);
      else router.refresh();
    });
  }

  function remove() {
    if (!product || !confirm(p.deleteConfirm(lang === "ar" ? product.name_ar : product.name_zh))) return;
    start(async () => {
      const res = await deleteProduct(product.id);
      if (res.ok) router.replace(`/${lang}/admin/products`);
      else setError({ code: res.error });
    });
  }

  const labels = { arabic: t.common.arabic, chinese: t.common.chinese };

  return (
    <form onSubmit={submit} className="flex flex-col gap-5 pb-28">
      <Card>
        <div className="flex flex-col gap-5">
          <BilingualInput
            id="f-name"
            label={p.name}
            labels={labels}
            required
            value={{ ar: form.name_ar, zh: form.name_zh }}
            onChange={(v) => setForm((f) => ({ ...f, name_ar: v.ar, name_zh: v.zh }))}
            error={{ ar: fieldError("name_ar"), zh: fieldError("name_zh") }}
          />
          <BilingualInput
            id="f-desc"
            label={p.desc}
            labels={labels}
            multiline
            value={{ ar: form.desc_ar, zh: form.desc_zh }}
            onChange={(v) => setForm((f) => ({ ...f, desc_ar: v.ar, desc_zh: v.zh }))}
          />
          <div className="grid gap-4 md:grid-cols-2">
            <Field label={p.price} hint={p.priceHint} htmlFor="f-price">
              <input
                id="f-price"
                type="number"
                inputMode="numeric"
                min={0}
                step={1}
                dir="ltr"
                className={inputClass}
                value={Number.isFinite(form.price) ? form.price : 0}
                onChange={(e) => set("price", Math.max(0, Math.round(Number(e.target.value) || 0)))}
              />
            </Field>
            <Field label={p.category} htmlFor="f-category-id" error={fieldError("category_id")}>
              <select id="f-category-id" className={inputClass} value={form.category_id} onChange={(e) => set("category_id", Number(e.target.value))}>
                {categories.map((c) => (
                  <option key={c.id} value={c.id}>
                    {lang === "ar" ? c.name_ar : c.name_zh}
                  </option>
                ))}
              </select>
            </Field>
          </div>
          <BilingualInput
            id="f-weight"
            label={p.weight}
            labels={labels}
            placeholder={p.weightPlaceholder}
            value={{ ar: form.weight_ar, zh: form.weight_zh }}
            onChange={(v) => setForm((f) => ({ ...f, weight_ar: v.ar, weight_zh: v.zh }))}
          />
          <BilingualInput
            id="f-origin"
            label={p.origin}
            labels={labels}
            value={{ ar: form.origin_ar, zh: form.origin_zh }}
            onChange={(v) => setForm((f) => ({ ...f, origin_ar: v.ar, origin_zh: v.zh }))}
          />
        </div>
      </Card>

      <Card title={t.images.title} text={t.images.hint}>
        <ImageUploader t={t} folder="products" value={form.images} onChange={(v) => set("images", v)} />
      </Card>

      <Card title={p.options}>
        <div className="grid gap-3 sm:grid-cols-2">
          <Toggle label={form.in_stock ? p.inStock : p.soldOut} checked={form.in_stock} onChange={(v) => set("in_stock", v)} />
          <Toggle label={p.featured} checked={form.featured} onChange={(v) => set("featured", v)} />
          <Toggle label={p.isNew} checked={form.is_new} onChange={(v) => set("is_new", v)} />
          <Toggle label={p.bestSeller} checked={form.best_seller} onChange={(v) => set("best_seller", v)} />
        </div>
        <div className="mt-5 grid gap-4 md:grid-cols-2">
          <Field label={t.common.order} hint={t.common.orderHint} htmlFor="f-sort">
            <input
              id="f-sort"
              type="number"
              inputMode="numeric"
              step={1}
              dir="ltr"
              className={inputClass}
              value={form.sort}
              onChange={(e) => set("sort", Math.round(Number(e.target.value) || 0))}
            />
          </Field>
          <Field label={p.slug} hint={p.slugHint} htmlFor="f-slug" error={fieldError("slug")}>
            <input id="f-slug" dir="ltr" className={inputClass} value={form.slug} onChange={(e) => set("slug", e.target.value.toLowerCase())} />
          </Field>
        </div>
      </Card>

      <details className="rounded-3xl border border-line bg-white p-5 md:p-7" open={!!form.variant_group}>
        <summary className="cursor-pointer font-display text-lg font-bold">{p.variants}</summary>
        <p className="mt-2 text-sm text-muted">{p.variantsHint}</p>
        <div className="mt-4 grid gap-4 md:grid-cols-3">
          <Field label={p.group} htmlFor="f-group">
            <input id="f-group" dir="ltr" className={inputClass} value={form.variant_group ?? ""} onChange={(e) => set("variant_group", e.target.value || null)} />
          </Field>
          <Field label={`${p.flavor} (${t.common.arabic})`} htmlFor="f-flavor-ar">
            <input id="f-flavor-ar" dir="rtl" lang="ar" className={inputClass} value={form.flavor_ar ?? ""} onChange={(e) => set("flavor_ar", e.target.value || null)} />
          </Field>
          <Field label={`${p.flavor} (${t.common.chinese})`} htmlFor="f-flavor-zh">
            <input id="f-flavor-zh" dir="ltr" lang="zh-CN" className={inputClass} value={form.flavor_zh ?? ""} onChange={(e) => set("flavor_zh", e.target.value || null)} />
          </Field>
          <Field label={p.swatch} htmlFor="f-swatch">
            <input id="f-swatch" type="color" className="h-11 w-20 cursor-pointer rounded-xl border border-line-strong bg-white p-1" value={form.swatch ?? "#C8070A"} onChange={(e) => set("swatch", e.target.value)} />
          </Field>
        </div>
      </details>

      {/* Sticky action bar */}
      <div className="fixed inset-x-0 bottom-0 z-30 border-t border-line bg-white/95 backdrop-blur md:start-64">
        <div className="mx-auto flex max-w-5xl flex-wrap items-center gap-3 px-4 py-3 md:px-8">
          <button type="submit" className={btn.primary} disabled={pending}>
            {pending ? t.common.saving : t.common.save}
          </button>
          <Link href={`/${lang}/admin/products`} className={btn.secondary}>
            {t.common.back}
          </Link>
          {product && (
            <Link href={`/${lang}/products/${product.slug}`} target="_blank" className={btn.ghost}>
              {p.view}
            </Link>
          )}
          <span className="flex-1" />
          {saved && <Status kind="ok">{t.common.saved}</Status>}
          {error && !error.field && <Status kind="error">{errorText(t, error.code)}</Status>}
          {product && (
            <button type="button" className={btn.danger} onClick={remove} disabled={pending}>
              {t.common.delete}
            </button>
          )}
        </div>
      </div>
    </form>
  );
}
