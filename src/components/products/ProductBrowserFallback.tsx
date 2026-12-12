"use client";

import ProductCard from "@/components/ProductCard";
import type { Lang } from "@/i18n/config";
import { productTexts } from "@/i18n/messages/products";
import { useCatalog, useTheme } from "@/i18n/client";
import { PER_PAGE_WIDE, PRODUCT_CARD_SIZES, PRODUCT_GRID } from "./listing";

/** Prerendered stand-in for the listing until the URL filters are read on the client. */
export default function ProductBrowserFallback({ lang }: { lang: Lang }) {
  const { products } = useCatalog();
  const theme = useTheme();
  return (
    <>
      <div className="mx-auto max-w-[1280px] px-5 md:px-12 md:pt-10" aria-hidden="true">
        <div className="flex flex-col md:gap-5 md:border-b md:border-line md:pb-6">
          <div className="flex gap-2 overflow-hidden pb-1.5 pt-[18px] md:gap-2.5 md:p-0">
            {Array.from({ length: 8 }, (_, i) => (
              <span key={i} className="h-11 w-24 flex-none animate-pulse rounded-full bg-tile md:w-32" />
            ))}
          </div>
          <div className="flex items-center justify-between pb-1 pt-3 md:order-first md:p-0">
            <span className="h-5 w-40 animate-pulse rounded-full bg-tile" />
            <span className="h-11 w-36 animate-pulse rounded-xl bg-tile md:w-48" />
          </div>
        </div>
      </div>
      <section aria-label={productTexts[lang].browser.allProducts} className="mx-auto max-w-[1280px] px-5 pb-8 pt-4 md:px-12 md:pb-[104px] md:pt-7">
        <ul className={PRODUCT_GRID}>
          {products.slice(0, PER_PAGE_WIDE).map((p) => (
            <li key={p.id}>
              <ProductCard product={p} lang={lang} theme={theme} sizes={PRODUCT_CARD_SIZES} />
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
