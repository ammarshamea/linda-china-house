import type { Metadata } from "next";
import Image from "next/image";
import Breadcrumb from "@/components/about/Breadcrumb";
import { AccentPair, Fit } from "@/components/about/bilingual";
import ContactChannels from "@/components/contact/ContactChannels";
import ContactForm from "@/components/contact/ContactForm";
import Faq from "@/components/contact/Faq";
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
  const t = seo[cat.lang].contact;
  return pageMeta({ lang: cat.lang, path: "/contact", title: t.title, description: t.description(storeFacts(cat)) });
}

export default async function ContactPage() {
  const cat = await getCatalog();
  const { lang } = cat;
  const t = info[lang].contact;

  return (
    <>
      <JsonLd
        nodes={[
          pageNode({
            lang,
            path: "/contact",
            name: seo[lang].contact.title,
            description: seo[lang].contact.description(storeFacts(cat)),
            type: "ContactPage",
            mainEntity: STORE_ID,
            crumbs: [
              { name: common[lang].nav.home, path: "/" },
              { name: common[lang].nav.contact, path: "/contact" },
            ],
          }),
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
          <Breadcrumb current={common[lang].nav.contact} />
          <h1 className="font-display text-[34px] font-bold leading-[1.3] md:text-[52px]">
            {t.title}
          </h1>
          <p className="max-w-[640px] text-[15px] leading-[1.7] text-body md:text-lg md:leading-[1.8]">
            <Fit text={t.intro} />
          </p>
        </div>
      </section>

      {/* Channels */}
      <section aria-label={t.channelsLabel} className="mx-auto max-w-[1280px] px-5 pb-2 pt-5 md:px-12 md:pb-6 md:pt-14">
        <ContactChannels />
      </section>

      {/* Form + FAQ */}
      <section id="form" className="mx-auto max-w-[1280px] scroll-mt-28 px-5 pb-12 pt-7 md:px-12 md:pb-[104px] md:pt-12">
        <div className="flex flex-col gap-9 lg:flex-row lg:items-start lg:gap-12">
          <div className="min-w-0 rounded-3xl border border-line bg-white px-[18px] py-[22px] md:rounded-[32px] md:p-10 lg:flex-[1.2_1_560px]">
            <ContactForm />
          </div>

          <div className="flex min-w-0 flex-col gap-2.5 md:gap-3.5 lg:flex-[1_1_420px]">
            <span className="text-[13px] font-semibold text-red md:text-[15px]">
              <AccentPair text={t.faq.eyebrow} />
            </span>
            <h2 className="mb-1.5 font-display text-[26px] font-bold md:mb-2 md:text-[34px]">{t.faq.title}</h2>
            <Faq items={t.faq.items} />
          </div>
        </div>
      </section>
    </>
  );
}
