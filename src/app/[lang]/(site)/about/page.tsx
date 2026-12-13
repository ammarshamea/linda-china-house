import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Breadcrumb from "@/components/about/Breadcrumb";
import { AccentPair, Fit } from "@/components/about/bilingual";
import AnimatedEmoji from "@/components/motion/AnimatedEmoji";
import Petals from "@/components/motion/Petals";
import { localePath } from "@/i18n/config";
import ValueMark from "@/components/ValueMark";
import { common } from "@/i18n/messages/common";
import { info } from "@/i18n/messages/info";
import JsonLd from "@/components/seo/JsonLd";
import { seo } from "@/i18n/messages/seo";
import { getCatalog } from "@/i18n/server";
import { storeFacts } from "@/lib/seo/facts";
import { pageNode, STORE_ID } from "@/lib/seo/schema";
import { pageMeta } from "@/lib/seo/site";

export async function generateMetadata(): Promise<Metadata> {
  const cat = await getCatalog();
  const t = seo[cat.lang].about;
  return pageMeta({ lang: cat.lang, path: "/about", title: t.title, description: t.description(storeFacts(cat)), absoluteTitle: true });
}

// Product photos shown in the arched strip at the bottom of the page.
const gallerySize = 5;

function Eyebrow({ children, light = false }: { children: React.ReactNode; light?: boolean }) {
  return <span className={`text-[13px] font-semibold md:text-[15px] ${light ? "text-[#F6D9A8]" : "text-red"}`}>{children}</span>;
}

export default async function AboutPage() {
  const cat = await getCatalog();
  const { lang, site, products } = cat;
  const t = info[lang].about;
  const about = seo[lang].about;
  const gallery = (products.filter((p) => p.featured).length >= gallerySize ? products.filter((p) => p.featured) : products).slice(0, gallerySize);

  return (
    <>
      <JsonLd
        nodes={[
          pageNode({
            lang,
            path: "/about",
            name: about.title,
            description: about.description(storeFacts(cat)),
            type: "AboutPage",
            mainEntity: STORE_ID,
            crumbs: [
              { name: common[lang].nav.home, path: "/" },
              { name: common[lang].nav.about, path: "/about" },
            ],
          }),
        ]}
      />
      {/* Intro: the logo is pressed on like a seal while its gold ring draws itself (pure CSS, plays from first paint) */}
      <section className="relative overflow-hidden bg-sand">
        <Petals className="hidden md:block" />
        <div className="mx-auto flex max-w-[1280px] flex-col gap-4 px-5 pb-11 pt-7 md:px-12 md:pb-[88px] md:pt-[72px] lg:grid lg:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)] lg:grid-rows-[1fr_auto_auto_1fr] lg:gap-x-16 lg:gap-y-[22px]">
          <Breadcrumb current={common[lang].nav.about} className="lg:col-start-1 lg:row-start-2" />

          <div className="relative my-3 aspect-square w-[220px] max-w-full self-center md:w-[340px] lg:col-start-2 lg:row-[1/5] lg:my-0 lg:w-[440px] lg:justify-self-center">
            <svg aria-hidden="true" viewBox="0 0 100 100" className="absolute -inset-2.5 size-[calc(100%+20px)] overflow-visible md:-inset-4 md:size-[calc(100%+32px)]" fill="none">
              <circle cx="50" cy="50" r="49.5" pathLength={1} className="lch-draw lch-enter-ring -rotate-90 [transform-origin:50%_50%]" stroke="#B8862F" strokeOpacity="0.55" strokeWidth="0.45" />
            </svg>
            <div className="lch-enter-stamp absolute inset-0 flex items-center justify-center rounded-full bg-white shadow-[0_30px_60px_-30px_rgba(110,30,20,0.4)]">
              <Image
                src="/brand/logo.svg"
                alt={t.logoAlt(site.name)}
                width={340}
                height={340}
                priority
                className="size-[76%] object-contain"
              />
            </div>
          </div>

          <div className="flex flex-col gap-4 md:gap-[22px] lg:col-start-1 lg:row-start-3">
            <Eyebrow>
              <AccentPair text={t.eyebrow} />
            </Eyebrow>
            <h1 className="font-display text-4xl font-bold leading-[1.3] md:text-5xl lg:text-[58px]">
              <span className="lch-enter-line block w-fit">{t.title.line1}</span>
              <span className="lch-enter-line block w-fit text-red [--d:0.25s]">{t.title.line2}</span>
            </h1>
            <p className="lch-enter-up max-w-[580px] [--d:0.45s] text-base leading-[1.85] text-body md:text-[19px] md:leading-[1.9]">
              <span dir="ltr">{site.name}</span>
              {t.intro.mdAfterName}
            </p>
          </div>
        </div>
      </section>

      {/* Meaning of 福 */}
      <section className="overflow-hidden bg-red-deep text-white">
        <div className="mx-auto flex max-w-[1280px] flex-col gap-4 px-5 py-12 md:flex-row md:items-center md:gap-16 md:px-12 md:py-24">
          <div className="flex justify-center md:flex-[0_1_360px]">
            <div data-spin="16">
            <Image
              src="/brand/logo-white.png"
              alt=""
              width={320}
              height={320}
              className="size-[150px] rotate-180 object-contain md:size-[320px] md:max-w-full"
            />
            </div>
          </div>
          <div className="flex min-w-0 flex-col gap-4 md:flex-1 md:gap-5">
            <div data-reveal="heading" className="flex flex-col gap-4 md:gap-5">
              <span className="flex items-center gap-2.5">
                <span data-r="emoji" className="inline-flex">
                  <AnimatedEmoji name="cherryBlossom" delay={0.45} className="size-7 md:size-9" />
                </span>
                <span data-r="eyebrow">
                  <Eyebrow light>{t.fu.tag}</Eyebrow>
                </span>
              </span>
              <h2 className="font-display text-[28px] font-bold leading-[1.4] md:text-[44px] md:leading-[1.35]">
                <span data-r="title" className="inline-block">
                  {t.fu.title}
                </span>
              </h2>
            </div>
            <p data-reveal="fade" className="text-base leading-[1.85] text-[#FBE9E4] md:text-lg md:leading-[1.9]">{t.fu.text}</p>
            <p className="hidden text-lg leading-[1.9] text-[#FBE9E4] md:block">{t.fu.why}</p>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="mx-auto max-w-[1280px] px-5 pb-4 pt-12 md:px-12 md:pb-10 md:pt-[104px]">
        <div data-reveal="heading" className="mb-5 flex flex-col gap-1 md:mb-10 md:gap-2">
          <span className="flex items-center gap-2.5">
            <span data-r="rule" aria-hidden="true" className="block h-[1.5px] w-6 bg-gold md:w-9" />
            <span data-r="eyebrow">
              <Eyebrow>
                <AccentPair text={t.values.eyebrow} />
              </Eyebrow>
            </span>
          </span>
          <h2 className="font-display text-[28px] font-bold md:text-[42px]">
            <span data-r="title" className="inline-block">
              {t.values.title}
            </span>
          </h2>
        </div>
        <ul data-reveal="stamps" className="grid gap-3 sm:grid-cols-2 md:gap-6 lg:grid-cols-4">
          {t.values.items.map((v) => (
            <li
              key={v.icon}
              data-r="item"
              className="lch-lift flex items-start gap-3.5 rounded-[20px] border border-line bg-white p-[18px] md:flex-col md:rounded-[28px] md:px-7 md:py-8"
            >
              <span
                data-r="seal"
                aria-hidden="true"
                className="flex size-12 flex-none items-center justify-center rounded-full bg-red-soft font-display text-[22px] font-bold text-red md:size-16 md:text-[30px]"
              >
                <ValueMark kind={v.icon} lang={lang} />
              </span>
              <div data-r="text" className="flex flex-col gap-1 md:gap-3.5">
                <h3 className="font-display text-[19px] font-bold md:text-2xl">{v.title}</h3>
                <p className="text-sm leading-[1.75] text-body md:text-base md:leading-[1.8]">{v.text}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>

      {/* Story */}
      <section className="mx-auto max-w-[1280px] px-5 pb-12 pt-10 md:px-12 md:pb-[104px] md:pt-16">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:gap-14">
          <div data-reveal="mask" className="relative aspect-[4/3] w-full overflow-hidden rounded-[140px_140px_20px_20px] bg-[#EFE2D1] md:rounded-[240px_240px_28px_28px] lg:flex-[1_1_520px]">
            <Image
              src="/brand/store.webp"
              alt={info[lang].storeAlt}
              fill
              sizes="(min-width: 1024px) 640px, 100vw"
              className="object-cover"
            />
          </div>
          <div data-reveal="fade" className="mt-2 flex min-w-0 flex-col gap-4 md:gap-[18px] lg:mt-0 lg:flex-[1_1_440px]">
            <Eyebrow>
              <AccentPair text={t.story.eyebrow} />
            </Eyebrow>
            <h2 className="font-display text-[26px] font-bold leading-[1.4] md:text-[40px] md:leading-[1.35]">{t.story.title}</h2>
            <p className="text-[15px] leading-[1.85] text-body md:text-[17px] md:leading-[1.9]">
              {t.story.beforeName}
              <span dir="ltr">{site.name}</span>
              {t.story.afterName(site.founded)}
              <Fit text={t.story.more} />
            </p>
            <Link
              href={localePath(lang, "/visit")}
              className="lch-press group flex min-h-[52px] items-center justify-center gap-2.5 rounded-full bg-red px-7 text-base font-semibold text-white hover:bg-red-deep md:self-start"
            >
              {t.story.cta}
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="lch-nudge hidden rtl:rotate-180 md:block">
                <path d="M9 6l6 6-6 6" />
              </svg>
            </Link>
          </div>
        </div>
      </section>

      {/* From the shelves */}
      <section aria-label={t.galleryLabel} className="hidden bg-sand py-16 md:block">
        <div data-reveal="arches" className="mx-auto grid max-w-[1280px] grid-cols-5 gap-5 px-12">
          {gallery.map((p) => (
            <span key={p.id} data-r="item" className="relative block aspect-[3/4] overflow-hidden rounded-[200px_200px_20px_20px] bg-tile">
              <Image src={p.image} alt="" fill sizes="240px" className="object-cover" />
            </span>
          ))}
        </div>
      </section>
    </>
  );
}
