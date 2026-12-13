"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState, useTransition } from "react";
import { deleteProduct, saveProduct } from "@/app/[lang]/admin/actions";
import { identifyProduct, type IdentifyResult } from "@/app/[lang]/admin/identify-action";
import type { Lang } from "@/i18n/config";
import { admin } from "@/i18n/messages/admin";
import type { ProductInput } from "@/lib/admin/types";
import type { CategoryRow, ProductRow } from "@/lib/catalog";
import { errorText } from "./errors";
import FlavorsEditor from "./FlavorsEditor";
import ImageUploader from "./ImageUploader";
import { BilingualInput } from "./BilingualInput";
import { CameraIcon, CameraInput } from "./CameraCapture";
import { uploadImage } from "./uploadImage";
import { btn, Card, Field, inputClass, Status, Toggle } from "./ui";

type Props = { lang: Lang; product: ProductRow | null; categories: CategoryRow[]; nextSort: number; photo?: string };

const CHINA = { ar: "الصين", zh: "中国" };
const isChina = (ar: string, zh: string) => [ar.trim(), zh.trim()].every((v) => !v || v === CHINA.ar || v === CHINA.zh);

type Ai = { state: "idle" | "uploading" | "reading" | "done" } | { state: "error"; error: string };

/** The fields a photo fills in. Price stays with the owner. */
function fromGuess(res: IdentifyResult) {
  if (!res.ok) return null;
  const g = res.product;
  const china = g.made_in_china || !g.origin_ar;
  return {
    china,
    fields: {
      name_ar: g.name_ar,
      name_zh: g.name_zh,
      desc_ar: g.desc_ar,
      desc_zh: g.desc_zh,
      category_id: g.category_id,
      origin_ar: china ? CHINA.ar : g.origin_ar,
      origin_zh: china ? CHINA.zh : g.origin_zh,
      // The flavour printed on the pack becomes the first one in the list.
      flavors: g.flavor_ar || g.flavor_zh ? [{ ar: g.flavor_ar, zh: g.flavor_zh, color: "#C8070A" }] : [],
    } satisfies Partial<ProductInput>,
  };
}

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
  origin_ar: CHINA.ar,
  origin_zh: CHINA.zh,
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
  flavors: [],
});

export default function ProductForm({ lang, product, categories, nextSort, photo }: Props) {
  const t = admin[lang];
  const p = t.products;
  const cam = p.camera;
  const router = useRouter();
  const [form, setForm] = useState<ProductInput>(() => {
    if (product) return { ...product, flavors: Array.isArray(product.flavors) ? product.flavors : [] };
    const fresh = empty(categories[0]?.id ?? 0, nextSort);
    return photo ? { ...fresh, images: [photo] } : fresh;
  });
  const [china, setChina] = useState(() => isChina(form.origin_ar, form.origin_zh));
  const [ai, setAi] = useState<Ai>({ state: photo ? "reading" : "idle" });
  const [error, setError] = useState<{ code: string; field?: string } | null>(null);
  const [saved, setSaved] = useState(false);
  const [pending, start] = useTransition();
  const set = <K extends keyof ProductInput>(key: K, value: ProductInput[K]) => {
    setForm((f) => ({ ...f, [key]: value }));
    setSaved(false);
  };
  const fieldError = (field: string) => (error?.field === field ? errorText(t, error.code) : undefined);

  /** Puts what the photo told us into the form, then hands the owner the one field left: price. */
  function applyGuess(res: IdentifyResult) {
    const guess = fromGuess(res);
    if (!guess) {
      setAi({ state: "error", error: res.ok ? "identifyFailed" : res.error });
      return;
    }
    setForm((f) => ({ ...f, ...guess.fields }));
    setChina(guess.china);
    setAi({ state: "done" });
    setSaved(false);
    requestAnimationFrame(() => document.getElementById("f-price")?.focus());
  }

  // Arrived from "Add with camera": the photo is uploaded already, read it once.
  useEffect(() => {
    if (!photo) return;
    let live = true;
    identifyProduct({ path: photo }).then(
      (res) => live && applyGuess(res),
      () => live && setAi({ state: "error", error: "identifyFailed" }),
    );
    return () => {
      live = false;
    };
  }, [photo]);

  async function takePhoto(file: File) {
    setAi({ state: "uploading" });
    let path: string;
    try {
      path = await uploadImage(file, "products");
    } catch {
      setAi({ state: "error", error: "upload" });
      return;
    }
    setForm((f) => ({ ...f, images: [path, ...f.images] }));
    setAi({ state: "reading" });
    try {
      applyGuess(await identifyProduct({ path }));
    } catch {
      setAi({ state: "error", error: "identifyFailed" });
    }
  }

  function setMadeInChina(on: boolean) {
    setChina(on);
    setForm((f) => ({ ...f, origin_ar: on ? CHINA.ar : "", origin_zh: on ? CHINA.zh : "" }));
    setSaved(false);
    if (!on) requestAnimationFrame(() => document.getElementById(`f-origin-${lang}`)?.focus());
  }

  function submit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    start(async () => {
      const origin = china ? { origin_ar: CHINA.ar, origin_zh: CHINA.zh } : {};
      const res = await saveProduct({ ...form, ...origin, id: product?.id });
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
      {!product && (
        <section className="relative overflow-hidden rounded-3xl bg-[radial-gradient(120%_140%_at_0%_0%,#5A1512_0%,#2A1714_60%)] p-5 text-white shadow-[0_24px_50px_-34px_rgba(42,23,20,0.9)] md:p-7">
          <div className="flex flex-wrap items-center gap-4 md:gap-5">
            <span aria-hidden="true" className="grid size-14 flex-none place-items-center rounded-2xl bg-white/10 text-[#F6D47C] ring-1 ring-white/15">
              <CameraIcon size={26} />
            </span>
            <div className="flex min-w-[220px] flex-1 flex-col gap-1">
              <h2 className="font-display text-xl font-bold">{cam.title}</h2>
              <p className="text-sm leading-6 text-white/75">{cam.text}</p>
            </div>
            <CameraInput
              label={ai.state === "idle" ? cam.take : cam.retake}
              busy={ai.state === "uploading" || ai.state === "reading"}
              onFile={takePhoto}
              className={`${btn.primary} w-full sm:w-auto`}
            />
          </div>
          <div aria-live="polite" className="empty:hidden">
            {(ai.state === "uploading" || ai.state === "reading") && (
              <div className="mt-5 flex flex-col gap-2">
                <span className="text-sm font-semibold text-white/90">{ai.state === "uploading" ? cam.uploading : cam.reading}</span>
                <span className="relative block h-1 overflow-hidden rounded-full bg-white/15">
                  <span className="lch-scan absolute inset-y-0 w-1/3 rounded-full bg-linear-to-r from-transparent via-[#F6D47C] to-transparent" />
                </span>
              </div>
            )}
            {ai.state === "done" && <p className="mt-4 rounded-xl bg-[#1F8A4C]/25 px-3.5 py-2 text-sm font-semibold text-[#CFF3DC]">{cam.done}</p>}
            {ai.state === "error" && (
              <p className="mt-4 rounded-xl bg-white/10 px-3.5 py-2 text-sm font-semibold text-[#FFD0C8]">
                {cam.errors[ai.error as keyof typeof cam.errors] ?? cam.errors.identifyFailed}
              </p>
            )}
          </div>
        </section>
      )}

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
          <div className="flex flex-col gap-3">
            <Toggle label={p.madeInChina} checked={china} onChange={setMadeInChina} />
            {china ? (
              <p className="px-1 text-[13px] text-muted">{p.madeInChinaHint}</p>
            ) : (
              <div className="lch-reveal">
                <BilingualInput
                  id="f-origin"
                  label={p.origin}
                  labels={labels}
                  required
                  placeholder={p.originPlaceholder}
                  value={{ ar: form.origin_ar, zh: form.origin_zh }}
                  onChange={(v) => setForm((f) => ({ ...f, origin_ar: v.ar, origin_zh: v.zh }))}
                />
              </div>
            )}
          </div>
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

      <Card title={p.flavors.title} text={p.flavors.hint}>
        <FlavorsEditor value={form.flavors} onChange={(v) => set("flavors", v)} t={p.flavors} />
      </Card>

      {/* The older way (separate products linked by a group name): shown only where it is in use. */}
      {form.variant_group !== null && (
      <details className="rounded-3xl border border-line bg-white p-5 md:p-7">
        <summary className="cursor-pointer font-display text-lg font-bold">{p.variants}</summary>
        <p className="mt-2 text-sm text-muted">{p.variantsHint}</p>
        <div className="mt-4 grid gap-4 md:grid-cols-[1fr_auto]">
          <Field label={p.group} htmlFor="f-group">
            <input id="f-group" dir="ltr" className={inputClass} value={form.variant_group ?? ""} onChange={(e) => set("variant_group", e.target.value)} />
          </Field>
          <Field label={p.swatch} htmlFor="f-swatch">
            <input id="f-swatch" type="color" className="h-11 w-20 cursor-pointer rounded-xl border border-line-strong bg-white p-1" value={form.swatch ?? "#C8070A"} onChange={(e) => set("swatch", e.target.value)} />
          </Field>
          <div className="md:col-span-2">
            <BilingualInput
              id="f-flavor"
              label={p.flavor}
              labels={labels}
              value={{ ar: form.flavor_ar ?? "", zh: form.flavor_zh ?? "" }}
              onChange={(v) => setForm((f) => ({ ...f, flavor_ar: v.ar || null, flavor_zh: v.zh || null }))}
            />
          </div>
        </div>
      </details>
      )}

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
