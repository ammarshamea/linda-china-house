"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState, useTransition } from "react";
import { deleteCategory, reorderCategories } from "@/app/[lang]/admin/actions";
import type { Lang } from "@/i18n/config";
import { admin } from "@/i18n/messages/admin";
import { mediaUrl, type CategoryRow } from "@/lib/catalog";
import { errorText } from "./errors";
import { btn, inputClass, Status } from "./ui";

type Row = CategoryRow & { count: number; cover: string | null };
type SaveState = "idle" | "saving" | "saved" | "error";

function move<T>(list: T[], from: number, to: number) {
  const next = [...list];
  const [item] = next.splice(from, 1);
  next.splice(to, 0, item);
  return next;
}

export default function CategoryList({ lang, categories }: { lang: Lang; categories: Row[] }) {
  const t = admin[lang];
  const c = t.categories;
  const router = useRouter();
  const dialog = useRef<HTMLDialogElement>(null);
  const [items, setItems] = useState(categories);
  const [source, setSource] = useState(categories);
  const [target, setTarget] = useState<Row | null>(null);
  const [moveTo, setMoveTo] = useState(0);
  const [error, setError] = useState("");
  const [save, setSave] = useState<SaveState>("idle");
  const [announce, setAnnounce] = useState("");
  const [dragging, setDragging] = useState<number | null>(null);
  const [flash, setFlash] = useState<number | null>(null);
  const [pending, start] = useTransition();
  const timer = useRef<number | undefined>(undefined);
  const run = useRef(0);
  const focusAfter = useRef<string | null>(null);
  const dragFrom = useRef(-1);

  // New data from the server (after adding or deleting) replaces the local order.
  if (source !== categories) {
    setSource(categories);
    setItems(categories);
  }

  useEffect(() => () => window.clearTimeout(timer.current), []);
  useEffect(() => {
    if (!focusAfter.current) return;
    document.getElementById(focusAfter.current)?.focus();
    focusAfter.current = null;
  });

  const name = (r: CategoryRow) => (lang === "ar" ? r.name_ar : r.name_zh);
  const otherName = (r: CategoryRow) => (lang === "ar" ? r.name_zh : r.name_ar);
  const others = target ? items.filter((r) => r.id !== target.id) : [];

  function persist(next: Row[]) {
    window.clearTimeout(timer.current);
    setSave("saving");
    const mine = ++run.current;
    timer.current = window.setTimeout(async () => {
      const res = await reorderCategories(next.map((r) => r.id));
      if (mine !== run.current) return;
      setSave(res.ok ? "saved" : "error");
      if (!res.ok) setError(errorText(t, res.error));
    }, 650);
  }

  function reorder(from: number, to: number, opts: { focus?: string } = {}) {
    if (to < 0 || to >= items.length || from === to) return;
    const next = move(items, from, to);
    const moved = next[to];
    setItems(next);
    setError("");
    setFlash(moved.id);
    setAnnounce(c.moved(name(moved), to + 1, next.length));
    if (opts.focus) focusAfter.current = opts.focus;
    persist(next);
  }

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
    setMoveTo(items.find((x) => x.id !== r.id)?.id ?? 0);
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
      {items.length > 1 && (
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#D4A13C]/35 bg-[#FFF8EA] px-4 py-3">
          <p className="flex items-center gap-2.5 text-sm leading-6 text-body">
            <span aria-hidden="true" className="grid size-7 flex-none place-items-center rounded-full bg-white text-[#9A6B12] shadow-[inset_0_0_0_1px_rgba(212,161,60,0.4)]">
              <GripIcon className="size-4" />
            </span>
            {c.reorder}
          </p>
          <SaveBadge state={save} t={t} />
        </div>
      )}
      <p className="sr-only" aria-live="polite">
        {announce}
      </p>
      {error && <Status kind="error">{error}</Status>}

      {items.length === 0 ? (
        <p className="rounded-3xl border border-dashed border-line-strong bg-white p-10 text-center text-muted">{c.empty}</p>
      ) : (
        <ol className="flex flex-col gap-2.5" onDragOver={(e) => dragging !== null && e.preventDefault()}>
          {items.map((r, i) => (
            <li
              key={r.id}
              draggable
              onDragStart={(e) => {
                setDragging(r.id);
                dragFrom.current = i;
                e.dataTransfer.effectAllowed = "move";
                e.dataTransfer.setData("text/plain", String(r.id));
              }}
              onDragEnter={() => {
                if (dragging === null || dragging === r.id) return;
                const from = items.findIndex((x) => x.id === dragging);
                if (from >= 0) {
                  setItems(move(items, from, i));
                }
              }}
              onDragOver={(e) => dragging !== null && e.preventDefault()}
              onDrop={(e) => e.preventDefault()}
              onDragEnd={() => {
                const id = dragging;
                setDragging(null);
                if (id === null) return;
                const pos = items.findIndex((x) => x.id === id);
                setFlash(id);
                setAnnounce(c.moved(name(items[pos]), pos + 1, items.length));
                if (pos !== dragFrom.current) persist(items);
              }}
              onAnimationEnd={() => setFlash(null)}
              data-flash={flash === r.id || undefined}
              data-dragging={dragging === r.id || undefined}
              className="group/row relative flex items-center gap-3 rounded-2xl border border-line bg-white p-2.5 pe-3 shadow-[0_10px_28px_-26px_rgba(92,6,8,0.45)] transition-[box-shadow,border-color,opacity] duration-200 hover:border-line-strong hover:shadow-[0_16px_34px_-24px_rgba(92,6,8,0.45)] data-[dragging]:border-dashed data-[dragging]:border-red/40 data-[dragging]:opacity-60 data-[flash]:animate-[lch-row-flash_900ms_ease-out] md:gap-4 md:p-3"
            >
              <span
                aria-hidden="true"
                title={c.dragHandle(name(r))}
                className="hidden cursor-grab touch-none self-stretch rounded-xl px-1 text-muted/60 transition-colors hover:bg-porcelain hover:text-ink active:cursor-grabbing sm:grid sm:place-items-center"
              >
                <GripIcon className="size-5" />
              </span>

              <span className="grid w-9 flex-none place-items-center font-display text-lg font-bold tabular-nums text-[#9A6B12]">
                <span aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
                <span className="sr-only">{c.position(i + 1)}</span>
              </span>

              <span className="relative size-14 flex-none overflow-hidden rounded-xl bg-tile ring-1 ring-black/5 md:size-16">
                <Image src={mediaUrl(r.image ?? r.cover)} alt="" fill sizes="64px" className="object-cover" draggable={false} />
              </span>

              <Link href={`/${lang}/admin/categories/${r.id}`} className="flex min-w-0 flex-1 flex-col gap-0.5 rounded-lg text-ink outline-offset-4 hover:text-red" draggable={false}>
                <strong className="truncate text-[15px] md:text-base">{name(r)}</strong>
                <span className="truncate text-[13px] text-muted" lang={lang === "ar" ? "zh-CN" : "ar"} dir={lang === "ar" ? "ltr" : "rtl"}>
                  {otherName(r)}
                </span>
                <span className="mt-0.5 inline-flex w-fit items-center gap-1 rounded-full bg-porcelain px-2 py-0.5 text-xs font-semibold text-body">
                  {c.count(r.count)}
                </span>
              </Link>

              <div className="flex flex-none items-center gap-1.5">
                <div className="flex flex-col overflow-hidden rounded-xl border border-line md:flex-row" role="group" aria-label={name(r)}>
                  <button
                    id={`cat-up-${r.id}`}
                    type="button"
                    className="grid size-9 place-items-center text-body transition-colors hover:bg-porcelain hover:text-ink disabled:text-muted/30 disabled:hover:bg-transparent md:size-10"
                    onClick={() => reorder(i, i - 1, { focus: i - 1 === 0 ? `cat-down-${r.id}` : `cat-up-${r.id}` })}
                    disabled={i === 0}
                    aria-label={c.moveUp(name(r))}
                  >
                    <ArrowIcon dir="up" />
                  </button>
                  <span aria-hidden="true" className="h-px bg-line md:h-auto md:w-px" />
                  <button
                    id={`cat-down-${r.id}`}
                    type="button"
                    className="grid size-9 place-items-center text-body transition-colors hover:bg-porcelain hover:text-ink disabled:text-muted/30 disabled:hover:bg-transparent md:size-10"
                    onClick={() => reorder(i, i + 1, { focus: i + 1 === items.length - 1 ? `cat-up-${r.id}` : `cat-down-${r.id}` })}
                    disabled={i === items.length - 1}
                    aria-label={c.moveDown(name(r))}
                  >
                    <ArrowIcon dir="down" />
                  </button>
                </div>
                <Link
                  href={`/${lang}/admin/categories/${r.id}`}
                  className="hidden min-h-10 items-center gap-1.5 rounded-full border border-line px-3.5 text-sm font-semibold text-ink transition-colors hover:border-ink sm:inline-flex"
                  draggable={false}
                >
                  <PenIcon />
                  {t.common.edit}
                </Link>
                <button
                  type="button"
                  className="grid size-10 place-items-center rounded-full text-red-deep transition-colors hover:bg-red-soft disabled:opacity-50"
                  onClick={() => askDelete(r)}
                  disabled={pending}
                  aria-label={`${t.common.delete} ${name(r)}`}
                  title={t.common.delete}
                >
                  <TrashIcon />
                </button>
              </div>
            </li>
          ))}
        </ol>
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

function SaveBadge({ state, t }: { state: SaveState; t: (typeof admin)["ar"] }) {
  if (state === "idle" || state === "error") return null;
  return (
    <span role="status" className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold ${state === "saving" ? "bg-white text-body" : "bg-[#E6F2EA] text-[#1F6B3A]"}`}>
      {state === "saving" ? (
        <svg aria-hidden="true" viewBox="0 0 24 24" className="size-3.5 animate-spin motion-reduce:animate-none" fill="none" stroke="currentColor" strokeWidth="2.6">
          <path d="M21 12a9 9 0 1 1-6.2-8.56" strokeLinecap="round" />
        </svg>
      ) : (
        <svg aria-hidden="true" viewBox="0 0 24 24" className="size-3.5" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
          <path d="m5 12 5 5L20 7" />
        </svg>
      )}
      {state === "saving" ? t.categories.orderSaving : t.categories.orderSaved}
    </span>
  );
}

const icon = { fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } as const;

function GripIcon({ className }: { className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className={className} fill="currentColor">
      {[6, 12, 18].map((y) => [9, 15].map((x) => <circle key={`${x}-${y}`} cx={x} cy={y} r="1.6" />))}
    </svg>
  );
}

function ArrowIcon({ dir }: { dir: "up" | "down" }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className={`size-4 ${dir === "down" ? "rotate-180" : ""}`} {...icon} strokeWidth={2.4}>
      <path d="M12 19V5M6 11l6-6 6 6" />
    </svg>
  );
}

function PenIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className="size-4" {...icon}>
      <path d="M4 20h4L19 9a2.8 2.8 0 0 0-4-4L4 16v4Z" />
      <path d="m13.5 6.5 4 4" />
    </svg>
  );
}

function TrashIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className="size-[18px]" {...icon}>
      <path d="M4 7h16M10 11v6M14 11v6M6 7l1 12a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2l1-12M9 7V4h6v3" />
    </svg>
  );
}
