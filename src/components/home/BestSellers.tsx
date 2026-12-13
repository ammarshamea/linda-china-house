import Image from "next/image";
import Link from "next/link";
import AnimatedEmoji from "@/components/motion/AnimatedEmoji";
import { localePath } from "@/i18n/config";
import { home } from "@/i18n/messages/home";
import { getCatalog } from "@/i18n/server";
import { Eyebrow } from "./Accent";
import SectionHeading from "./SectionHeading";

/** The products marked "best seller" in the dashboard, ranked in catalog order, with the trophy. */
export default async function BestSellers() {
  const { lang, products, formatPrice } = await getCatalog();
  const t = home[lang].bestSellers;
  const items = products.filter((p) => p.bestSeller).slice(0, 3);
  if (!items.length) return null;
  return (
    <section aria-labelledby="home-best" className="mx-auto max-w-[1280px] px-5 pt-12 md:px-12 md:pt-[96px]">
      <div className="mb-5 flex flex-wrap items-end justify-between gap-x-8 gap-y-2 md:mb-10">
        <SectionHeading eyebrow={<Eyebrow {...t.eyebrow} />} id="home-best" emoji="trophy">
          {t.title}
        </SectionHeading>
        <p data-reveal="fade" className="max-w-[360px] text-[15px] leading-[1.8] text-body md:text-base">
          {t.text}
        </p>
      </div>

      <ol data-reveal="cards" className="grid gap-3 md:grid-cols-3 md:gap-6">
        {items.map((p, i) => (
          <li key={p.id} data-r="item">
            <Link
              href={localePath(lang, `/products/${p.slug}`)}
              className="lch-lift group flex items-center gap-4 rounded-[22px] border border-line bg-white p-3 text-ink md:flex-col md:items-stretch md:gap-5 md:rounded-[28px] md:p-4"
            >
              <span data-r="media" className="relative block aspect-square w-[104px] flex-none overflow-hidden rounded-[16px] bg-tile md:w-full md:rounded-[22px]">
                <Image
                  src={p.image}
                  alt={p.name}
                  fill
                  sizes="(min-width: 768px) 380px, 104px"
                  className="object-cover transition-transform duration-700 ease-[var(--ease-out)] group-hover:scale-[1.06]"
                />
                {i === 0 && (
                  <span className="absolute start-2 top-2 grid size-9 place-items-center rounded-full bg-white/95 shadow-sm md:start-3.5 md:top-3.5 md:size-12">
                    <AnimatedEmoji name="goldMedal" play="once" delay={0.9} className="size-6 md:size-8" />
                  </span>
                )}
              </span>
              <span data-r="text" className="flex min-w-0 flex-1 items-end justify-between gap-3 md:px-1 md:pb-1">
                <span className="flex min-w-0 flex-col gap-1">
                  <span className="sr-only">{t.rank(i + 1)}</span>
                  <span aria-hidden="true" dir="ltr" className="font-display text-[28px] font-bold leading-none tabular-nums text-gold md:text-[40px]">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="text-xs font-medium text-red-deep md:text-[13px]">{p.categoryName}</span>
                  <span className="text-[15px] font-semibold leading-snug transition-colors group-hover:text-red md:text-lg">{p.name}</span>
                  <span className="text-base font-bold text-red md:text-[17px]">{formatPrice(p.price)}</span>
                </span>
                <span
                  aria-hidden="true"
                  className="grid size-10 flex-none place-items-center rounded-full bg-red-soft text-red transition-colors duration-300 group-hover:bg-red group-hover:text-white md:size-11"
                >
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lch-nudge ltr:rotate-180">
                    <path d="M15 6l-6 6 6 6" />
                  </svg>
                </span>
              </span>
            </Link>
          </li>
        ))}
      </ol>
    </section>
  );
}
