import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Breadcrumb from "@/components/about/Breadcrumb";
import { AccentPair, Fit } from "@/components/about/bilingual";
import Faq from "@/components/contact/Faq";
import JsonLd from "@/components/seo/JsonLd";
import CopyAddressButton from "@/components/visit/CopyAddressButton";
import OpenStatus from "@/components/visit/OpenStatus";
import StoreMap from "@/components/visit/StoreMap";
import { fullAddress, mapsDirectionsUrl } from "@/components/visit/location";
import { localePath } from "@/i18n/config";
import { common } from "@/i18n/messages/common";
import { info } from "@/i18n/messages/info";
import { seo } from "@/i18n/messages/seo";
import { getCatalog } from "@/i18n/server";
import { storeFacts } from "@/lib/seo/facts";
import { faqNode, pageNode, STORE_ID } from "@/lib/seo/schema";
import { pageMeta } from "@/lib/seo/site";

export async function generateMetadata(): Promise<Metadata> {
  const cat = await getCatalog();
  const t = seo[cat.lang].visit;
  return pageMeta({ lang: cat.lang, path: "/visit", title: t.title, description: t.description(storeFacts(cat)) });
}

const shelfSlugs = ["mochi-sweets", "noodles", "drinks-dairy", "decorations"];

const cardIcon = "flex size-[42px] flex-none items-center justify-center rounded-full bg-red-soft text-red md:size-12";

export default async function VisitPage() {
  const cat = await getCatalog();
  const { lang, site, categoryBySlug } = cat;
  const t = info[lang].visit;
  const s = seo[lang];
  const facts = storeFacts(cat);
  // The answers are written from the store settings, so they change with the dashboard.
  const faq = s.faq.items(facts);
  const shelf = shelfSlugs.map((slug) => categoryBySlug(slug)).filter((c) => c !== undefined);
  const hours = site.hours;

  return (
    <>
      <JsonLd
        nodes={[
          pageNode({
            lang,
            path: "/visit",
            name: s.visit.title,
            description: s.visit.description(facts),
            mainEntity: STORE_ID,
            crumbs: [
              { name: common[lang].nav.home, path: "/" },
              { name: common[lang].nav.visit, path: "/visit" },
            ],
          }),
          faqNode(faq),
        ]}
      />
      {/* Page title */}
      <section className="relative overflow-hidden bg-sand">
        <Image
          src="/brand/logo.svg"
          alt=""
          width={360}
          height={360}
          className="pointer-events-none absolute -top-[70px] end-[60px] hidden size-[360px] opacity-[0.08] md:block"
        />
        <div className="relative mx-auto flex max-w-[1280px] flex-col gap-2 px-5 pb-7 pt-6 md:gap-3.5 md:px-12 md:pb-14 md:pt-12">
          <Breadcrumb current={common[lang].nav.visit} />
          <h1 className="font-display text-[34px] font-bold leading-[1.3] md:text-[52px]">
            {t.title}
          </h1>
          <p className="max-w-[640px] text-[15px] leading-[1.7] text-body md:text-lg md:leading-[1.8]">
            <Fit text={t.intro} />
          </p>
        </div>
      </section>

      {/* Storefront */}
      <section className="mx-auto max-w-[1280px] px-5 pt-5 md:px-12 md:pt-14">
        <figure className="relative aspect-[16/10] overflow-hidden rounded-[22px] bg-night md:aspect-[21/9] md:rounded-[32px]">
          <Image
            src="/brand/store.webp"
            alt={info[lang].storeAlt}
            fill
            priority
            sizes="(min-width: 1280px) 1184px, 100vw"
            className="object-cover object-[50%_45%]"
          />
          <figcaption className="absolute inset-x-2.5 bottom-2.5 rounded-[14px] bg-white px-3 py-2.5 text-[13px] leading-[1.6] text-body md:bottom-6 md:end-auto md:start-6 md:flex md:max-w-[460px] md:flex-col md:gap-1 md:rounded-[20px] md:px-[22px] md:py-[18px] md:text-[15px] md:leading-[1.7] md:shadow-[0_16px_40px_-16px_rgba(40,10,5,0.5)]">
            <strong className="text-ink md:font-display md:text-[22px] md:font-bold">
              {t.findUs.title}
              <span className="md:hidden">{t.findUs.colon}</span>
            </strong>
            <span>
              <Fit text={t.findUs.before} />
              <span className="font-semibold text-red">{t.findUs.sign}</span>
              <Fit text={t.findUs.after} />
            </span>
          </figcaption>
        </figure>
      </section>

      {/* Details + map */}
      <section className="mx-auto max-w-[1280px] px-5 pb-2 pt-3.5 md:px-12 md:pb-24 md:pt-10">
        <div className="flex flex-col gap-3.5 lg:flex-row lg:items-stretch lg:gap-6">
          <div className="flex min-w-0 flex-col gap-3.5 md:gap-5 lg:flex-[1_1_400px]">
            {/* Address */}
            <div className="flex flex-col gap-3 rounded-[20px] border border-line bg-white p-[18px] md:gap-4 md:rounded-3xl md:p-7">
              <div className="flex items-center gap-3 md:gap-3.5">
                <span className={cardIcon}>
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21zM12 12a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z" />
                  </svg>
                </span>
                <div className="flex flex-col gap-0.5">
                  <h2 className="text-base font-bold md:font-display md:text-2xl">{t.address.title}</h2>
                </div>
              </div>
              <address className="text-[15px] not-italic leading-[1.8] md:text-[17px]">
                {site.address}
                <br />
                {site.area}
              </address>
              <p className="text-sm leading-[1.7] text-muted md:text-[15px]">
                {t.address.landmark}
                {site.landmark}
              </p>
              <div className="flex flex-col gap-2.5 sm:flex-row sm:flex-wrap">
                <a
                  href={mapsDirectionsUrl(lang)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-red px-[22px] text-[15px] font-semibold text-white hover:bg-red-deep"
                >
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M3 11l18-8-8 18-2-8z" />
                  </svg>
                  {t.address.directions}
                  <span className="sr-only">{t.address.directionsNote}</span>
                </a>
                <CopyAddressButton address={fullAddress(site, lang)} />
              </div>
            </div>

            {/* Hours */}
            <div className="flex flex-col gap-2 rounded-[20px] border border-line bg-white p-[18px] md:gap-3.5 md:rounded-3xl md:p-7">
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-3.5">
                  <span className={`${cardIcon} hidden md:flex`}>
                    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 7v5l3 2" />
                    </svg>
                  </span>
                  <h2 className="text-base font-bold md:font-display md:text-2xl">{t.hours.title}</h2>
                </div>
                <OpenStatus />
              </div>
              <dl className="flex flex-col">
                {hours.map((h, i) => (
                  <div
                    key={`${h.days}-${i}`}
                    className={`flex justify-between gap-4 py-2.5 text-[15px] md:py-3 md:text-base ${i < hours.length - 1 ? "border-b border-[#F0E4D6]" : "md:border-b md:border-[#F0E4D6]"}`}
                  >
                    <dt className="text-body">{h.days}</dt>
                    <dd className="font-semibold">{h.time}</dd>
                  </div>
                ))}
              </dl>
              {site.hoursNote && <p className="text-sm font-semibold text-body">{site.hoursNote}</p>}
              <p className="hidden text-sm text-muted md:block">
                {t.hours.noteBefore}
                <a href={site.instagramUrl} target="_blank" rel="noopener noreferrer" className="font-semibold text-red underline-offset-4 hover:underline">
                  {t.hours.noteLink}
                  <span className="sr-only"> {info[lang].newWindow}</span>
                </a>
                {t.hours.noteAfter}
              </p>
            </div>

            {/* Phone + parking */}
            <dl className="grid grid-cols-2 gap-3 rounded-[20px] border border-line bg-white px-[18px] py-4 md:gap-4 md:rounded-3xl md:px-7 md:py-6">
              <div className="flex flex-col gap-0.5 md:gap-1">
                <dt className="text-[13px] text-muted md:text-sm">{t.phone}</dt>
                <dd>
                  <a href={site.phoneHref} dir="ltr" className="inline-flex min-h-11 items-center text-[15px] font-bold text-ink hover:text-red md:text-[17px]">
                    {site.phone}
                  </a>
                  <span className="flex flex-wrap items-center gap-x-2 text-[13px] text-muted">
                    {s.links.intl}
                    <span dir="ltr">{site.phoneIntl}</span>
                  </span>
                  <a href={site.whatsappUrl} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center text-sm font-semibold text-red underline-offset-4 hover:underline">
                    {s.links.whatsapp}
                    <span className="sr-only"> {info[lang].newWindow}</span>
                  </a>
                </dd>
              </div>
              <div className="flex flex-col gap-0.5 md:gap-1">
                <dt className="text-[13px] text-muted md:text-sm">{t.parking}</dt>
                <dd className="flex min-h-11 items-center text-[15px] font-bold md:text-[17px]">{site.parking}</dd>
              </div>
            </dl>
          </div>

          <StoreMap className="order-first h-60 sm:h-80 lg:order-none lg:h-auto lg:min-h-[600px] lg:flex-[1.5_1_560px]" />
        </div>
      </section>

      {/* What's on our shelves */}
      <section className="pt-10 md:border-y md:border-line md:bg-white md:pt-0">
        <div className="mx-auto max-w-[1280px] md:px-12 md:py-[88px]">
          <div className="mb-4 flex flex-wrap items-end justify-between gap-4 px-5 md:mb-9 md:px-0">
            <div className="flex flex-col gap-2">
              <span className="hidden text-[15px] font-semibold text-red md:block">
                <AccentPair text={t.shelf.eyebrow} />
              </span>
              <h2 className="font-display text-[26px] font-bold md:text-[40px]">{t.shelf.title}</h2>
            </div>
            <Link href={localePath(lang, "/categories")} className="hidden min-h-11 items-center gap-1.5 font-semibold text-red hover:text-red-deep md:inline-flex">
              {t.shelf.all}
              <span aria-hidden="true" className="inline-block rtl:rotate-180">
                →
              </span>
            </Link>
          </div>
          <ul className="flex gap-3 overflow-x-auto px-5 pb-2 md:grid md:grid-cols-4 md:gap-6 md:overflow-visible md:px-0 md:pb-0">
            {shelf.map((c) => (
              <li key={c.slug} className="w-[132px] flex-none md:w-auto">
                <Link href={localePath(lang, `/categories/${c.slug}`)} className="group flex flex-col gap-2 text-center text-ink md:gap-3.5">
                  <span className="relative block h-44 overflow-hidden rounded-[80px_80px_16px_16px] bg-tile md:aspect-[3/4] md:h-auto md:rounded-[200px_200px_20px_20px]">
                    <Image
                      src={c.image}
                      alt=""
                      fill
                      sizes="(min-width: 768px) 25vw, 132px"
                      className="object-cover transition-transform duration-300 group-hover:scale-[1.04]"
                    />
                  </span>
                  <span className="flex flex-col gap-0.5">
                    <strong className="text-sm group-hover:text-red md:text-lg">{c.name}</strong>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Questions people ask before they come */}
      <section aria-labelledby="visit-faq" className="mx-auto max-w-[860px] px-5 pt-10 md:px-12 md:pt-[88px]">
        <span className="text-[13px] font-semibold text-red md:text-[15px]">{s.faq.eyebrow}</span>
        <h2 id="visit-faq" className="mb-4 mt-1.5 font-display text-[26px] font-bold md:mb-6 md:text-[34px]">
          {s.faq.title}
        </h2>
        <Faq items={faq} />
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-[1280px] px-5 pb-12 pt-8 md:px-12 md:pb-[104px] md:pt-[88px]">
        <div className="relative flex flex-col gap-3 overflow-hidden rounded-3xl bg-red-deep px-[22px] py-7 text-white md:flex-row md:flex-wrap md:items-center md:justify-between md:gap-6 md:rounded-[32px] md:px-14 md:py-12">
          <Image
            src="/brand/logo-white.png"
            alt=""
            width={300}
            height={300}
            className="pointer-events-none absolute -end-10 -top-[60px] hidden size-[300px] object-contain opacity-[0.08] md:block"
          />
          <div className="relative flex flex-col gap-2">
            <h2 className="font-display text-2xl font-bold md:text-[34px]">{t.cta.title}</h2>
            <p className="text-[15px] leading-[1.7] text-[#FBE9E4] md:text-[17px]">{t.cta.text}</p>
          </div>
          <Link
            href={localePath(lang, "/contact")}
            className="relative flex min-h-[50px] items-center justify-center rounded-full bg-white px-7 font-bold text-red-deep hover:bg-porcelain"
          >
            {common[lang].nav.contact}
          </Link>
        </div>
      </section>
    </>
  );
}
