"use client";

import { useRef } from "react";
import type { Flavor } from "@/lib/catalog";
import { btn, inputClass } from "./ui";

export const MAX_FLAVORS = 12;

/** Colours handed to new flavours in turn, so each one starts out distinct. */
const PALETTE = ["#C8070A", "#E9A23B", "#7A4A2B", "#5E9E4F", "#E86A92", "#6B4FA0", "#2F8FB5", "#F2D15C", "#3B2A25", "#F4EDE4"];

type Labels = {
  add: string;
  empty: string;
  nameAr: string;
  nameZh: string;
  color: string;
  remove: (n: number) => string;
  up: string;
  down: string;
  count: (n: number) => string;
  limit: string;
};

const Arrow = ({ up }: { up?: boolean }) => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={up ? "" : "rotate-180"}>
    <path d="M6 15l6-6 6 6" />
  </svg>
);

const iconBtn = "grid size-9 flex-none place-items-center rounded-full text-body transition-colors hover:bg-black/5 disabled:opacity-30 disabled:hover:bg-transparent";

/**
 * The flavours of one product: a colour, an Arabic name and a Chinese name per row.
 * Enter in a name adds the next row; the arrows change the order shown on the site.
 */
export default function FlavorsEditor({ value, onChange, t }: { value: Flavor[]; onChange: (v: Flavor[]) => void; t: Labels }) {
  const list = useRef<HTMLOListElement>(null);
  const full = value.length >= MAX_FLAVORS;
  const patch = (i: number, part: Partial<Flavor>) => onChange(value.map((f, j) => (j === i ? { ...f, ...part } : f)));

  function add() {
    if (full) return;
    const used = new Set(value.map((f) => f.color.toUpperCase()));
    const color = PALETTE.find((c) => !used.has(c)) ?? PALETTE[value.length % PALETTE.length];
    onChange([...value, { ar: "", zh: "", color }]);
    requestAnimationFrame(() => list.current?.querySelector<HTMLInputElement>("li:last-child input[type=text]")?.focus());
  }

  function move(i: number, by: -1 | 1) {
    const j = i + by;
    if (j < 0 || j >= value.length) return;
    const next = [...value];
    [next[i], next[j]] = [next[j], next[i]];
    onChange(next);
  }

  const onEnter = (e: React.KeyboardEvent, i: number) => {
    if (e.key !== "Enter") return;
    e.preventDefault(); // Enter must not save the whole product
    if (i === value.length - 1) add();
    else list.current?.querySelectorAll<HTMLInputElement>("li")[i + 1]?.querySelector<HTMLInputElement>("input[type=text]")?.focus();
  };

  return (
    <div className="flex flex-col gap-4">
      {value.length === 0 ? (
        <p className="rounded-2xl border border-dashed border-line-strong px-4 py-5 text-center text-sm text-muted">{t.empty}</p>
      ) : (
        <ol ref={list} className="flex flex-col gap-2.5">
          {value.map((f, i) => (
            <li key={i} className="lch-reveal flex flex-wrap items-center gap-2 rounded-2xl border border-line bg-[#FBF7F1] p-2.5 sm:flex-nowrap sm:gap-2.5">
              <label className="relative size-11 flex-none cursor-pointer overflow-hidden rounded-full border-2 border-white shadow-[0_0_0_1px_var(--color-line-strong)]" style={{ background: f.color }}>
                <span className="sr-only">{t.color}</span>
                <input type="color" value={f.color} onChange={(e) => patch(i, { color: e.target.value })} className="absolute inset-0 size-full cursor-pointer opacity-0" />
              </label>
              <input
                type="text"
                dir="rtl"
                lang="ar"
                maxLength={40}
                aria-label={t.nameAr}
                placeholder={t.nameAr}
                className={`${inputClass} min-w-0 flex-[1_1_130px]`}
                value={f.ar}
                onChange={(e) => patch(i, { ar: e.target.value })}
                onKeyDown={(e) => onEnter(e, i)}
              />
              <input
                type="text"
                dir="ltr"
                lang="zh"
                maxLength={40}
                aria-label={t.nameZh}
                placeholder={t.nameZh}
                className={`${inputClass} min-w-0 flex-[1_1_130px]`}
                value={f.zh}
                onChange={(e) => patch(i, { zh: e.target.value })}
                onKeyDown={(e) => onEnter(e, i)}
              />
              <span className="ms-auto flex flex-none items-center">
                <button type="button" className={iconBtn} onClick={() => move(i, -1)} disabled={i === 0} aria-label={t.up}>
                  <Arrow up />
                </button>
                <button type="button" className={iconBtn} onClick={() => move(i, 1)} disabled={i === value.length - 1} aria-label={t.down}>
                  <Arrow />
                </button>
                <button type="button" className={`${iconBtn} text-red-deep hover:bg-red-soft`} onClick={() => onChange(value.filter((_, j) => j !== i))} aria-label={t.remove(i + 1)}>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
                    <path d="M6 6l12 12M18 6L6 18" />
                  </svg>
                </button>
              </span>
            </li>
          ))}
        </ol>
      )}
      <div className="flex flex-wrap items-center gap-3">
        <button type="button" className={btn.secondary} onClick={add} disabled={full}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden="true">
            <path d="M12 5v14M5 12h14" />
          </svg>
          {t.add}
        </button>
        <span aria-live="polite" className="text-sm text-muted">
          {full ? t.limit : value.length > 0 ? t.count(value.length) : ""}
        </span>
      </div>
    </div>
  );
}
