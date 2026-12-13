import Image from "next/image";
import Link from "next/link";
import AnimatedEmoji from "@/components/motion/AnimatedEmoji";
import type { EmojiName } from "@/components/motion/emoji";
import { localePath } from "@/i18n/config";
import { home } from "@/i18n/messages/home";
import { info } from "@/i18n/messages/info";
import { seo } from "@/i18n/messages/seo";
import { storeFacts } from "@/lib/seo/facts";
import { getCatalog } from "@/i18n/server";
import { Eyebrow } from "./Accent";
import SectionHeading from "./SectionHeading";

type Contact = { label: string; value: string; emoji: EmojiName; href?: string; external?: boolean; ltr?: boolean };

/** Route drawn over the store photo, in a 400×300 box (mirrored for Arabic). It ends at the pin. */
const ROUTE = "M40 268 C 90 236, 120 250, 165 214 S 236 150, 262 122";

const card =
  "group flex items-center gap-3.5 rounded-[18px] border border-line bg-white px-4 py-3.5 text-ink md:gap-4 md:rounded-[20px] md:px-[22px] md:py-5";

/*
 * Visit the store. Motion: the contact cards glide in from the reading start one after another, each
 * emoji playing as it arrives (and again on hover); the store photo opens like a curtain and drifts;
 * a gold route draws from "how to reach us" to a pulsing pin.
 */
export default async function VisitSection() {
  const cat = await getCatalog();
  const { lang, site, whatsappLink } = cat;
  const t = home[lang].visit;

  const contacts: Contact[] = [
    { label: t.address, value: `${site.address}${info[lang].sep}${site.area}`, emoji: "house", href: localePath(lang, "/visit") },
    { label: t.hours, value: site.hoursShort, emoji: "alarmClock" },
    { label: t.phone, value: site.whatsapp, emoji: "speechBubble", href: whatsappLink(), external: true, ltr: true },
    { label: t.instagram, value: site.instagram, emoji: "cameraFlash", href: site.instagramUrl, external: true, ltr: true },
  ];

  return (
    <section id="visit" aria-labelledby="home-visit" className="mx-auto max-w-[1280px] scroll-mt-24 px-5 pb-14 pt-12 md:px-12 md:pb-28 md:pt-[88px]">
      <div className="mb-5 md:mb-10">
        <SectionHeading eyebrow={<Eyebrow {...t.eyebrow} />} id="home-visit">
          {t.title}
        </SectionHeading>
        {/* What the store is and where, in one plain sentence (for visitors and for search engines alike). */}
        <p data-reveal="up" className="mt-3 max-w-[720px] text-[15px] leading-[1.85] text-body md:mt-4 md:text-[17px]">
          {seo[lang].home.about(storeFacts(cat))}
        </p>
      </div>

      <div className="flex flex-col gap-3 md:gap-6 lg:flex-row">
        <ul data-reveal="stagger" className="flex min-w-0 flex-col gap-3 md:gap-4 lg:flex-[1_1_360px]">
          {contacts.map((k, i) => {
            const inner = (
              <>
                <span
                  aria-hidden="true"
                  className="flex size-[42px] flex-none items-center justify-center rounded-full bg-red-soft transition-transform duration-300 ease-[var(--ease-out)] group-hover:scale-110 md:size-12"
                >
                  <AnimatedEmoji name={k.emoji} delay={0.35 + i * 0.12} className="size-6 md:size-7" />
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
              <li key={k.label} data-r="item">
                {!k.href ? (
                  <div className={card} data-emoji-host>
                    {inner}
                  </div>
                ) : k.external ? (
                  <a href={k.href} target="_blank" rel="noopener noreferrer" className={`${card} lch-lift transition-colors hover:border-red`}>
                    {inner}
                  </a>
                ) : (
                  <Link href={k.href} className={`${card} lch-lift transition-colors hover:border-red`}>
                    {inner}
                  </Link>
                )}
              </li>
            );
          })}
        </ul>

        <Link
          data-reveal="mask"
          href={localePath(lang, "/visit")}
          className="group relative block h-[220px] min-w-0 overflow-hidden rounded-[20px] bg-[#EFE2D1] md:h-auto md:min-h-[400px] md:rounded-3xl lg:flex-[1.4_1_480px]"
        >
          <span data-parallax="4" className="absolute inset-x-0 -inset-y-[7%] block">
            <Image
              src="/brand/store.webp"
              alt={t.storeAlt(site.name, site.landmark)}
              fill
              sizes="(min-width: 1024px) 680px, 100vw"
              className="object-cover transition-transform duration-700 ease-[var(--ease-out)] group-hover:scale-[1.04]"
            />
          </span>
          {/* Route from the "how to reach us" label to the door, drawn in gold */}
          <svg
            data-draw
            aria-hidden="true"
            viewBox="0 0 400 300"
            preserveAspectRatio="none"
            className="pointer-events-none absolute inset-0 size-full rtl:-scale-x-100"
            fill="none"
          >
            {/* A dashed route, uncovered by a solid stroke in a mask that draws itself (pathLength=1) */}
            <defs>
              <mask id="lch-route-mask" maskUnits="userSpaceOnUse" x="0" y="0" width="400" height="300">
                <path pathLength={1} className="lch-draw" d={ROUTE} stroke="#fff" strokeWidth="14" strokeLinecap="round" />
              </mask>
            </defs>
            <g mask="url(#lch-route-mask)">
              <path d={ROUTE} stroke="#2A1714" strokeOpacity="0.35" strokeWidth="7" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
              <path d={ROUTE} stroke="#F3C86B" strokeWidth="3.5" strokeLinecap="round" strokeDasharray="2 9" vectorEffect="non-scaling-stroke" />
            </g>
          </svg>
          <span aria-hidden="true" className="absolute start-[65.5%] top-[40.6%] -translate-x-1/2 -translate-y-1/2 rtl:translate-x-1/2">
            <span className="lch-pulse-dot block size-3 rounded-full bg-red ring-4 ring-white/80" />
          </span>
          <span className="absolute bottom-4 inset-s-4 inline-flex items-center gap-1.5 rounded-full bg-white/95 py-1.5 pe-4 ps-2 text-sm font-semibold text-ink shadow-sm transition-colors group-hover:text-red">
            <AnimatedEmoji name="car" size={24} />
            {t.directions}
            <span aria-hidden="true" className="lch-nudge inline-block rtl:rotate-180">
              →
            </span>
          </span>
        </Link>
      </div>
    </section>
  );
}
