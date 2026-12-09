import Image from "next/image";
import Link from "next/link";
import { catalog, formatPrice, img, type Product } from "@/lib/data";
import { localePath, type Lang } from "@/i18n/config";

type Props = { product: Product; lang: Lang; sizes?: string };

/** Works in both Server and Client Components: pass the current language. */
export default function ProductCard({ product, lang, sizes = "(min-width: 1024px) 220px, 45vw" }: Props) {
  const category = catalog(lang).categoryBySlug(product.category);
  return (
    <Link href={localePath(lang, `/products/${product.slug}`)} className="group flex flex-col gap-3 text-ink">
      <span className="relative block aspect-[4/5] overflow-hidden rounded-[18px] bg-tile md:rounded-[22px]">
        <Image
          src={img(product.id)}
          alt={product.name}
          fill
          sizes={sizes}
          className="object-cover transition-transform duration-300 group-hover:scale-[1.04]"
        />
      </span>
      <span className="flex flex-col gap-0.5 px-1">
        <span className="text-xs font-medium text-red-deep md:text-[13px]">{category?.name}</span>
        <span className="text-[15px] font-semibold leading-normal group-hover:text-red md:text-base">{product.name}</span>
        <span dir="ltr" className="text-start text-base font-bold text-red rtl:text-right md:text-[17px]">
          {formatPrice(product.price)}
        </span>
      </span>
    </Link>
  );
}
