import Image from "next/image";
import Link from "next/link";
import AnimatedEmoji from "@/components/motion/AnimatedEmoji";
import { categoryEmoji } from "@/components/motion/emoji";
import { localePath } from "@/i18n/config";
import { home } from "@/i18n/messages/home";
import { getCatalog } from "@/i18n/server";
import { Eyebrow } from "./Accent";
import SectionHeading from "./SectionHeading";

export default async function CategoryStrip() {
  const { lang, categories, countLabel } = await getCatalog();
  const t = home[lang].categories;
  return (
    <section id="categories" aria-labelledby="home-cats" className="mx-auto max-w-[1280px] pb-2 pt-12 md:px-12 md:pb-8 md:pt-[104px]">
      <div className="mb-5 flex flex-wrap items-end justify-between gap-4 px-5 md:mb-10 md:px-0">
        <SectionHeading eyebrow={<Eyebrow {...t.eyebrow} />} id="home-cats">
          {t.title}
        </SectionHeading>
        <Link
          href={localePath(lang, "/products")}
          className="group hidden min-h-11 items-center gap-1.5 font-semibold text-red hover:text-red-deep md:inline-flex"
        >
          {t.all}
          <span aria-hidden="true" className="lch-nudge inline-block rtl:rotate-180">
            →
          </span>
        </Link>
      </div>

      {/* Each category: a gold ring draws itself, the photo opens from its centre, and the category's
          own animated emoji plays in turn. Hover: the ring turns red, the photo leans in, the emoji replays. */}
      <ul
        data-reveal="circles"
        className="flex gap-3.5 overflow-x-auto px-5 pb-3 pt-1.5 md:px-0 lg:grid lg:grid-cols-[repeat(auto-fit,minmax(130px,1fr))] lg:gap-6 lg:overflow-visible lg:pb-0"
      >
        {categories.map((c, i) => {
          const emoji = categoryEmoji(c.slug);
          return (
            <li key={c.slug} data-r="item" className="w-[92px] flex-none md:w-[120px] lg:w-auto">
              <Link
                href={localePath(lang, `/products?category=${c.slug}`)}
                className="group flex flex-col items-center gap-2 text-center text-ink md:gap-3.5"
              >
                <span className="relative block aspect-square w-full">
                  <svg aria-hidden="true" viewBox="0 0 100 100" className="pointer-events-none absolute -inset-[4px] size-[calc(100%+8px)] overflow-visible" fill="none">
                    <circle
                      data-r="ring"
                      cx="50"
                      cy="50"
                      r="49"
                      pathLength={1}
                      strokeWidth="1.1"
                      className="lch-draw -rotate-90 stroke-gold transition-[stroke] duration-300 [transform-origin:50%_50%] group-hover:stroke-red"
                    />
                  </svg>
                  <span
                    data-r="disc"
                    className="relative block size-full overflow-hidden rounded-full border-4 border-white bg-tile transition-transform duration-500 ease-[var(--ease-out)] group-active:scale-95 lg:border-[6px]"
                  >
                    <Image
                      src={c.image}
                      alt=""
                      fill
                      sizes="(min-width: 1024px) 160px, (min-width: 768px) 120px, 92px"
                      className="object-cover object-[50%_60%] transition-transform duration-700 ease-[var(--ease-out)] group-hover:scale-[1.12]"
                    />
                  </span>
                  {emoji && (
                    <span className="absolute -bottom-0.5 -inset-e-0.5 grid size-8 place-items-center rounded-full bg-white shadow-[0_6px_14px_-6px_rgba(110,30,20,0.45)] transition-transform duration-300 ease-[var(--ease-out)] group-hover:-translate-y-1 md:size-10 lg:size-12">
                      <AnimatedEmoji name={emoji} play="once" delay={0.5 + i * 0.12} className="size-5 md:size-7 lg:size-8" />
                    </span>
                  )}
                </span>
                <span data-r="text" className="flex flex-col gap-0.5">
                  <strong className="text-[13px] leading-snug transition-colors group-hover:text-red md:text-[17px]">{c.name}</strong>
                  <span className="hidden text-[13px] text-muted md:block">{countLabel(c.count)}</span>
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
