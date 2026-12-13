import Image from "next/image";
import Link from "next/link";
import AnimatedEmoji from "@/components/motion/AnimatedEmoji";
import { formatPrice, type Product } from "@/lib/catalog";
import { localePath, type Lang } from "@/i18n/config";
import { productTexts } from "@/i18n/messages/products";
import type { ThemeId } from "@/themes/types";
import { CardDecor } from "@/themes";

type Props = { product: Product; lang: Lang; sizes?: string; theme?: ThemeId };

/**
 * Works in both Server and Client Components: pass the current language.
 * data-r="media" / "text" are the hooks for the "cards" entrance (components/motion/SiteMotion).
 */
export default function ProductCard({ product, lang, sizes = "(min-width: 1024px) 220px, 45vw", theme = "normal" }: Props) {
  const t = productTexts[lang].product;
  return (
    <Link href={localePath(lang, `/products/${product.slug}`)} className="group flex flex-col gap-3 text-ink">
      <span
        data-r="media"
        className="lch-lift relative block aspect-[4/5] overflow-hidden rounded-[18px] bg-tile active:scale-[0.98] md:rounded-[22px]"
      >
        <Image
          src={product.image}
          alt={product.name}
          fill
          sizes={sizes}
          className={`object-cover transition-transform duration-700 ease-[var(--ease-out)] group-hover:scale-[1.06] ${product.inStock ? "" : "opacity-60 grayscale-[35%]"}`}
        />
        {!product.inStock && (
          <span className="absolute start-2.5 top-2.5 rounded-full bg-ink/85 px-2.5 py-1 text-xs font-semibold text-white md:start-3 md:top-3">
            {t.soldOut}
          </span>
        )}
        {product.inStock && product.bestSeller && (
          <span className="absolute bottom-2.5 start-2.5 inline-flex items-center gap-1 rounded-full bg-white/95 py-1 pe-2.5 ps-1.5 text-xs font-semibold text-red-deep shadow-sm md:bottom-3 md:start-3">
            <AnimatedEmoji name="trophy" size={18} />
            {t.bestSeller}
          </span>
        )}
        <CardDecor theme={theme} lang={lang} />
      </span>
      <span data-r="text" className="flex flex-col gap-0.5 px-1">
        <span className="inline-flex items-center gap-1 text-xs font-medium text-red-deep md:text-[13px]">
          {product.category === "spicy" && <AnimatedEmoji name="fire" size={16} />}
          {product.categoryName}
        </span>
        <span className="text-[15px] font-semibold leading-normal transition-colors group-hover:text-red md:text-base">{product.name}</span>
        {product.flavors.length > 1 && (
          <span className="flex items-center gap-1.5 text-xs text-muted">
            <span aria-hidden="true" className="flex -space-x-1 rtl:space-x-reverse">
              {product.flavors.slice(0, 5).map((f, i) => (
                <span key={i} className="size-3.5 rounded-full border-[1.5px] border-white shadow-[0_0_0_1px_var(--color-line-strong)]" style={{ background: f.color }} />
              ))}
            </span>
            {t.flavorsCount(product.flavors.length)}
          </span>
        )}
        <span className="flex items-center justify-between gap-2">
          <span className="text-base font-bold text-red md:text-[17px]">{formatPrice(product.price, lang)}</span>
          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
            className="lch-nudge hidden text-red opacity-0 transition-opacity duration-300 group-hover:opacity-100 md:block ltr:rotate-180"
          >
            <path d="M15 6l-6 6 6 6" />
          </svg>
        </span>
      </span>
    </Link>
  );
}
