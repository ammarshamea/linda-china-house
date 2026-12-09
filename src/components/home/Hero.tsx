import Image from "next/image";
import Link from "next/link";
import { localePath } from "@/i18n/config";
import { home } from "@/i18n/messages/home";
import { getCatalog } from "@/i18n/server";
import { formatPrice, img } from "@/lib/data";
import { Accent } from "./Accent";
import { heroProductId } from "./content";

const shadow = "shadow-[0_12px_30px_-12px_rgba(110,30,20,0.4)]";

export default async function Hero() {
  const { lang, categories, productById, products } = await getCatalog();
  const t = home[lang].hero;
  const hero = productById(heroProductId);

  return (
    <section className="overflow-hidden bg-sand">
      <div className="mx-auto flex max-w-[1280px] flex-col gap-[18px] px-5 pb-11 pt-8 md:px-12 md:pb-20 md:pt-14 lg:flex-row lg:items-center lg:gap-14 lg:pb-[88px] lg:pt-[72px]">
        {/* Text column. On phones its children join the outer column so the photo can sit between them. */}
        <div className="contents lg:flex lg:min-w-0 lg:flex-1 lg:flex-col lg:gap-6">
          <div className="order-1 flex flex-col gap-[18px] lg:order-none lg:gap-6">
            <span className="self-start rounded-full border border-[#E8D3BC] bg-white px-3.5 py-1.5 text-[13px] font-semibold text-red-deep md:px-4 md:py-2 md:text-sm">
              {t.badge.text} · <Accent lang={lang}>{t.badge.accent}</Accent>
            </span>
            <h1 className="font-display text-[38px] font-bold leading-[1.3] md:text-[52px] lg:text-[64px] lg:leading-[1.25]">
              {t.title}
              <br />
              <span className="text-red">{t.titleHighlight}</span>
            </h1>
            <p className="max-w-[520px] text-base leading-[1.8] text-body md:text-[19px]">
              <span className="md:hidden">{t.leadShort}</span>
              <span className="hidden md:inline">{t.leadLong}</span>
            </p>
          </div>

          <div className="order-3 flex flex-col gap-2.5 md:flex-row md:flex-wrap md:gap-3.5 lg:order-none lg:mt-2">
            <Link
              href={localePath(lang, "/products")}
              className="flex min-h-[52px] items-center justify-center gap-2.5 rounded-full bg-red px-7 text-base font-semibold text-white hover:bg-red-deep hover:text-white md:text-[17px]"
            >
              {t.browse}
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="hidden md:block ltr:rotate-180">
                <path d="M15 6l-6 6 6 6" />
              </svg>
            </Link>
            <a
              href="#visit"
              className="flex min-h-[52px] items-center justify-center rounded-full border-[1.5px] border-ink px-[26px] text-base font-semibold text-ink hover:bg-ink hover:text-white md:text-[17px]"
            >
              {t.visit}
            </a>
          </div>

          <dl className="order-4 mt-5 hidden gap-8 border-t border-line-strong pt-6 text-[15px] text-body md:flex lg:order-none">
            {[
              { value: products.length, label: t.stats.products },
              { value: categories.length, label: t.stats.categories },
              { value: "100%", label: t.stats.original },
            ].map((s) => (
              <div key={s.label} className="flex flex-col-reverse gap-0.5">
                <dt>{s.label}</dt>
                <dd className="font-display text-[26px] font-bold text-ink">{s.value}</dd>
              </div>
            ))}
          </dl>
        </div>

        {/* Photo */}
        <div className="relative order-2 mb-2 mt-4 flex justify-center lg:order-none lg:my-0 lg:min-w-0 lg:flex-1">
          <div className="relative aspect-square w-[290px] max-w-full md:w-[420px] lg:w-[500px]">
            <div aria-hidden="true" className="absolute -inset-3 rounded-full border-2 border-gold opacity-55 lg:-inset-[18px]" />
            <div className="absolute inset-0 overflow-hidden rounded-full bg-[#EBD6BF] lg:shadow-[0_30px_60px_-30px_rgba(110,30,20,0.45)]">
              <Image
                src={img(hero.id)}
                alt={hero.name}
                fill
                sizes="(min-width: 1024px) 500px, (min-width: 768px) 420px, 290px"
                loading="eager"
                fetchPriority="high"
                className="object-cover object-[50%_62%]"
              />
            </div>
            <div
              aria-hidden="true"
              className={`absolute bottom-0 -inset-e-2.5 flex size-[76px] items-center justify-center rounded-full bg-white lg:bottom-2 lg:-inset-e-2 lg:size-[120px] ${shadow}`}
            >
              <Image src="/brand/logo.svg" alt="" width={88} height={88} className="size-14 object-contain lg:size-[88px]" />
            </div>
            <Link
              href={localePath(lang, `/products/${hero.slug}`)}
              className={`absolute -inset-s-5 top-10 hidden flex-col gap-0.5 rounded-2xl bg-white px-4 py-3 text-ink hover:text-red lg:flex ${shadow}`}
            >
              <span className="text-xs text-muted">{t.bestSeller}</span>
              <span className="text-[15px] font-semibold">{t.bestSellerName}</span>
              <span dir="ltr" className="text-start font-bold text-red rtl:text-right">
                {formatPrice(hero.price)}
              </span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
