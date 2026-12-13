import Image from "next/image";
import Link from "next/link";
import AnimatedEmoji from "@/components/motion/AnimatedEmoji";
import { categoryEmoji } from "@/components/motion/emoji";
import { localePath, type Lang } from "@/i18n/config";
import { productTexts } from "@/i18n/messages/products";
import { countLabel, type Category } from "@/lib/catalog";

/** Forward chevron: points right in Chinese, left in Arabic. */
const Chevron = ({ size }: { size: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="rtl:rotate-180">
    <path d="M9 6l6 6-6 6" />
  </svg>
);

type CardProps = { lang: Lang; category: Category };

const href = (lang: Lang, c: Category) => localePath(lang, `/products?category=${c.slug}`);
const countOf = (lang: Lang, c: Category) => countLabel(c.count, lang);

function Thumbs({ srcs, className, gap = "gap-2" }: { srcs: string[]; className: string; gap?: string }) {
  return (
    <span className={`flex ${gap}`}>
      {srcs.map((src, i) => (
        <span key={`${src}-${i}`} className={`relative block flex-none overflow-hidden bg-tile ${className}`}>
          <Image src={src} alt="" fill sizes="84px" className="object-cover" />
        </span>
      ))}
    </span>
  );
}

/** The large "most popular category" card at the top of /categories. */
export function FeaturedCategoryCard({ lang, category }: CardProps) {
  const t = productTexts[lang].categoriesPage;
  const count = countOf(lang, category);
  const emoji = categoryEmoji(category.slug);
  return (
    <Link
      href={href(lang, category)}
      className="group flex flex-col gap-6 rounded-[24px] border border-line bg-white p-5 text-ink transition-colors hover:border-line-strong md:flex-row md:flex-wrap md:items-center md:gap-12 md:rounded-[32px] md:px-12 md:py-10"
    >
      <span className="relative size-[220px] flex-none self-center md:size-[340px]">
        <span aria-hidden="true" className="absolute -inset-2.5 rounded-full border-2 border-gold opacity-50 md:-inset-3.5" />
        <span className="absolute inset-0 overflow-hidden rounded-full bg-tile">
          <Image
            src={category.image}
            alt=""
            fill
            preload
            sizes="(min-width: 768px) 340px, 220px"
            className="object-cover object-[50%_60%] transition-transform duration-300 group-hover:scale-[1.04]"
          />
        </span>
      </span>
      <span className="flex min-w-0 flex-col gap-3 md:flex-[1_1_420px] md:gap-3.5">
        <span className="flex flex-wrap items-center gap-3">
          <span className="rounded-full bg-red px-3 py-[5px] text-[13px] font-semibold text-white">{t.featured}</span>
          {emoji && <AnimatedEmoji name={emoji} play="once" delay={0.6} className="size-9 md:size-11" />}
        </span>
        <h2 className="font-display text-[30px] font-bold leading-[1.3] group-hover:text-red md:text-[44px]">{category.name}</h2>
        <span className="max-w-[560px] text-[15px] leading-[1.8] text-body md:text-lg">{category.desc}</span>
        <Thumbs srcs={category.thumbs} gap="gap-2 md:gap-3" className="h-[70px] w-14 rounded-xl md:h-[105px] md:w-[84px] md:rounded-2xl" />
        <span className="mt-1.5 flex flex-wrap items-center gap-4 md:mt-2">
          <span className="inline-flex min-h-12 items-center gap-2 rounded-full bg-red px-6 font-semibold text-white transition-colors group-hover:bg-red-deep">
            {t.browse}
            <span className="lch-nudge inline-flex">
              <Chevron size={18} />
            </span>
          </span>
          <span className="text-sm text-muted md:text-[15px]">{count}</span>
        </span>
      </span>
    </Link>
  );
}

/** Regular category card: compact row on phones, wide card with description from md up. */
export function CategoryCard({ lang, category }: CardProps) {
  const count = countOf(lang, category);
  const emoji = categoryEmoji(category.slug);
  return (
    <Link
      data-r="item"
      href={href(lang, category)}
      className="lch-lift group grid w-full grid-cols-[84px_minmax(0,1fr)_40px] items-center gap-3.5 rounded-[22px] border border-line bg-white p-4 text-ink transition-colors hover:border-line-strong md:grid-cols-[180px_minmax(0,1fr)] md:gap-x-7 md:gap-y-3 md:rounded-[28px] md:p-7"
    >
      <span className="relative size-[84px] overflow-hidden rounded-full border-4 border-porcelain bg-tile shadow-[0_0_0_1.5px_var(--color-line-strong)] md:row-span-2 md:size-[180px] md:border-[6px]">
        <Image
          src={category.image}
          alt=""
          fill
          sizes="(min-width: 768px) 180px, 84px"
          className="object-cover object-[50%_60%] transition-transform duration-700 ease-[var(--ease-out)] group-hover:scale-[1.1]"
        />
      </span>
      <span className="flex min-w-0 flex-col gap-0.5 md:gap-2 md:self-end">
        <h3 className="flex items-center gap-2 font-display text-[21px] font-bold leading-[1.3] transition-colors group-hover:text-red md:text-[28px]">
          {category.name}
          {emoji && <AnimatedEmoji name={emoji} play="hover" className="size-6 md:size-8" />}
        </h3>
        <span className="text-[13px] text-muted md:hidden">{count}</span>
        <span className="hidden text-[15px] leading-[1.7] text-body md:block">{category.desc}</span>
      </span>
      <span aria-hidden="true" className="flex size-10 items-center justify-center rounded-full bg-red-soft text-red md:hidden">
        <Chevron size={18} />
      </span>
      <span className="col-span-3 flex items-center justify-between gap-3 md:col-span-1 md:col-start-2 md:self-start">
        <Thumbs srcs={category.thumbs} className="h-[65px] w-[52px] rounded-[10px] md:h-[60px] md:w-12" />
        <span className="hidden items-center gap-1.5 whitespace-nowrap text-sm font-semibold text-red md:inline-flex">
          {count} <Chevron size={16} />
        </span>
      </span>
    </Link>
  );
}
