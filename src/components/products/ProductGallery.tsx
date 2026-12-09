import Image from "next/image";
import Link from "next/link";
import { localePath, type Lang } from "@/i18n/config";
import { productTexts } from "@/i18n/messages/products";
import { img, type Product } from "@/lib/data";

type Props = { lang: Lang; product: Product; variants: Product[]; badge?: string };

/** Large product photo, with flavor thumbnails (beside it on desktop, under it on phones). */
export default function ProductGallery({ lang, product, variants, badge }: Props) {
  return (
    <div className="flex w-full min-w-0 flex-col-reverse gap-3 md:mx-auto md:max-w-[600px] md:flex-row md:gap-4 lg:mx-0 lg:max-w-none lg:flex-[1_1_520px]">
      {variants.length > 1 && (
        <ul aria-label={productTexts[lang].product.flavorImages} className="flex flex-none justify-center gap-2.5 md:flex-col md:justify-start md:gap-3.5">
          {variants.map((v) => {
            const on = v.id === product.id;
            return (
              <li key={v.id}>
                <Link
                  href={localePath(lang, `/products/${v.slug}`)}
                  scroll={false}
                  aria-label={v.name}
                  aria-current={on ? "page" : undefined}
                  className={`relative block h-20 w-16 overflow-hidden rounded-[14px] border-2 bg-tile transition-colors md:h-[110px] md:w-[88px] md:rounded-2xl ${
                    on ? "border-red" : "border-line-strong hover:border-red"
                  }`}
                >
                  <Image src={img(v.id)} alt="" fill sizes="88px" className="object-cover" />
                </Link>
              </li>
            );
          })}
        </ul>
      )}
      <div className="relative aspect-[4/5] min-w-0 flex-1 overflow-hidden rounded-[26px] bg-tile md:rounded-[32px]">
        <Image
          src={img(product.id)}
          alt={product.name}
          fill
          preload
          sizes="(min-width: 1280px) 560px, (min-width: 1024px) 45vw, (min-width: 768px) 80vw, 100vw"
          className="object-cover"
        />
        {badge && (
          <span className="absolute start-4 top-4 rounded-full bg-red px-3 py-1.5 text-xs font-semibold text-white md:start-5 md:top-5 md:px-3.5 md:py-[7px] md:text-[13px]">
            {badge}
          </span>
        )}
      </div>
    </div>
  );
}
