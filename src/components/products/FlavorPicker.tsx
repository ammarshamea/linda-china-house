import Link from "next/link";
import { localePath, type Lang } from "@/i18n/config";
import { productTexts } from "@/i18n/messages/products";
import type { Product } from "@/lib/catalog";

/** Flavor switcher: each option links to the sibling product's own page. */
export default function FlavorPicker({ lang, product, variants }: { lang: Lang; product: Product; variants: Product[] }) {
  if (variants.length < 2) return null;
  return (
    <div role="group" aria-labelledby="flavor-label" className="flex flex-col gap-2.5 md:gap-3">
      <span id="flavor-label" className="text-sm font-semibold md:text-[15px]">
        {productTexts[lang].product.flavor}<span className="font-medium text-muted">{product.flavor}</span>
      </span>
      <div className="flex flex-wrap gap-2 md:gap-2.5">
        {variants.map((v) => {
          const on = v.id === product.id;
          return (
            <Link
              key={v.id}
              href={localePath(lang, `/products/${v.slug}`)}
              scroll={false}
              aria-current={on ? "page" : undefined}
              className={`inline-flex min-h-11 items-center gap-2 rounded-full border-[1.5px] pe-3.5 ps-2 text-sm font-semibold text-ink transition-colors md:min-h-12 md:gap-2.5 md:pe-[18px] md:ps-2.5 md:text-[15px] ${
                on ? "border-red bg-red-soft" : "border-line-strong bg-white hover:border-red"
              }`}
            >
              <span
                aria-hidden="true"
                className="size-6 rounded-full border-2 border-white shadow-[0_0_0_1px_var(--color-line-strong)] md:size-7"
                style={{ background: v.swatch }}
              />
              {v.flavor}
            </Link>
          );
        })}
      </div>
    </div>
  );
}
