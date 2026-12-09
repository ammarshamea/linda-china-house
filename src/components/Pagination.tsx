"use client";

import { useLang } from "@/i18n/client";
import { common } from "@/i18n/messages/common";

type Props = {
  page: number;
  pageCount: number;
  onChange: (page: number) => void;
  className?: string;
};

export default function Pagination({ page, pageCount, onChange, className = "" }: Props) {
  const t = common[useLang()].pagination;
  if (pageCount <= 1) return null;
  const btn =
    "min-h-11 rounded-full border-[1.5px] border-line-strong bg-white px-4 text-[15px] font-semibold text-ink transition-colors hover:border-red hover:text-red disabled:pointer-events-none disabled:opacity-40 md:px-5";
  return (
    <nav aria-label={t.label} className={`flex flex-col items-center gap-3.5 ${className}`}>
      <div className="flex flex-wrap items-center justify-center gap-2">
        <button type="button" className={btn} disabled={page <= 1} onClick={() => onChange(page - 1)}>
          <span aria-hidden="true" className="inline-block rtl:rotate-180">←</span> {t.prev}
        </button>
        {Array.from({ length: pageCount }, (_, i) => i + 1).map((n) => {
          const on = n === page;
          return (
            <button
              key={n}
              type="button"
              onClick={() => onChange(n)}
              aria-current={on ? "page" : undefined}
              aria-label={t.page(n)}
              className={`size-11 rounded-full border-[1.5px] text-[15px] font-bold transition-colors ${
                on ? "border-red bg-red text-white" : "border-line-strong bg-white text-ink hover:border-red hover:text-red"
              }`}
            >
              {n}
            </button>
          );
        })}
        <button type="button" className={btn} disabled={page >= pageCount} onClick={() => onChange(page + 1)}>
          {t.next} <span aria-hidden="true" className="inline-block rtl:rotate-180">→</span>
        </button>
      </div>
      <p className="text-sm text-muted">
        {t.pageOf(page, pageCount)}
      </p>
    </nav>
  );
}

/** Slice helper shared by paginated lists. */
export function paginate<T>(items: T[], page: number, perPage: number) {
  const pageCount = Math.max(1, Math.ceil(items.length / perPage));
  const current = Math.min(Math.max(1, page), pageCount);
  const start = (current - 1) * perPage;
  const shown = items.slice(start, start + perPage);
  return { page: current, pageCount, shown, from: items.length ? start + 1 : 0, to: start + shown.length };
}
