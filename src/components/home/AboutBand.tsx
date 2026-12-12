import Image from "next/image";
import Link from "next/link";
import { localePath } from "@/i18n/config";
import { home } from "@/i18n/messages/home";
import { getCatalog } from "@/i18n/server";
import { Eyebrow } from "./Accent";

export default async function AboutBand() {
  const { lang, site, products, productsIn } = await getCatalog();
  const t = home[lang].about;
  // Two lucky decorations next to the story, or any two products if that category is gone.
  const pics = (productsIn("decorations").length >= 2 ? productsIn("decorations") : products).slice(0, 2);
  return (
    <section id="about" aria-labelledby="home-about" className="relative overflow-hidden bg-red-deep text-white">
      <Image
        src="/brand/logo-white.png"
        alt=""
        width={640}
        height={640}
        className="pointer-events-none absolute -inset-e-[120px] -top-[60px] size-[360px] object-contain opacity-[0.07] lg:-inset-e-[140px] lg:-top-20 lg:size-[640px]"
      />
      <div className="relative mx-auto flex max-w-[1280px] flex-col gap-4 px-5 py-14 md:px-12 md:py-20 lg:flex-row lg:items-center lg:gap-16 lg:py-[104px]">
        <div className="flex min-w-0 flex-col gap-4 lg:flex-[1_1_520px] lg:gap-[22px]">
          <span className="text-[13px] font-semibold text-[#F6D9A8] md:text-[15px]">
            <Eyebrow {...t.eyebrow} />
          </span>
          <h2 id="home-about" className="font-display text-[30px] font-bold leading-[1.4] md:text-[38px] lg:text-[46px] lg:leading-[1.35]">
            {t.title}
            <span className="lg:block">{t.titleMore}</span>
          </h2>
          <p className="max-w-[600px] text-base leading-[1.85] text-[#FBE9E4] md:text-lg md:leading-[1.9]">
            {t.leadBefore}
            <span dir="ltr">{site.name}</span>
            {t.leadAfter}
            <span className="hidden md:inline">{t.leadMore}</span>
            {t.leadEnd}
          </p>
          <Link
            href={localePath(lang, "/about")}
            className="hidden min-h-[52px] items-center self-start rounded-full bg-white px-7 text-base font-bold text-red-deep hover:bg-porcelain hover:text-red-deep md:inline-flex"
          >
            {t.cta}
          </Link>
        </div>

        <div className="mt-2 grid min-w-0 grid-cols-2 gap-3 md:gap-5 lg:mt-0 lg:flex-[1_1_420px]">
          {pics.map((p, i) => {
            return (
              <span
                key={p.id}
                className={`relative block aspect-[3/4] overflow-hidden rounded-t-[100px] rounded-b-2xl bg-tile lg:rounded-t-[200px] lg:rounded-b-3xl ${i === 1 ? "mt-8 lg:mt-14" : ""}`}
              >
                <Image src={p.image} alt={p.name} fill sizes="(min-width: 1024px) 280px, 45vw" className="object-cover" />
              </span>
            );
          })}
        </div>
      </div>
    </section>
  );
}
