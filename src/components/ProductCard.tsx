import Image from "next/image";
import Link from "next/link";
import { formatPrice, type Product } from "@/lib/catalog";
import { localePath, type Lang } from "@/i18n/config";
import { productTexts } from "@/i18n/messages/products";
import type { ThemeId } from "@/themes/types";
import { CardDecor } from "@/themes";

type Props = { product: Product; lang: Lang; sizes?: string; theme?: ThemeId };

/** Works in both Server and Client Components: pass the current language. */
export default function ProductCard({ product, lang, sizes = "(min-width: 1024px) 220px, 45vw", theme = "normal" }: Props) {
  const t = productTexts[lang].product;
  return (
    <Link href={localePath(lang, `/products/${product.slug}`)} className="group flex flex-col gap-3 text-ink">
      <span className="relative block aspect-[4/5] overflow-hidden rounded-[18px] bg-tile md:rounded-[22px]">
        <Image
          src={product.image}
          alt={product.name}
          fill
          sizes={sizes}
          className={`object-cover transition-transform duration-300 group-hover:scale-[1.04] ${product.inStock ? "" : "opacity-60 grayscale-[35%]"}`}
        />
        {!product.inStock && (
          <span className="absolute start-2.5 top-2.5 rounded-full bg-ink/85 px-2.5 py-1 text-xs font-semibold text-white md:start-3 md:top-3">
            {t.soldOut}
          </span>
        )}
        <CardDecor theme={theme} lang={lang} />
      </span>
      <span className="flex flex-col gap-0.5 px-1">
        <span className="text-xs font-medium text-red-deep md:text-[13px]">{product.categoryName}</span>
        <span className="text-[15px] font-semibold leading-normal group-hover:text-red md:text-base">{product.name}</span>
        <span className="text-base font-bold text-red md:text-[17px]">{formatPrice(product.price, lang)}</span>
      </span>
    </Link>
  );
}
