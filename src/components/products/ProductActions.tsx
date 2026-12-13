"use client";

import Link from "next/link";
import { localePath, type Lang } from "@/i18n/config";
import { common } from "@/i18n/messages/common";
import { productTexts } from "@/i18n/messages/products";
import { useFlavorHref } from "./FlavorChoice";

const ChatIcon = ({ size }: { size: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M4 20l1.3-3.9A8 8 0 1 1 8 19z" />
  </svg>
);

const PinIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21zM12 12a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z" />
  </svg>
);

const external = { target: "_blank", rel: "noopener noreferrer" } as const;

/** WhatsApp and store buttons inside the product info column (md and up). The message names the picked flavour. */
export function ProductActions({ lang, whatsappHref: base }: { lang: Lang; whatsappHref: string }) {
  const t = productTexts[lang].product;
  const whatsappHref = useFlavorHref(base);
  return (
    <div className="mt-1 hidden flex-wrap gap-3 md:flex">
      <a
        href={whatsappHref}
        {...external}
        className="inline-flex min-h-14 flex-[1_1_240px] items-center justify-center gap-2.5 rounded-full bg-red px-6 text-[17px] font-bold text-white hover:bg-red-deep hover:text-white"
      >
        <ChatIcon size={20} />
        {t.askWhatsapp}
      </a>
      <Link
        href={localePath(lang, "/visit")}
        className="inline-flex min-h-14 flex-[0_1_200px] items-center justify-center rounded-full border-[1.5px] border-ink px-6 text-base font-semibold text-ink hover:border-red hover:text-red"
      >
        {common[lang].nav.storeLocation}
      </Link>
    </div>
  );
}

/** Bottom bar that stays on screen while scrolling the product page on phones. */
export function MobileActionBar({ lang, whatsappHref: base }: { lang: Lang; whatsappHref: string }) {
  const t = productTexts[lang].product;
  const whatsappHref = useFlavorHref(base);
  return (
    <div className="sticky bottom-0 z-30 flex gap-2.5 border-t border-line bg-white px-5 pb-[max(22px,env(safe-area-inset-bottom))] pt-3.5 shadow-[0_-10px_24px_-16px_rgba(60,20,10,0.25)] md:hidden">
      <a
        href={whatsappHref}
        {...external}
        className="flex min-h-[52px] flex-1 items-center justify-center gap-2 rounded-full bg-red text-[15px] font-bold text-white hover:bg-red-deep hover:text-white"
      >
        <ChatIcon size={18} />
        {t.askWhatsappShort}
      </a>
      <Link
        href={localePath(lang, "/visit")}
        aria-label={common[lang].nav.storeLocation}
        className="flex size-[52px] flex-none items-center justify-center rounded-full border-[1.5px] border-ink text-ink hover:border-red hover:text-red"
      >
        <PinIcon />
      </Link>
    </div>
  );
}
