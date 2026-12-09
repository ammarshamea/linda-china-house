import Image from "next/image";
import Link from "next/link";
import { localePath, type Lang } from "@/i18n/config";
import { productTexts } from "@/i18n/messages/products";

/** Red "can't find it?" banner shown under the product listing. */
export default function ContactCta({ lang }: { lang: Lang }) {
  const t = productTexts[lang].contactCta;
  return (
    <section className="mx-auto max-w-[1280px] px-5 pb-16 md:px-12 md:pb-[104px]">
      <div className="relative flex flex-col items-start gap-5 overflow-hidden rounded-[24px] bg-red-deep px-6 py-8 text-white md:flex-row md:flex-wrap md:items-center md:justify-between md:gap-6 md:rounded-[32px] md:px-14 md:py-12">
        <Image
          src="/brand/logo-white.png"
          alt=""
          width={300}
          height={300}
          className="pointer-events-none absolute -end-10 -top-[60px] size-[220px] object-contain opacity-[0.08] md:size-[300px]"
        />
        <div className="relative flex flex-col gap-2">
          <h2 className="font-display text-[26px] font-bold md:text-[34px]">{t.title}</h2>
          <p className="text-[15px] leading-relaxed text-[#FBE9E4] md:text-[17px]">{t.text}</p>
        </div>
        <Link
          href={localePath(lang, "/contact")}
          className="relative inline-flex min-h-12 items-center rounded-full bg-white px-7 py-3.5 font-bold text-red-deep hover:bg-porcelain hover:text-red"
        >
          {t.button}
        </Link>
      </div>
    </section>
  );
}
