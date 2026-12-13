import Link from "next/link";
import ProductCard from "@/components/ProductCard";
import { localePath } from "@/i18n/config";
import { home } from "@/i18n/messages/home";
import { getCatalog } from "@/i18n/server";
import { getActiveTheme } from "@/lib/db";
import { Eyebrow } from "./Accent";
import SectionHeading from "./SectionHeading";

export default async function Featured() {
  const [{ lang, products }, theme] = await Promise.all([getCatalog(), getActiveTheme()]);
  const t = home[lang].featured;
  const items = products.filter((p) => p.featured).slice(0, 8);
  if (!items.length) return null;
  return (
    <section aria-labelledby="home-featured" className="mx-auto max-w-[1280px] px-5 pb-14 pt-10 md:px-12 md:pb-28 md:pt-[88px]">
      <div className="mb-5 flex items-end justify-between gap-4 md:mb-10">
        <SectionHeading eyebrow={<Eyebrow {...t.eyebrow} />} id="home-featured" emoji="sparklingHeart">
          {t.title}
          <span className="hidden md:inline">{t.titleMore}</span>
        </SectionHeading>
        <Link
          href={localePath(lang, "/products")}
          className="lch-press inline-flex min-h-11 flex-none items-center text-[15px] font-semibold text-red hover:text-red-deep md:rounded-full md:border-[1.5px] md:border-ink md:px-[22px] md:text-base md:text-ink md:hover:bg-ink md:hover:text-white"
        >
          {t.viewAll}
        </Link>
      </div>

      <ul data-reveal="cards" className="grid grid-cols-2 gap-x-3 gap-y-6 md:grid-cols-3 md:gap-x-6 md:gap-y-8 lg:grid-cols-4">
        {items.map((p, i) => (
          <li key={p.id} data-r="item" className={i >= 6 ? "hidden lg:block" : undefined}>
            <ProductCard product={p} lang={lang} theme={theme} sizes="(min-width: 1024px) 280px, (min-width: 768px) 30vw, 45vw" />
          </li>
        ))}
      </ul>
    </section>
  );
}
