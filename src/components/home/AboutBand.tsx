import Image from "next/image";
import Link from "next/link";
import AnimatedEmoji from "@/components/motion/AnimatedEmoji";
import Petals from "@/components/motion/Petals";
import { localePath } from "@/i18n/config";
import { home } from "@/i18n/messages/home";
import { getCatalog } from "@/i18n/server";
import { Eyebrow } from "./Accent";

/*
 * The 福 story band. Motion: the large 福 seal turns slowly as the band scrolls past, gold petals
 * drift, the heading is unveiled with a cherry blossom, a gold brushstroke draws under it, and the
 * two arched photos open from the bottom while drifting at different depths.
 */
export default async function AboutBand() {
  const { lang, site, products, productsIn } = await getCatalog();
  const t = home[lang].about;
  // Two lucky decorations next to the story, or any two products if that category is gone.
  const pics = (productsIn("decorations").length >= 2 ? productsIn("decorations") : products).slice(0, 2);
  return (
    <section id="about" aria-labelledby="home-about" className="relative overflow-hidden bg-red-deep text-white">
      <Petals tone="#F6D9A8" />
      <div aria-hidden="true" className="pointer-events-none absolute -inset-e-[120px] -top-[60px] size-[360px] lg:-inset-e-[140px] lg:-top-20 lg:size-[640px]">
        <div data-spin="28" className="size-full">
          <Image src="/brand/logo-white.png" alt="" width={640} height={640} className="size-full object-contain opacity-[0.07]" />
        </div>
      </div>
      <div className="relative mx-auto flex max-w-[1280px] flex-col gap-4 px-5 py-14 md:px-12 md:py-20 lg:flex-row lg:items-center lg:gap-16 lg:py-[104px]">
        <div className="flex min-w-0 flex-col gap-4 lg:flex-[1_1_520px] lg:gap-[22px]">
          <div data-reveal="heading" className="flex flex-col gap-4 lg:gap-[22px]">
            <span className="flex items-center gap-2.5">
              <span data-r="emoji" className="inline-flex">
                <AnimatedEmoji name="cherryBlossom" play="once" delay={0.45} className="size-7 md:size-9" />
              </span>
              <span data-r="eyebrow" className="text-[13px] font-semibold text-[#F6D9A8] md:text-[15px]">
                <Eyebrow {...t.eyebrow} />
              </span>
            </span>
            <h2 id="home-about" className="font-display text-[30px] font-bold leading-[1.4] md:text-[38px] lg:text-[46px] lg:leading-[1.35]">
              <span data-r="title" className="inline-block">
                {t.title}
                <span className="lg:block">{t.titleMore}</span>
              </span>
            </h2>
          </div>
          {/* Gold brushstroke under the heading */}
          <svg data-draw aria-hidden="true" viewBox="0 0 240 14" className="-mt-1 h-3 w-44 md:w-60" fill="none">
            <path
              pathLength={1}
              className="lch-draw"
              d="M3 9.5C40 4 78 3.2 120 5.6c34 2 70 4.2 117-1.6"
              stroke="#F3C86B"
              strokeWidth="2.6"
              strokeLinecap="round"
            />
          </svg>
          <p data-reveal="fade" className="max-w-[600px] text-base leading-[1.85] text-[#FBE9E4] md:text-lg md:leading-[1.9]">
            {t.leadBefore}
            <span dir="ltr">{site.name}</span>
            {t.leadAfter}
            <span className="hidden md:inline">{t.leadMore}</span>
            {t.leadEnd}
          </p>
          <Link
            href={localePath(lang, "/about")}
            className="lch-press group hidden min-h-[52px] items-center gap-2 self-start rounded-full bg-white px-7 text-base font-bold text-red-deep hover:bg-porcelain hover:text-red-deep md:inline-flex"
          >
            {t.cta}
            <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="lch-nudge ltr:rotate-180">
              <path d="M15 6l-6 6 6 6" />
            </svg>
          </Link>
        </div>

        <div data-reveal="arches" className="mt-2 grid min-w-0 grid-cols-2 gap-3 md:gap-5 lg:mt-0 lg:flex-[1_1_420px]">
          {pics.map((p, i) => (
            <div key={p.id} data-parallax={i === 0 ? "-5" : "7"} className={i === 1 ? "mt-8 lg:mt-14" : undefined}>
              <span
                data-r="item"
                className="relative block aspect-[3/4] overflow-hidden rounded-t-[100px] rounded-b-2xl bg-tile lg:rounded-t-[200px] lg:rounded-b-3xl"
              >
                <Image src={p.image} alt={p.name} fill sizes="(min-width: 1024px) 280px, 45vw" className="object-cover" />
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
