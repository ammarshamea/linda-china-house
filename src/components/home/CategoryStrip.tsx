import Image from "next/image";
import Link from "next/link";
import { localePath } from "@/i18n/config";
import { home } from "@/i18n/messages/home";
import { getCatalog } from "@/i18n/server";
import { img } from "@/lib/data";
import { Eyebrow } from "./Accent";
import SectionHeading from "./SectionHeading";

export default async function CategoryStrip() {
  const { lang, categories, countLabel, productsIn } = await getCatalog();
  const t = home[lang].categories;
  return (
    <section id="categories" aria-labelledby="home-cats" className="mx-auto max-w-[1280px] pb-2 pt-12 md:px-12 md:pb-8 md:pt-[104px]">
      <div className="mb-5 flex flex-wrap items-end justify-between gap-4 px-5 md:mb-10 md:px-0">
        <SectionHeading eyebrow={<Eyebrow lang={lang} {...t.eyebrow} />} id="home-cats">
          {t.title}
        </SectionHeading>
        <Link
          href={localePath(lang, "/products")}
          className="hidden min-h-11 items-center gap-1.5 font-semibold text-red hover:text-red-deep md:inline-flex"
        >
          {t.all}
          <span aria-hidden="true" className="inline-block rtl:rotate-180">
            →
          </span>
        </Link>
      </div>

      <ul className="flex gap-3.5 overflow-x-auto px-5 pb-2 md:px-0 lg:grid lg:grid-cols-7 lg:gap-6 lg:overflow-visible lg:pb-0">
        {categories.map((c) => (
          <li key={c.slug} className="w-[92px] flex-none md:w-[120px] lg:w-auto">
            <Link
              href={localePath(lang, `/products?category=${c.slug}`)}
              className="group flex flex-col items-center gap-2 text-center text-ink md:gap-3.5"
            >
              <span className="relative block aspect-square w-full overflow-hidden rounded-full border-4 border-white bg-tile shadow-[0_0_0_1.5px_var(--color-line-strong)] transition-shadow group-hover:shadow-[0_0_0_2px_var(--color-red)] lg:border-[6px]">
                <Image
                  src={img(c.cover)}
                  alt=""
                  fill
                  sizes="(min-width: 1024px) 160px, (min-width: 768px) 120px, 92px"
                  className="object-cover object-[50%_60%] transition-transform duration-300 group-hover:scale-105"
                />
              </span>
              <span className="flex flex-col gap-0.5">
                <strong className="text-[13px] leading-snug group-hover:text-red md:text-[17px]">{c.name}</strong>
                <span className="hidden text-[13px] text-muted md:block">{countLabel(productsIn(c.slug).length)}</span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
