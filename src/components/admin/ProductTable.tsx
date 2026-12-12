"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useMemo, useOptimistic, useState, useTransition } from "react";
import { deleteProduct, setProductFlag } from "@/app/[lang]/admin/actions";
import type { Lang } from "@/i18n/config";
import { admin } from "@/i18n/messages/admin";
import { formatPrice, mediaUrl, type CategoryRow, type ProductRow } from "@/lib/catalog";
import { btn, inputClass } from "./ui";

type Flag = "in_stock" | "featured" | "is_new" | "best_seller";

export default function ProductTable({ lang, products, categories }: { lang: Lang; products: ProductRow[]; categories: CategoryRow[] }) {
  const t = admin[lang];
  const p = t.products;
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState(0);
  const [pending, start] = useTransition();
  const [rows, applyFlag] = useOptimistic(products, (state, change: { id: number; field: Flag; value: boolean }) =>
    state.map((r) => (r.id === change.id ? { ...r, [change.field]: change.value } : r)),
  );
  const catName = useMemo(() => new Map(categories.map((c) => [c.id, lang === "ar" ? c.name_ar : c.name_zh])), [categories, lang]);

  const q = query.trim().toLowerCase();
  const shown = rows.filter(
    (r) =>
      (!category || r.category_id === category) &&
      (!q || r.name_ar.toLowerCase().includes(q) || r.name_zh.toLowerCase().includes(q) || r.slug.includes(q)),
  );

  const flip = (r: ProductRow, field: Flag) =>
    start(async () => {
      applyFlag({ id: r.id, field, value: !r[field] });
      await setProductFlag(r.id, field, !r[field]);
      router.refresh();
    });

  const remove = (r: ProductRow) => {
    if (!confirm(p.deleteConfirm(lang === "ar" ? r.name_ar : r.name_zh))) return;
    start(async () => {
      await deleteProduct(r.id);
      router.refresh();
    });
  };

  const chip = (on: boolean, label: string, onClick: () => void, tone: "green" | "red" | "gold") => (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={on}
      disabled={pending}
      className={`rounded-full border px-2.5 py-1 text-xs font-semibold transition-colors ${
        on
          ? tone === "green"
            ? "border-[#1F8A4C] bg-[#E6F2EA] text-[#1F6B3A]"
            : tone === "gold"
              ? "border-gold bg-[#FBF1DD] text-[#7A5A12]"
              : "border-red bg-red-soft text-red-deep"
          : "border-line-strong bg-white text-muted hover:border-ink"
      }`}
    >
      {label}
    </button>
  );

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-col gap-3 sm:flex-row">
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={p.searchPlaceholder}
          aria-label={t.common.search}
          className={`${inputClass} sm:max-w-xs`}
        />
        <select value={category} onChange={(e) => setCategory(Number(e.target.value))} aria-label={p.category} className={`${inputClass} sm:max-w-56`}>
          <option value={0}>{t.common.all}</option>
          {categories.map((c) => (
            <option key={c.id} value={c.id}>
              {catName.get(c.id)}
            </option>
          ))}
        </select>
      </div>

      {shown.length === 0 ? (
        <p className="rounded-3xl border border-dashed border-line-strong bg-white p-10 text-center text-muted">
          {products.length ? p.noMatch : p.empty}
        </p>
      ) : (
        <ul className="flex flex-col gap-2.5">
          {shown.map((r) => {
            const name = lang === "ar" ? r.name_ar : r.name_zh;
            return (
              <li key={r.id} className="flex flex-col gap-3 rounded-2xl border border-line bg-white p-3 md:flex-row md:items-center md:gap-4">
                <Link href={`/${lang}/admin/products/${r.id}`} className="flex min-w-0 flex-1 items-center gap-3 text-ink hover:text-red">
                  <span className="relative size-16 flex-none overflow-hidden rounded-xl bg-tile">
                    <Image src={mediaUrl(r.images[0])} alt="" fill sizes="64px" className="object-cover" />
                  </span>
                  <span className="flex min-w-0 flex-col">
                    <strong className="truncate text-[15px]">{name}</strong>
                    <span className="truncate text-[13px] text-muted">
                      {catName.get(r.category_id)} · {formatPrice(r.price, lang)} · #{r.sort}
                    </span>
                  </span>
                </Link>
                <div className="flex flex-wrap items-center gap-1.5">
                  {chip(r.in_stock, r.in_stock ? p.inStock : p.soldOut, () => flip(r, "in_stock"), r.in_stock ? "green" : "red")}
                  {chip(r.featured, p.featured, () => flip(r, "featured"), "gold")}
                  {chip(r.is_new, p.isNew, () => flip(r, "is_new"), "gold")}
                  {chip(r.best_seller, p.bestSeller, () => flip(r, "best_seller"), "gold")}
                </div>
                <div className="flex gap-1.5">
                  <Link href={`/${lang}/admin/products/${r.id}`} className={btn.ghost}>
                    {t.common.edit}
                  </Link>
                  <button type="button" onClick={() => remove(r)} className={`${btn.ghost} text-red-deep`} disabled={pending}>
                    {t.common.delete}
                  </button>
                </div>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
