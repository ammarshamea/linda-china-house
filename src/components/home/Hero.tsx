import Image from "next/image";
import Link from "next/link";
import HeroMotion from "@/components/motion/HeroMotion";
import Petals from "@/components/motion/Petals";
import { localePath } from "@/i18n/config";
import { home } from "@/i18n/messages/home";
import { getCatalog } from "@/i18n/server";

const shadow = "shadow-[0_12px_30px_-12px_rgba(110,30,20,0.4)]";

export default async function Hero() {
  const { lang, categories, products, formatPrice } = await getCatalog();
  const t = home[lang].hero;
  // The photo shows the first "most requested" product, otherwise the first featured one.
  const hero = products.find((p) => p.bestSeller) ?? products.find((p) => p.featured) ?? products[0];

  return (
    <HeroMotion className="relative overflow-hidden bg-sand">
      <Petals className="hidden md:block" />
      <div className="relative mx-auto flex max-w-[1280px] flex-col gap-[18px] px-5 pb-11 pt-8 md:px-12 md:pb-20 md:pt-14 lg:flex-row lg:items-center lg:gap-14 lg:pb-[88px] lg:pt-[72px]">
        {/* Text column. On phones its children join the outer column so the photo can sit between them. */}
        <div className="contents lg:flex lg:min-w-0 lg:flex-1 lg:flex-col lg:gap-6">
          <div className="order-1 flex flex-col gap-[18px] lg:order-none lg:gap-6">
            <span
              data-h="badge"
              className="inline-flex items-center gap-2 self-start rounded-full border border-[#E8D3BC] bg-white px-3.5 py-1.5 text-[13px] font-semibold text-red-deep md:px-4 md:py-2 md:text-sm"
            >
              <span aria-hidden="true" className="lch-pulse-dot size-1.5 rounded-full bg-red" />
              {t.badge.text}
            </span>
            <h1 className="font-display text-[38px] font-bold leading-[1.3] md:text-[52px] lg:text-[64px] lg:leading-[1.25]">
              <span data-h="line" className="block w-fit">
                {t.title}
              </span>
              <span data-h="line" className="block w-fit text-red">
                {t.titleHighlight}
              </span>
            </h1>
            <p data-h="lead" className="max-w-[520px] text-base leading-[1.8] text-body md:text-[19px]">
              {t.leadLong}
            </p>
          </div>

          <div className="order-3 flex flex-col gap-2.5 md:flex-row md:flex-wrap md:gap-3.5 lg:order-none lg:mt-2">
            <span data-h="cta" data-magnetic className="flex">
              <Link
                href={localePath(lang, "/products")}
                className="lch-press group flex min-h-[52px] w-full items-center justify-center gap-2.5 rounded-full bg-red px-7 text-base font-semibold text-white shadow-[0_14px_28px_-14px_rgba(200,7,10,0.8)] hover:bg-red-deep hover:text-white md:w-auto md:text-[17px]"
              >
                {t.browse}
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="lch-nudge hidden md:block ltr:rotate-180">
                  <path d="M15 6l-6 6 6 6" />
                </svg>
              </Link>
            </span>
            <span data-h="cta" className="flex">
              <a
                href="#visit"
                className="lch-press flex min-h-[52px] w-full items-center justify-center rounded-full border-[1.5px] border-ink px-[26px] text-base font-semibold text-ink hover:bg-ink hover:text-white md:w-auto md:text-[17px]"
              >
                {t.visit}
              </a>
            </span>
          </div>

          <dl className="order-4 mt-5 hidden gap-8 border-t border-line-strong pt-6 text-[15px] text-body md:flex lg:order-none">
            {[
              { value: products.length, label: t.stats.products, count: true },
              { value: categories.length, label: t.stats.categories, count: true },
              { value: "100%", label: t.stats.original, count: false },
            ].map((s) => (
              <div key={s.label} data-h="stat" className="flex flex-col-reverse gap-0.5">
                <dt>{s.label}</dt>
                <dd className="font-display text-[26px] font-bold tabular-nums text-ink">
                  <span data-h={s.count ? "count" : undefined} data-value={s.count ? s.value : undefined}>
                    {s.value}
                  </span>
                </dd>
              </div>
            ))}
          </dl>
        </div>

        {/* Photo: a round "moon gate" window framed by a gold ring that draws itself in */}
        {hero && (
          <div className="relative order-2 mb-2 mt-4 flex justify-center lg:order-none lg:my-0 lg:min-w-0 lg:flex-1">
            <div data-h="photo-wrap" className="relative aspect-square w-[290px] max-w-full md:w-[420px] lg:w-[500px]">
              <div data-depth="0.35" aria-hidden="true" className="absolute -inset-3 lg:-inset-[18px]">
                <svg viewBox="0 0 100 100" className="absolute inset-0 size-full overflow-visible" fill="none">
                  <circle data-h="ring" cx="50" cy="50" r="49.4" pathLength={1} className="lch-draw" stroke="#B8862F" strokeOpacity="0.6" strokeWidth="0.45" />
                </svg>
                <svg data-h="orbit" viewBox="0 0 100 100" className="absolute -inset-[7%] size-[114%] overflow-visible" fill="none">
                  <circle cx="50" cy="50" r="49" stroke="#B8862F" strokeOpacity="0.35" strokeWidth="0.3" strokeDasharray="0.6 2.4" />
                  {[0, 90, 180, 270].map((a) => (
                    <circle key={a} cx={50 + 49 * Math.cos((a * Math.PI) / 180)} cy={50 + 49 * Math.sin((a * Math.PI) / 180)} r="0.9" fill="#B8862F" fillOpacity="0.7" />
                  ))}
                </svg>
              </div>
              <div
                data-h="photo"
                className="absolute inset-0 overflow-hidden rounded-full bg-[#EBD6BF] lg:shadow-[0_30px_60px_-30px_rgba(110,30,20,0.45)]"
              >
                <Image
                  data-h="photo-img"
                  src={hero.image}
                  alt={hero.name}
                  fill
                  sizes="(min-width: 1024px) 500px, (min-width: 768px) 420px, 290px"
                  loading="eager"
                  fetchPriority="high"
                  className="object-cover object-[50%_62%]"
                />
              </div>
              <div data-depth="0.9" aria-hidden="true" className="absolute bottom-0 -inset-e-2.5 lg:bottom-2 lg:-inset-e-2">
                <div data-h="seal" className={`flex size-[76px] items-center justify-center rounded-full bg-white lg:size-[120px] ${shadow}`}>
                  <Image src="/brand/logo.svg" alt="" width={88} height={88} className="size-14 object-contain lg:size-[88px]" />
                </div>
              </div>
              <div data-depth="1.3" className="absolute -inset-s-5 top-10 hidden lg:block">
                <Link
                  data-h="card"
                  href={localePath(lang, `/products/${hero.slug}`)}
                  className={`flex flex-col gap-0.5 rounded-2xl bg-white px-4 py-3 text-ink hover:text-red ${shadow}`}
                >
                  <span className="text-xs text-muted">{t.bestSeller}</span>
                  <span className="text-[15px] font-semibold">{hero.name}</span>
                  <span dir="ltr" className="text-start font-bold text-red rtl:text-right">
                    {formatPrice(hero.price)}
                  </span>
                </Link>
              </div>
            </div>
          </div>
        )}
      </div>
    </HeroMotion>
  );
}
