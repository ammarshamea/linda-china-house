"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useRef, useState, useTransition } from "react";
import { deleteCategory } from "@/app/[lang]/admin/actions";
import type { Lang } from "@/i18n/config";
import { admin } from "@/i18n/messages/admin";
import { mediaUrl, type CategoryRow } from "@/lib/catalog";
import { errorText } from "./errors";
import { btn, inputClass, Status } from "./ui";

type Row = CategoryRow & { count: number; cover: string | null };

export default function CategoryList({ lang, categories }: { lang: Lang; categories: Row[] }) {
  const t = admin[lang];
  const c = t.categories;
  const router = useRouter();
  const dialog = useRef<HTMLDialogElement>(null);
  const [target, setTarget] = useState<Row | null>(null);
  const [moveTo, setMoveTo] = useState(0);
  const [error, setError] = useState("");
  const [pending, start] = useTransition();
  const name = (r: CategoryRow) => (lang === "ar" ? r.name_ar : r.name_zh);
  const others = target ? categories.filter((r) => r.id !== target.id) : [];

  function askDelete(r: Row) {
    setError("");
    if (r.count === 0) {
      if (!confirm(c.deleteConfirm(name(r)))) return;
      start(async () => {
        const res = await deleteCategory(r.id, null);
        if (!res.ok) setError(errorText(t, res.error));
        router.refresh();
      });
      return;
    }
    setTarget(r);
    setMoveTo(categories.find((x) => x.id !== r.id)?.id ?? 0);
    dialog.current?.showModal();
  }

  function confirmMove() {
    if (!target || !moveTo) return;
    start(async () => {
      const res = await deleteCategory(target.id, moveTo);
      if (!res.ok) return setError(errorText(t, res.error));
      dialog.current?.close();
      setTarget(null);
      router.refresh();
    });
  }

  return (
    <>
      {error && <Status kind="error">{error}</Status>}
      {categories.length === 0 ? (
        <p className="rounded-3xl border border-dashed border-line-strong bg-white p-10 text-center text-muted">{c.empty}</p>
      ) : (
        <ul className="grid gap-3 md:grid-cols-2">
          {categories.map((r) => (
            <li key={r.id} className="flex items-center gap-3 rounded-2xl border border-line bg-white p-3">
              <span className="relative size-16 flex-none overflow-hidden rounded-xl bg-tile">
                <Image src={mediaUrl(r.image ?? r.cover)} alt="" fill sizes="64px" className="object-cover" />
              </span>
              <Link href={`/${lang}/admin/categories/${r.id}`} className="flex min-w-0 flex-1 flex-col text-ink hover:text-red">
                <strong className="truncate text-[15px]">{name(r)}</strong>
                <span className="text-[13px] text-muted">
                  {c.count(r.count)} · #{r.sort}
                </span>
              </Link>
              <Link href={`/${lang}/admin/categories/${r.id}`} className={btn.ghost}>
                {t.common.edit}
              </Link>
              <button type="button" className={`${btn.ghost} text-red-deep`} onClick={() => askDelete(r)} disabled={pending}>
                {t.common.delete}
              </button>
            </li>
          ))}
        </ul>
      )}

      <dialog
        ref={dialog}
        onClose={() => setTarget(null)}
        className="m-auto w-[min(92vw,460px)] rounded-3xl border border-line bg-white p-0 text-ink backdrop:bg-black/40"
      >
        {target && (
          <div className="flex flex-col gap-4 p-6">
            <h2 className="font-display text-xl font-bold">{c.deleteTitle}</h2>
            <p className="leading-7 text-body">{c.hasProducts(name(target), target.count)}</p>
            {others.length === 0 ? (
              <Status kind="error">{c.noOther}</Status>
            ) : (
              <label className="flex flex-col gap-1.5">
                <span className="text-sm font-semibold">{c.moveTo}</span>
                <select className={inputClass} value={moveTo} onChange={(e) => setMoveTo(Number(e.target.value))}>
                  {others.map((o) => (
                    <option key={o.id} value={o.id}>
                      {name(o)}
                    </option>
                  ))}
                </select>
              </label>
            )}
            {error && <Status kind="error">{error}</Status>}
            <div className="flex flex-wrap gap-2.5">
              {others.length > 0 && (
                <button type="button" className={btn.primary} onClick={confirmMove} disabled={pending || !moveTo}>
                  {pending ? t.common.deleting : c.moveAndDelete}
                </button>
              )}
              <button type="button" className={btn.secondary} onClick={() => dialog.current?.close()}>
                {t.common.cancel}
              </button>
            </div>
          </div>
        )}
      </dialog>
    </>
  );
}
