"use client";

import { useId, useLayoutEffect, useRef, useSyncExternalStore } from "react";
import { useSearchParams } from "next/navigation";
import AnimatedEmoji from "@/components/motion/AnimatedEmoji";
import { categoryEmoji } from "@/components/motion/emoji";
import { Flip, gsap, MQ } from "@/components/motion/gsap";
import { DUR, EASE } from "@/components/motion/tokens";
import ProductCard from "@/components/ProductCard";
import Pagination, { paginate } from "@/components/Pagination";
import { useCatalog, useTheme } from "@/i18n/client";
import { productTexts } from "@/i18n/messages/products";
import { PER_PAGE_NARROW, PER_PAGE_WIDE, PRODUCT_CARD_SIZES, PRODUCT_GRID, SORTS, type Sort } from "./listing";

const WIDE = "(min-width: 768px)";

function subscribe(onChange: () => void) {
  const mq = window.matchMedia(WIDE);
  mq.addEventListener("change", onChange);
  return () => mq.removeEventListener("change", onChange);
}

/** True on screens >= 768px. The server (and hydration) assume a wide screen. */
function useIsWide() {
  return useSyncExternalStore(
    subscribe,
    () => window.matchMedia(WIDE).matches,
    () => true,
  );
}

const parseSort = (v: string | null): Sort => (v === "asc" || v === "desc" ? v : "default");

type UrlUpdate = { category?: string | null; sort?: Sort; page?: number };

/** Writes the listing state to the query string without a server round trip. */
function pushUrl({ category, sort, page }: UrlUpdate) {
  const q = new URLSearchParams(window.location.search);
  const set = (key: string, value: string | null | undefined) => (value ? q.set(key, value) : q.delete(key));
  if (category !== undefined) set("category", category);
  if (sort !== undefined) set("sort", sort === "default" ? null : sort);
  set("page", page && page > 1 ? String(page) : null);
  const qs = q.toString();
  window.history.pushState(null, "", qs ? `?${qs}` : window.location.pathname);
}

export default function ProductBrowser() {
  const params = useSearchParams();
  const { lang, categories, categoryBySlug, products, productsIn } = useCatalog();
  const theme = useTheme();
  const t = productTexts[lang].browser;
  const category = categoryBySlug(params.get("category") ?? "")?.slug ?? null;
  const sort = parseSort(params.get("sort"));
  const requestedPage = Number.parseInt(params.get("page") ?? "1", 10) || 1;
  const perPage = useIsWide() ? PER_PAGE_WIDE : PER_PAGE_NARROW;
  const gridRef = useRef<HTMLElement>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const flipState = useRef<Flip.FlipState | null>(null);
  const sortId = useId();

  // Filtering, sorting and paging: cards that stay glide to their new place, new ones settle in.
  // The positions are recorded just before the URL changes, then animated from after React re-renders.
  const recordPositions = () => {
    const list = listRef.current;
    if (list && window.matchMedia(MQ.motion).matches) flipState.current = Flip.getState(list.querySelectorAll("[data-flip-id]"));
  };
  useLayoutEffect(() => {
    const state = flipState.current;
    const list = listRef.current;
    if (!state || !list) return;
    const frame = requestAnimationFrame(() => (flipState.current = null));
    const flip = Flip.from(state, {
      targets: list.querySelectorAll("[data-flip-id]"),
      duration: DUR.editorial,
      ease: EASE.inOut,
      stagger: 0.015,
      onEnter: (els) =>
        gsap.fromTo(
          els,
          { opacity: 0, y: 18, scale: 0.94 },
          { opacity: 1, y: 0, scale: 1, duration: DUR.component, ease: EASE.out, stagger: 0.035, clearProps: "opacity,transform" },
        ),
    });
    return () => {
      cancelAnimationFrame(frame);
      flip.progress(1).kill();
    };
  }, [category, sort, requestedPage]);

  const filtered = category ? productsIn(category) : products;
  const sorted =
    sort === "default" ? filtered : [...filtered].sort((a, b) => (sort === "asc" ? a.price - b.price : b.price - a.price));
  const { page, pageCount, shown, from, to } = paginate(sorted, requestedPage, perPage);

  const showing = t.showing(from, to, sorted.length);
  const totalShort = t.countShort(sorted.length);

  const chips = [
    { slug: null, label: t.all, count: products.length },
    ...categories.map((c) => ({ slug: c.slug, label: c.name, count: productsIn(c.slug).length })),
  ];

  const goToPage = (n: number) => {
    recordPositions();
    pushUrl({ page: n });
    gridRef.current?.scrollIntoView({ block: "start" });
  };

  return (
    <>
      <section aria-label={t.sectionLabel} className="mx-auto max-w-[1280px] px-5 md:px-12 md:pt-10">
        <div className="flex flex-col md:gap-5 md:border-b md:border-line md:pb-6">
          <div
            role="group"
            aria-label={t.filterLabel}
            className="-mx-5 flex gap-2 overflow-x-auto px-5 pb-1.5 pt-[18px] [scrollbar-width:none] md:mx-0 md:flex-wrap md:gap-2.5 md:overflow-visible md:p-0"
          >
            {chips.map((c) => {
              const on = c.slug === category;
              const emoji = categoryEmoji(c.slug);
              return (
                <button
                  key={c.slug ?? "all"}
                  type="button"
                  aria-pressed={on}
                  onClick={() => {
                    recordPositions();
                    pushUrl({ category: c.slug, page: 1 });
                  }}
                  className={`lch-press inline-flex min-h-11 flex-none items-center gap-2 whitespace-nowrap rounded-full border-[1.5px] px-4 text-sm font-semibold transition-colors md:px-[18px] md:text-[15px] ${
                    on ? "border-red bg-red text-white" : "border-line-strong bg-white text-ink hover:border-red hover:text-red"
                  }`}
                >
                  {emoji && <AnimatedEmoji name={emoji} play="hover" size={20} />}
                  {c.label}
                  <span className="text-xs font-medium opacity-80">{c.count}</span>
                </button>
              );
            })}
          </div>

          <div className="flex items-center justify-between gap-4 pb-1 pt-3 text-sm text-muted md:order-first md:flex-wrap md:p-0 md:text-[15px]">
            <p aria-live="polite">
              <span className="md:hidden">
                {totalShort.num && <strong className="text-ink">{totalShort.num}</strong>} {totalShort.word}
              </span>
              <span className="hidden md:inline">
                {showing.before}
                <strong className="text-ink">{showing.range}</strong>
                {showing.after}
              </span>
            </p>
            <div className="flex items-center gap-1.5 md:gap-2.5">
              <label htmlFor={sortId} className="text-body">
                {t.sortLabel}
                <span className="hidden md:inline">{t.sortLabelMore}</span>
              </label>
              <select
                id={sortId}
                value={sort}
                onChange={(e) => {
                  recordPositions();
                  pushUrl({ sort: parseSort(e.target.value), page: 1 });
                }}
                className="min-h-11 rounded-[10px] border-[1.5px] border-line-strong bg-white px-2.5 text-sm text-ink md:rounded-xl md:px-3.5 md:text-[15px]"
              >
                {SORTS.map((s) => (
                  <option key={s} value={s}>
                    {t.sorts[s]}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>
      </section>

      <section
        ref={gridRef}
        aria-labelledby="products-grid-title"
        className="mx-auto max-w-[1280px] scroll-mt-24 px-5 pb-8 pt-4 md:scroll-mt-28 md:px-12 md:pb-[104px] md:pt-7"
      >
        <h2 id="products-grid-title" className="sr-only">
          {category ? categoryBySlug(category)?.name : t.allProducts}
        </h2>
        <ul ref={listRef} className={PRODUCT_GRID}>
          {shown.map((p) => (
            <li key={p.id} data-flip-id={p.id}>
              <ProductCard product={p} lang={lang} theme={theme} sizes={PRODUCT_CARD_SIZES} />
            </li>
          ))}
        </ul>
        <Pagination page={page} pageCount={pageCount} onChange={goToPage} className="mt-8 md:mt-14" />
      </section>
    </>
  );
}
