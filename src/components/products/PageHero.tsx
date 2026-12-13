import Image from "next/image";
import Link from "next/link";
import AnimatedEmoji from "@/components/motion/AnimatedEmoji";
import type { EmojiName } from "@/components/motion/emoji";
import { localePath, type Lang } from "@/i18n/config";
import { common } from "@/i18n/messages/common";

type Props = {
  lang: Lang;
  title: string;
  /** Short decorative word in the other language, shown after the title. */
  crumb: string;
  /** Intro shown from the md breakpoint up. */
  intro: string;
  /** Shorter intro for phones; falls back to `intro`. */
  introShort?: string;
  /** Animated emoji at the end of the title. */
  emoji?: EmojiName;
};

/**
 * Sand-coloured page banner with breadcrumb, used by the listing pages. The title is unveiled in
 * reading direction with CSS from the first paint; the 福 watermark turns as the page scrolls.
 */
export default function PageHero({ lang, title, crumb, intro, emoji }: Props) {
  const t = common[lang];
  return (
    <section className="relative overflow-hidden bg-sand">
      <div aria-hidden="true" className="pointer-events-none absolute -top-[70px] end-[60px] hidden size-[360px] md:block">
        <div data-spin="30" className="size-full">
          <Image src="/brand/logo.svg" alt="" width={360} height={360} className="size-full object-contain opacity-[0.08]" />
        </div>
      </div>
      <div className="relative mx-auto flex max-w-[1280px] flex-col gap-2 px-5 pb-7 pt-6 md:gap-3.5 md:px-12 md:pb-14 md:pt-12">
        <nav aria-label={t.breadcrumb} className="lch-enter-up [--d:0s]">
          <ol className="flex flex-wrap gap-1.5 text-[13px] text-muted md:gap-2 md:text-sm">
            <li>
              <Link href={localePath(lang)} className="text-muted hover:text-red">
                {t.nav.home}
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li aria-current="page" className="font-semibold text-ink">
              {crumb}
            </li>
          </ol>
        </nav>
        <h1 className="flex flex-wrap items-center gap-x-3 font-display text-[34px] font-bold leading-[1.3] md:text-[52px]">
          <span className="lch-enter-line inline-block">{title}</span>
          {emoji && (
            <span className="lch-enter-stamp inline-flex [--d:0.5s]">
              <AnimatedEmoji name={emoji} play="once" delay={0.6} className="size-10 md:size-14" />
            </span>
          )}
        </h1>
        <p className="lch-enter-up max-w-[640px] text-[15px] leading-[1.7] text-body md:text-lg md:leading-[1.8]">{intro}</p>
      </div>
    </section>
  );
}
