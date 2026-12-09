import Image from "next/image";
import Link from "next/link";
import { localePath, type Lang } from "@/i18n/config";
import { common } from "@/i18n/messages/common";
import Accent from "./Accent";

type Props = {
  lang: Lang;
  title: string;
  /** Short decorative word in the other language, shown after the title. */
  accent: string;
  crumb: string;
  /** Intro shown from the md breakpoint up. */
  intro: string;
  /** Shorter intro for phones; falls back to `intro`. */
  introShort?: string;
};

/** Sand-coloured page banner with breadcrumb, used by the listing pages. */
export default function PageHero({ lang, title, accent, crumb, intro, introShort }: Props) {
  const t = common[lang];
  return (
    <section className="relative overflow-hidden bg-sand">
      <Image
        src="/brand/logo.svg"
        alt=""
        width={360}
        height={360}
        className="pointer-events-none absolute -top-[70px] end-[60px] hidden size-[360px] object-contain opacity-[0.08] md:block"
      />
      <div className="relative mx-auto flex max-w-[1280px] flex-col gap-2 px-5 pb-7 pt-6 md:gap-3.5 md:px-12 md:pb-14 md:pt-12">
        <nav aria-label={t.breadcrumb}>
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
        <h1 className="font-display text-[34px] font-bold leading-[1.3] md:text-[52px]">
          {title}{" "}
          <span className="text-[22px] text-red md:text-[32px]">
            · <Accent lang={lang}>{accent}</Accent>
          </span>
        </h1>
        {introShort ? (
          <>
            <p className="text-[15px] leading-[1.7] text-body md:hidden">{introShort}</p>
            <p className="hidden max-w-[640px] text-lg leading-[1.8] text-body md:block">{intro}</p>
          </>
        ) : (
          <p className="max-w-[640px] text-[15px] leading-[1.7] text-body md:text-lg md:leading-[1.8]">{intro}</p>
        )}
      </div>
    </section>
  );
}
