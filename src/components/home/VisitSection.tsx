import Image from "next/image";
import Link from "next/link";
import { localePath } from "@/i18n/config";
import { home } from "@/i18n/messages/home";
import { getCatalog } from "@/i18n/server";
import { whatsappLink } from "@/lib/data";
import { Eyebrow } from "./Accent";
import { icons } from "./content";
import SectionHeading from "./SectionHeading";

type Contact = { label: string; value: string; icon: string; href?: string; external?: boolean; ltr?: boolean };

const card = "flex items-center gap-3.5 rounded-[18px] border border-line bg-white px-4 py-3.5 text-ink md:gap-4 md:rounded-[20px] md:px-[22px] md:py-5";

export default async function VisitSection() {
  const { lang, site } = await getCatalog();
  const t = home[lang].visit;

  const contacts: Contact[] = [
    { label: t.address, value: site.address, icon: icons.pin, href: localePath(lang, "/visit") },
    { label: t.hours, value: site.hoursShort, icon: icons.clock },
    { label: t.phone, value: site.whatsapp, icon: icons.phone, href: whatsappLink(), external: true, ltr: true },
    { label: t.instagram, value: site.instagram, icon: icons.instagram, href: site.instagramUrl, external: true, ltr: true },
  ];

  return (
    <section id="visit" aria-labelledby="home-visit" className="mx-auto max-w-[1280px] scroll-mt-24 px-5 pb-14 pt-12 md:px-12 md:pb-28 md:pt-[88px]">
      <div className="mb-5 md:mb-10">
        <SectionHeading eyebrow={<Eyebrow lang={lang} {...t.eyebrow} />} id="home-visit">
          {t.title}
        </SectionHeading>
      </div>

      <div className="flex flex-col gap-3 md:gap-6 lg:flex-row">
        <ul className="flex min-w-0 flex-col gap-3 md:gap-4 lg:flex-[1_1_360px]">
          {contacts.map((k) => {
            const inner = (
              <>
                <span
                  aria-hidden="true"
                  className="flex size-[42px] flex-none items-center justify-center rounded-full bg-red-soft text-red md:size-12"
                >
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="size-5 md:size-[22px]">
                    <path d={k.icon} />
                  </svg>
                </span>
                <span className="flex flex-col gap-px md:gap-0.5">
                  <span className="text-[13px] text-muted md:text-sm">{k.label}</span>
                  <strong dir={k.ltr ? "ltr" : undefined} className="text-start text-[15px] rtl:text-right md:text-[17px]">
                    {k.value}
                  </strong>
                </span>
              </>
            );
            return (
              <li key={k.label}>
                {!k.href ? (
                  <div className={card}>{inner}</div>
                ) : k.external ? (
                  <a href={k.href} target="_blank" rel="noopener noreferrer" className={`${card} transition-colors hover:border-red`}>
                    {inner}
                  </a>
                ) : (
                  <Link href={k.href} className={`${card} transition-colors hover:border-red`}>
                    {inner}
                  </Link>
                )}
              </li>
            );
          })}
        </ul>

        <Link
          href={localePath(lang, "/visit")}
          className="group relative block h-[220px] min-w-0 overflow-hidden rounded-[20px] bg-[#EFE2D1] md:h-auto md:min-h-[400px] md:rounded-3xl lg:flex-[1.4_1_480px]"
        >
          <Image
            src="/brand/store.webp"
            alt={t.storeAlt(site.name, site.landmark)}
            fill
            sizes="(min-width: 1024px) 680px, 100vw"
            className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
          />
          <span className="absolute bottom-4 inset-s-4 inline-flex items-center gap-1.5 rounded-full bg-white/95 px-4 py-2 text-sm font-semibold text-ink shadow-sm group-hover:text-red">
            {t.directions}
            <span aria-hidden="true" className="inline-block rtl:rotate-180">
              →
            </span>
          </span>
        </Link>
      </div>
    </section>
  );
}
